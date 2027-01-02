import { randomUUID } from 'node:crypto';
import { Resend, type CreateEmailOptions } from 'resend';
import { deliverOwnerLead, outboxConfigured } from './lead-outbox';

const temporary = new Set(['rate_limit_exceeded', 'internal_server_error', 'api_error', 'application_error', 'concurrent_idempotent_requests', 'service_unavailable', 'request_timeout']);

export function leadEmailKey(req: Request, scope: string): string {
  const supplied = req.headers.get('Idempotency-Key');
  const id = supplied && /^[a-zA-Z0-9_-]{16,80}$/.test(supplied) ? supplied : randomUUID();
  return `lead/${scope}/${id}`;
}

// Optional private copy of owner notifications. Set it only in the hosting
// environment, never in the repository. It never applies to visitor emails.
function withForward(email: CreateEmailOptions): CreateEmailOptions {
  const forward = process.env.LEAD_FORWARD_TO?.trim();
  if (!forward) return email;
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(forward)) {
    console.warn('LEAD_FORWARD_TO is not a single email address; ignoring it');
    return email;
  }
  const to = Array.isArray(email.to) ? email.to : [email.to];
  return to.includes(forward) ? email : { ...email, to: [...to, forward] };
}

export async function sendLeadEmail(email: CreateEmailOptions, idempotencyKey: string): Promise<void> {
  // Never use real email credentials in a local or audit deployment.
  if (process.env.RAILWAY_ENVIRONMENT_NAME !== 'production' || process.env.RAILWAY_GIT_BRANCH !== 'master') throw new Error('Lead email unavailable outside production');
  if (idempotencyKey.endsWith('/owner')) email = withForward(email);
  // The encrypted outbox is used once its volume and key are configured. A partly
  // configured outbox still fails closed; without one, owner leads send directly.
  if (idempotencyKey.endsWith('/owner') && outboxConfigured()) return deliverOwnerLead(email, idempotencyKey, sendProviderEmail);
  await sendProviderEmail(email, idempotencyKey);
}

async function sendProviderEmail(email: CreateEmailOptions, idempotencyKey: string): Promise<string> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey?.trim()) throw new Error('Lead email unavailable');
  const resend = new Resend(apiKey);
  for (let attempt = 0; attempt < 2; attempt++) {
    let retry = false;
    try {
      const result = await resend.emails.send(email, { idempotencyKey });
      if (!result.error && result.data?.id) return result.data.id;
      // The error name carries no customer data and tells the owner what to fix.
      if (result.error) console.warn('Resend rejected the email:', result.error.name);
      retry = !result.error || temporary.has(result.error.name);
    } catch {
      // An uncertain transport failure may follow acceptance. Reuse the key.
      retry = true;
    }
    if (!retry || attempt === 1) break;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  // Provider error details may contain PII. Never propagate or log them.
  throw new Error('Lead email unavailable');
}
