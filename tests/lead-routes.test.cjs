const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
let outcomes = [], calls = [], ip = 0;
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
async function submit(handler, body, queue, configured = true, malformed = false) {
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
