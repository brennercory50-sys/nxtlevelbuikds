import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from 'node:crypto';
import { accessSync, closeSync, constants, fsyncSync, openSync, readFileSync, readdirSync, realpathSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';
import type { CreateEmailOptions } from 'resend';

const MAX_RECORDS = 5000;
const MAX_BYTES = 256 * 1024;
const SAFE_RETRY_MS = 23 * 60 * 60 * 1000;
const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const validId = /^[a-f0-9]{64}$/;
type Config = { dir: string; encryptionKey: Buffer };
type Common = { version: 1; id: string; key: string; fingerprint: string; createdAt: number };
type Pending = Common & { state: 'pending'; email: CreateEmailOptions };
type Accepted = Common & { state: 'accepted'; providerId: string; acceptedAt: number };
type RecordData = Pending | Accepted;

function config(): Config {
  const configured = process.env.LEAD_OUTBOX_DIR;
  const mount = process.env.RAILWAY_VOLUME_MOUNT_PATH;
  const rawKey = process.env.LEAD_OUTBOX_KEY;
  if (!configured || !mount || !isAbsolute(configured) || !isAbsolute(mount) || !rawKey) throw new Error('Outbox configuration unavailable');
  const encryptionKey = Buffer.from(rawKey, 'base64');
  if (encryptionKey.length !== 32 || encryptionKey.toString('base64') !== rawKey) throw new Error('Invalid outbox key');
  const dir = realpathSync(configured);
  const root = realpathSync(mount);
  const rel = relative(root, dir);
  if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error('Outbox must be inside the mounted volume');
  const info = statSync(dir);
  if (!info.isDirectory() || (info.mode & 0o077) !== 0) throw new Error('Outbox directory must be private');
  accessSync(dir, constants.R_OK | constants.W_OK | constants.X_OK);
  return { dir, encryptionKey };
}

export function outboxConfigured(): boolean {
  return Boolean(process.env.LEAD_OUTBOX_DIR || process.env.LEAD_OUTBOX_KEY);
}

export function leadOutboxReady(): boolean {
  try { config(); return true; } catch { return false; }
}

function readRecord(c: Config, id: string): RecordData | null {
  if (!validId.test(id)) throw new Error('Invalid record id');
  let fd: number | undefined;
  try {
    try { fd = openSync(join(c.dir, id + '.json'), constants.O_RDONLY | constants.O_NOFOLLOW); }
    catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null; throw error; }
    const bytes = readFileSync(fd, 'utf8');
    if (Buffer.byteLength(bytes) > MAX_BYTES) throw new Error('Invalid record size');
    const envelope = JSON.parse(bytes);
    if (envelope.version !== 1) throw new Error('Unsupported record version');
    const decipher = createDecipheriv('aes-256-gcm', c.encryptionKey, Buffer.from(envelope.iv, 'base64'));
    decipher.setAAD(Buffer.from(id));
    decipher.setAuthTag(Buffer.from(envelope.tag, 'base64'));
    const plain = Buffer.concat([decipher.update(Buffer.from(envelope.data, 'base64')), decipher.final()]);
    const record = JSON.parse(plain.toString('utf8')) as RecordData;
    if (record.version !== 1 || record.id !== id || typeof record.key !== 'string' || digest(record.key) !== id ||
        !validId.test(record.fingerprint) || !Number.isFinite(record.createdAt) ||
        (record.state !== 'pending' && record.state !== 'accepted') ||
        (record.state === 'pending' && (!record.email || digest(JSON.stringify(record.email)) !== record.fingerprint)) ||
        (record.state === 'accepted' && (typeof record.providerId !== 'string' || !record.providerId || !Number.isFinite(record.acceptedAt)))) throw new Error('Invalid outbox record');
    return record;
  } finally { if (fd !== undefined) closeSync(fd); }
}

function persist(c: Config, record: RecordData): void {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', c.encryptionKey, iv);
  cipher.setAAD(Buffer.from(record.id));
  const data = Buffer.concat([cipher.update(JSON.stringify(record), 'utf8'), cipher.final()]);
  const envelope = JSON.stringify({ version: 1, iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), data: data.toString('base64') });
  if (Buffer.byteLength(envelope) > MAX_BYTES) throw new Error('Outbox record too large');
  const temp = join(c.dir, '.' + record.id + '.' + randomUUID() + '.tmp');
  let fd: number | undefined, dirFd: number | undefined;
  try {
    fd = openSync(temp, 'wx', 0o600);
    writeFileSync(fd, envelope); fsyncSync(fd); closeSync(fd); fd = undefined;
    renameSync(temp, join(c.dir, record.id + '.json'));
    dirFd = openSync(c.dir, 'r'); fsyncSync(dirFd); closeSync(dirFd); dirFd = undefined;
  } finally {
    if (fd !== undefined) closeSync(fd);
    if (dirFd !== undefined) closeSync(dirFd);
    try { unlinkSync(temp); } catch {}
  }
}

const inFlight = new Map<string, { fingerprint: string; promise: Promise<void> }>();

// Single writer/single replica. Persist before provider contact, reuse the same key
// across failures, and never auto-replay ambiguous deliveries outside the safe window.
export async function deliverOwnerLead(email: CreateEmailOptions, key: string, deliver: (email: CreateEmailOptions, key: string) => Promise<string>): Promise<void> {
  if (!key.endsWith('/owner')) throw new Error('Only owner lead notifications may be stored');
  const fingerprint = digest(JSON.stringify(email));
  const existingFlight = inFlight.get(key);
  if (existingFlight) {
    if (existingFlight.fingerprint !== fingerprint) throw new Error('Conflicting lead request');
    return existingFlight.promise;
  }
  const run = async () => {
    const c = config(), id = digest(key);
    let record = readRecord(c, id);
    if (record) {
      if (record.fingerprint !== fingerprint || record.key !== key) throw new Error('Conflicting lead request');
      if (record.state === 'accepted') return;
      const age = Date.now() - record.createdAt;
      if (age < 0 || age >= SAFE_RETRY_MS) throw new Error('Manual review required before replay');
    } else {
      if (readdirSync(c.dir).filter(name => /^[a-f0-9]{64}\.json$/.test(name)).length >= MAX_RECORDS) throw new Error('Outbox capacity reached');
      record = { version: 1, id, key, fingerprint, createdAt: Date.now(), state: 'pending', email };
      persist(c, record);
    }
    const providerId = await deliver(record.email, record.key);
    if (!providerId) throw new Error('Provider receipt unavailable');
    // Accepted entries retain the deduplication fingerprint/receipt but not customer content.
    persist(c, { version: 1, id, key, fingerprint, createdAt: record.createdAt, state: 'accepted', providerId, acceptedAt: Date.now() });
  };
  // Schedule after the flight entry is installed, so concurrent calls cannot double-send.
  const promise = Promise.resolve().then(run);
  inFlight.set(key, { fingerprint, promise });
  try { await promise; } finally { inFlight.delete(key); }
}

export function reviewOwnerLeads() {
  const c = config();
  return readdirSync(c.dir).filter(name => /^[a-f0-9]{64}\.json$/.test(name)).sort().map(name => {
    const id = name.slice(0, -5);
    try {
      const record = readRecord(c, id);
      if (!record) return { id, state: 'missing' };
      return { id, state: record.state, createdAt: new Date(record.createdAt).toISOString(), manualReviewRequired: record.state === 'pending' && (Date.now() - record.createdAt >= SAFE_RETRY_MS || Date.now() < record.createdAt) };
    } catch { return { id, state: 'unreadable' }; }
  });
}

// Intended only for an authorized operator's private recovery shell, never an HTTP route.
export function inspectPendingLead(id: string) {
  const record = readRecord(config(), id);
  if (!record || record.state !== 'pending') throw new Error('No pending record');
  return { id: record.id, createdAt: new Date(record.createdAt).toISOString(), email: record.email, idempotencyKey: record.key };
}
