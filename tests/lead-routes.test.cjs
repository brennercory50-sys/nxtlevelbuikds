const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { randomBytes } = require('node:crypto');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
let outcomes = [], calls = [], ip = 0;
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'nxt-leads-test-'));
const encryptionKey = randomBytes(32).toString('base64');
const { after } = require('node:test');
after(() => fs.rmSync(tempRoot, { recursive: true, force: true }));
function useOutbox() {
  const dir = fs.mkdtempSync(path.join(tempRoot, 'queue-'));
  process.env.RAILWAY_VOLUME_MOUNT_PATH = tempRoot;
  process.env.LEAD_OUTBOX_DIR = dir;
  process.env.LEAD_OUTBOX_KEY = encryptionKey;
  return dir;
}
const accepted = { data: { id: 'fake-email-id' }, error: null };
const rejected = { data: null, error: { name: 'validation_error', message: 'synthetic error' } };
const temporary = { data: null, error: { name: 'internal_server_error', message: 'synthetic error' } };
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'resend') return { Resend: class {
    constructor() {
      this.emails = { send: async (payload, options) => {
        calls.push({ payload, key: options.idempotencyKey });
        const next = outcomes.shift();
        if (!next) throw new Error('Unexpected fake email attempt');
        if (next instanceof Error) throw next;
        return next;
      }};
    }
  }};
  if (request.startsWith('@/')) request = path.join(root, request.slice(2));
  return originalLoad.call(this, request, parent, isMain);
};
require.extensions['.ts'] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    fileName: filename,
  });
  module._compile(result.outputText, filename);
};
const interval = global.setInterval;
global.setInterval = (...args) => interval(...args).unref();
const { NextRequest } = require('next/server');
const contact = require('../app/api/contact/route.ts').POST;
const audit = require('../app/api/lead/route.ts').POST;
const chat = require('../app/api/chat/lead/route.ts').POST;
global.setInterval = interval;
process.env.NEXT_PUBLIC_SITE_URL = 'https://example.test';
process.env.RAILWAY_ENVIRONMENT_NAME = 'production';
process.env.RAILWAY_GIT_BRANCH = 'master';
const contactBody = { name: 'Synthetic Test', email: 'test@example.test', message: 'Fake only' };
const auditBody = { name: 'Synthetic Test', email: 'test@example.test', website: 'https://example.test', type: 'website-audit' };
const chatBody = { conversationId: 'not-in-memory-after-restart', lead: {
  name: 'Synthetic Test', company: 'Example', email: 'test@example.test', phone: '555-0100',
  website: '', budget: 1000, businessType: 'Home Services',
}, context: [{ role: 'user', content: 'website' }] };
const routes = [
  ['contact', contact, contactBody, 1],
  ['website audit', audit, auditBody, 2],
  ['SEO audit', audit, { ...auditBody, type: 'seo-audit', businessName: 'Example', city: 'Example' }, 2],
  ['AI assessment', audit, { ...auditBody, type: 'ai-assessment' }, 2],
  ['chat (missing conversation)', chat, chatBody, 1],
];
async function submit(handler, body, queue, configured = true, malformed = false, reuseOutbox = false) {
  if (!reuseOutbox) useOutbox();
  calls = []; outcomes = queue.slice();
  if (configured) process.env.RESEND_API_KEY = 'fake-never-sent';
  else delete process.env.RESEND_API_KEY;
  const req = new NextRequest('https://example.test/api/lead', {
    method: 'POST', headers: { origin: 'https://example.test', 'content-type': 'application/json',
      'x-forwarded-for': 'test-' + (++ip), 'Idempotency-Key': 'synthetic-test-key-12345' },
    body: malformed ? '{' : JSON.stringify(body),
  });
  const response = await handler(req);
  assert.equal(outcomes.length, 0, 'Unused fake outcomes');
  return { status: response.status, body: await response.json(), calls: calls.slice() };
}
for (const [name, handler, body, count] of routes) {
  test(name + ': success', async () => {
    const result = await submit(handler, body, Array(count).fill(accepted));
    assert.equal(result.status, 200);
    assert.equal(result.body.success, true);
    assert.equal(result.calls.length, count);
    assert.equal(result.calls[0].payload.to, 'hello@nxtlevelbuilds.com');
    if (count === 2) assert.notEqual(result.calls[0].key, result.calls[1].key);
  });
  test(name + ': returned error fails', async () => {
    const result = await submit(handler, body, [rejected]);
    assert.ok(result.status >= 500);
    assert.notEqual(result.body.success, true);
    assert.equal(result.calls.length, 1);
  });
  test(name + ': thrown error retries once then fails', async () => {
    const result = await submit(handler, body, [new Error('fake transport'), new Error('fake transport')]);
    assert.ok(result.status >= 500);
    assert.notEqual(result.body.success, true);
    assert.equal(result.calls.length, 2);
    assert.equal(result.calls[0].key, result.calls[1].key);
    assert.deepEqual(result.calls[0].payload, result.calls[1].payload);
  });
  test(name + ': transient returned error retries and succeeds', async () => {
    const result = await submit(handler, body, [temporary, ...Array(count).fill(accepted)]);
    assert.equal(result.status, 200);
    assert.equal(result.calls[0].key, result.calls[1].key);
    assert.equal(result.calls.length, count + 1);
  });
  test(name + ': missing key fails without sending', async () => {
    const result = await submit(handler, body, [], false);
    assert.ok(result.status >= 500);
    assert.equal(result.calls.length, 0);
  });
  test(name + ': invalid input fails without sending', async () => {
    const result = await submit(handler, {}, []);
    assert.equal(result.status, 400);
    assert.equal(result.calls.length, 0);
  });
  test(name + ': malformed JSON fails without sending', async () => {
    const result = await submit(handler, body, [], true, true);
    assert.equal(result.status, 400);
  });
}
test('audit confirmation error does not fail accepted owner lead', async () => {
  const result = await submit(audit, auditBody, [accepted, rejected]);
  assert.equal(result.status, 200);
  assert.equal(result.body.success, true);
});
test('same chat request after restart uses identical provider key and payload', async () => {
  const first = await submit(chat, chatBody, [accepted]);
  const second = await submit(chat, chatBody, [accepted]);
  assert.equal(first.calls[0].key, second.calls[0].key);
  assert.deepEqual(first.calls[0].payload, second.calls[0].payload);
});

test('audit branch cannot send even when a key is present', async () => {
  process.env.RAILWAY_GIT_BRANCH = 'audit/finish-website-2026-12-25';
  try {
    const result = await submit(contact, contactBody, []);
    assert.ok(result.status >= 500);
    assert.equal(result.calls.length, 0);
  } finally { process.env.RAILWAY_GIT_BRANCH = 'master'; }
});
test('origin validation rejects hostname prefix and missing headers', () => {
  const { validateOrigin } = require('../lib/csrf.ts');
  assert.equal(validateOrigin(new Request('https://example.test', {headers:{origin:'https://example.test.evil.example'}})),false);
  assert.equal(validateOrigin(new Request('https://example.test')),false);
  assert.equal(validateOrigin(new Request('https://example.test', {headers:{origin:'https://example.test'}})),true);
});

test('AI assessment notifications are not mislabeled as SEO audits', async () => {
  const result=await submit(audit,{...auditBody,type:'ai-assessment'},[accepted,accepted]);
  assert.equal(result.status,200);
  for(const call of result.calls) assert.match(call.payload.subject,/AI automation assessment/i);
});

test('owner provider failure is encrypted on disk and retry recovers it', async () => {
  const dir = useOutbox();
  const { reviewOwnerLeads, inspectPendingLead } = require('../lib/lead-outbox.ts');
  const first = await submit(contact, contactBody, [rejected], true, false, true);
  assert.ok(first.status >= 500);
  const pending = reviewOwnerLeads();
  assert.equal(pending.length, 1); assert.equal(pending[0].state, 'pending');
  const recordId = pending[0].id;
  const file = path.join(dir, recordId + '.json');
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert.ok(!fs.readFileSync(file, 'utf8').includes('test@example.test'));
  assert.equal(inspectPendingLead(recordId).email.replyTo, 'test@example.test');
  const retry = await submit(contact, contactBody, [accepted], true, false, true);
  assert.equal(retry.status, 200);
  assert.equal(retry.calls[0].key, first.calls[0].key);
  assert.equal(reviewOwnerLeads()[0].state, 'accepted');
  assert.throws(() => inspectPendingLead(recordId));
  const duplicate = await submit(contact, contactBody, [], true, false, true);
  assert.equal(duplicate.status, 200);
  assert.equal(duplicate.calls.length, 0);
  const conflict = await submit(contact, {...contactBody, message:'Different payload'}, [], true, false, true);
  assert.ok(conflict.status >= 500);
  assert.equal(conflict.calls.length, 0);
});
test('missing provider key still preserves the encrypted owner request', async () => {
  useOutbox();
  const result = await submit(contact, contactBody, [], false, false, true);
  assert.ok(result.status >= 500);
  assert.equal(require('../lib/lead-outbox.ts').reviewOwnerLeads()[0].state, 'pending');
});
test('unconfigured or corrupted outbox never sends', async () => {
  const dir = useOutbox();
  delete process.env.LEAD_OUTBOX_KEY;
  const missing = await submit(contact, contactBody, [], true, false, true);
  assert.ok(missing.status >= 500);
  process.env.LEAD_OUTBOX_KEY = encryptionKey;
  await submit(contact, contactBody, [rejected], true, false, true);
  const file = path.join(dir, fs.readdirSync(dir)[0]);
  fs.writeFileSync(file, '{"version":1,"invalid":true}');
  const corrupt = await submit(contact, contactBody, [], true, false, true);
  assert.ok(corrupt.status >= 500);
});
test('same-key concurrent owner notifications invoke provider once', async () => {
  useOutbox();
  const { deliverOwnerLead } = require('../lib/lead-outbox.ts');
  let count = 0;
  const payload = { from:'x@example.test', to:'y@example.test', subject:'Synthetic', text:'Test' };
  const provider = async () => { count++; await new Promise(r=>setTimeout(r,20)); return 'fake-id'; };
  await Promise.all([deliverOwnerLead(payload,'lead/contact/concurrent-test/owner',provider),deliverOwnerLead(payload,'lead/contact/concurrent-test/owner',provider)]);
  assert.equal(count,1);
});
test('expired uncertain delivery is preserved for manual review', async () => {
  useOutbox();
  const { deliverOwnerLead, reviewOwnerLeads } = require('../lib/lead-outbox.ts');
  const payload = { from:'x@example.test', to:'y@example.test', subject:'Synthetic', text:'Test' };
  const key='lead/contact/expired-test/owner';
  await assert.rejects(deliverOwnerLead(payload,key,async()=>{throw Error('synthetic failure');}));
  const now=Date.now;
  Date.now=()=>now()+24*60*60*1000;
  let sends=0;
  try {
    await assert.rejects(deliverOwnerLead(payload,key,async()=>{sends++;return 'fake-id';}),/Manual review/);
    assert.equal(reviewOwnerLeads()[0].manualReviewRequired,true);
    assert.equal(sends,0);
  } finally { Date.now=now; }
});

test('pending owner lead survives process restart and deduplicates after recovery', async () => {
  useOutbox();
  const { deliverOwnerLead, reviewOwnerLeads } = require('../lib/lead-outbox.ts');
  const { spawnSync } = require('node:child_process');
  const email = { from:'x@example.test', to:'y@example.test', subject:'Synthetic', text:'Restart test' };
  const key = 'lead/contact/process-restart-test/owner';
  await assert.rejects(deliverOwnerLead(email,key,async()=>{throw Error('synthetic failure');}));
  const script = "import { deliverOwnerLead,reviewOwnerLeads } from './lib/lead-outbox.ts'; const email="+JSON.stringify(email)+"; const key="+JSON.stringify(key)+"; let calls=0; await deliverOwnerLead(email,key,async()=>{calls++;return 'fake-restart-id'}); console.log(JSON.stringify({calls,state:reviewOwnerLeads()[0].state}));";
  const child=spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',script],{cwd:root,env:process.env,encoding:'utf8',timeout:15000});
  assert.equal(child.status,0,child.stderr);
  assert.deepEqual(JSON.parse(child.stdout.trim()),{calls:1,state:'accepted'});
  assert.equal(reviewOwnerLeads()[0].state,'accepted');
  let sends=0;
  await deliverOwnerLead(email,key,async()=>{sends++;return 'fake-duplicate-id'});
  assert.equal(sends,0);
});
test('readiness fails closed for missing live outbox configuration', () => {
  useOutbox();
  process.env.RESEND_API_KEY='synthetic-test-only';
  const { GET }=require('../app/api/readiness/route.ts');
  assert.equal(GET().status,200);
  const key=process.env.LEAD_OUTBOX_KEY;
  delete process.env.LEAD_OUTBOX_KEY;
  try { assert.equal(GET().status,503); }
  finally { process.env.LEAD_OUTBOX_KEY=key; }
});

test('guided assistant does not publish unsupported pricing or guarantees', () => {
  const { generateResponse } = require('../lib/chat/config.ts');
  const conversation = {id:'synthetic',messages:[],status:'active',createdAt:0,updatedAt:0};
  for (const query of ['website pricing','how long does a website take','reviews','google ads pricing','how much does automation cost','payment plan','seo guarantee']) {
    const result = generateResponse(query, conversation);
    assert.ok(result.message.content.length > 20);
    assert.doesNotMatch(result.message.content,/100% Client Retention|7-day average|\$497|\$1,500|50\/50|40-80%/);
  }
  const declined = generateResponse('not interested', {...conversation,messages:Array.from({length:5},()=>({role:'user',content:'test',id:'x',timestamp:0}))});
  assert.equal(declined.leadFormSuggested,false);
  assert.equal(declined.bookingSuggested,false);
  assert.match(generateResponse('chatbot',conversation).message.content,/rules-based/);
});

test('without any outbox configured, owner leads send directly and still report failures', async () => {
  useOutbox();
  const { sendLeadEmail } = require('../lib/lead-email.ts');
  delete process.env.LEAD_OUTBOX_DIR;
  delete process.env.LEAD_OUTBOX_KEY;
  process.env.RESEND_API_KEY = 'synthetic-test-only';
  const email = { from: 'x@example.test', to: 'y@example.test', subject: 'Synthetic', text: 'Direct' };
  calls = []; outcomes = [accepted];
  await sendLeadEmail(email, 'lead/contact/direct-send-test/owner');
  assert.equal(calls.length, 1);
  outcomes = [rejected];
  await assert.rejects(sendLeadEmail(email, 'lead/contact/direct-fail-test/owner'));
  const { GET } = require('../app/api/readiness/route.ts');
  assert.equal(GET().status, 200);
});

test('website field accepts a bare domain and still rejects junk', () => {
  const { leadSchema } = require('../lib/schemas.ts');
  const parse = website => leadSchema.safeParse({ name: 'Synthetic Test', email: 'test@example.test', website, type: 'website-audit' });
  assert.equal(parse('example.test').data.website, 'https://example.test');
  assert.equal(parse(' www.example.test/path ').data.website, 'https://www.example.test/path');
  assert.equal(parse('example.test:8080').data.website, 'https://example.test:8080');
  assert.equal(parse('http://example.test').data.website, 'http://example.test');
  assert.equal(parse('').data.website, '');
  assert.equal(parse('not a website').success, false);
});

test('no retired package prices or invented offer values are published', () => {
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  assert.doesNotMatch(read('public/llms.txt'), /\$\s?\d/);
  assert.doesNotMatch(read('lib/exit-intent.ts'), /\$\d/);
});

test('LEAD_FORWARD_TO copies owner notifications on every form, never visitor emails', async () => {
  process.env.LEAD_FORWARD_TO = ' owner-copy@example.test ';
  try {
    for (const [name, handler, body, count] of routes) {
      const result = await submit(handler, body, Array(count).fill(accepted));
      assert.equal(result.status, 200, name);
      assert.deepEqual(result.calls[0].payload.to, ['hello@nxtlevelbuilds.com', 'owner-copy@example.test'], name);
      if (count === 2) assert.equal(result.calls[1].payload.to, 'test@example.test', name);
      assert.ok(!JSON.stringify(result.body).includes('owner-copy'), name);
    }
  } finally { delete process.env.LEAD_FORWARD_TO; }
});
test('an invalid LEAD_FORWARD_TO is ignored and the lead still sends', async () => {
  for (const value of ['not-an-email', 'a@example.test,b@example.test']) {
    process.env.LEAD_FORWARD_TO = value;
    try {
      const result = await submit(contact, contactBody, [accepted]);
      assert.equal(result.status, 200);
      assert.equal(result.calls[0].payload.to, 'hello@nxtlevelbuilds.com');
    } finally { delete process.env.LEAD_FORWARD_TO; }
  }
});
