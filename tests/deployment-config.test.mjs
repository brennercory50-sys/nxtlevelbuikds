import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../next.config.mjs';

test('production preserves coaster interfaces without noindex', async () => {
  process.env.RAILWAY_ENVIRONMENT_NAME = 'production';
  process.env.RAILWAY_GIT_BRANCH = 'master';
  const rewrites = await config.rewrites();
  assert.deepEqual(rewrites.map(r => r.source), ['/coaster', '/api/analyze', '/coaster/assets/:path*']);
  assert.ok(rewrites.every(r => r.destination.startsWith('https://nxt-growth-v19-production.up.railway.app/')));
  assert.ok(!(await config.headers())[0].headers.some(h => h.key === 'X-Robots-Tag'));
});
test('non-live deployments cannot proxy production AI and are noindex', async () => {
  for (const [env,branch] of [['production','audit/finish-website-2026-12-25'], ['staging','master'], ['', '']]) {
    process.env.RAILWAY_ENVIRONMENT_NAME = env;
    process.env.RAILWAY_GIT_BRANCH = branch;
    assert.deepEqual(await config.rewrites(), []);
    assert.ok((await config.headers())[0].headers.some(h => h.key === 'X-Robots-Tag' && h.value === 'noindex, nofollow'));
  }
});
