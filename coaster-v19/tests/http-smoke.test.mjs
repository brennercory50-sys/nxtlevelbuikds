import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('preview HTTP smoke: protected routes, offline fallback, invalid input and no webhook', {timeout:15000}, async t=>{
  const env={...process.env,PORT:'0',RAILWAY_ENVIRONMENT_NAME:'production',RAILWAY_GIT_BRANCH:'audit/finish-coaster-2026-12-25',GROQ_API_KEY:'fake',TAVILY_API_KEY:'fake',LEAD_WEBHOOK_URL:'https://example.invalid',GA4_MEASUREMENT_ID:'G-FAKE1234'};
  delete env.PUBLIC_ORIGIN;
  const child=spawn(process.execPath,['server.mjs'],{cwd:new URL('../',import.meta.url),env,stdio:['ignore','pipe','pipe']});
  t.after(async()=>{if(child.exitCode===null&&child.signalCode===null){const exited=once(child,'exit');child.kill();await exited;}});
  const port=await new Promise((resolve,reject)=>{
    let buf='';child.stdout.on('data',chunk=>{buf+=chunk;const m=buf.match(/listening on (\d+)/);if(m)resolve(m[1]);});
    child.once('error',reject);child.once('exit',code=>reject(new Error('server exited '+code)));
    child.stderr.on('data',()=>{});
  });
  const base='http://127.0.0.1:'+port;
  const health=await fetch(base+'/health');
  assert.equal(health.status,200);
  assert.match(health.headers.get('x-robots-tag'),/noindex/);
  assert.deepEqual(await health.json(),{ok:true,searchConfigured:false,analyticsConfigured:false,contactConfigured:false});
  assert.equal((await fetch(base+'/coaster')).status,200);
  assert.equal((await fetch(base+'/coaster/assets/workspace.webp')).status,200);
  assert.equal((await fetch(base+'/coaster/assets/daytona.webp')).status,200);
  const post=(path,body)=>fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body});
  const analysis=await post('/api/analyze',JSON.stringify({query:'Restaurant'}));
  assert.equal(analysis.status,200);assert.equal((await analysis.json()).mode,'industry');
  assert.equal((await post('/api/analyze','{')).status,400);
  assert.equal((await post('/api/contact',JSON.stringify({name:'TEST',email:'test@example.invalid',message:'Test only'}))).status,503);
});
