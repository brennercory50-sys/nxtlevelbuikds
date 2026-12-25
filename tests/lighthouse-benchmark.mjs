import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const paths={home:'/',service:'/services/web-design',portfolio:'/work',contact:'/contact'};
const name=process.argv[2];
assert.ok(Object.hasOwn(paths,name),'Unknown benchmark page');
const cli=process.env.LIGHTHOUSE_BIN;
assert.ok(cli,'Missing isolated Lighthouse executable');
const out=join('artifacts','lighthouse',name);
await mkdir(out,{recursive:true});
const samples=[];
const errors=[];
for(const device of ['mobile','desktop']){
  for(let run=1;run<=3;run++){
    const output=join(out,device+'-'+run+'.json');
    const args=['http://127.0.0.1:3001'+paths[name],
      '--output=json','--output-path='+output,'--quiet','--no-enable-error-reporting',
      '--throttling-method=simulate',
      '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage --disable-background-networking --proxy-server=http://127.0.0.1:3001 --disable-features=HttpsUpgrades,HttpsFirstModeV2'];
    if(device==='desktop')args.push('--preset=desktop');
    const result=spawnSync(cli,args,{stdio:'inherit',timeout:120000,env:{...process.env,CI:'true'}});
    try{
      assert.equal(result.status,0,result.error?.message||'Lighthouse exit failure');
      const report=JSON.parse(await readFile(output,'utf8'));
      assert.ok(!report.runtimeError,JSON.stringify(report.runtimeError));
      assert.equal(new URL(report.finalDisplayedUrl || report.finalUrl).origin,'http://127.0.0.1:3001');
      assert.equal(new URL(report.finalDisplayedUrl || report.finalUrl).pathname,paths[name]);
      const metric=id=>report.audits[id]?.numericValue??null;
      samples.push({device,run,lighthouse:report.lighthouseVersion,performance:Math.round(report.categories.performance.score*100),accessibility:Math.round(report.categories.accessibility.score*100),bestPractices:Math.round(report.categories['best-practices'].score*100),seo:Math.round(report.categories.seo.score*100),lcpMs:metric('largest-contentful-paint'),cls:metric('cumulative-layout-shift'),tbtMs:metric('total-blocking-time'),speedIndexMs:metric('speed-index'),transferBytes:metric('total-byte-weight'),warnings:report.runWarnings??[]});
    }catch(e){errors.push({device,run,error:String(e)});}
  }
}
const median=arr=>arr.slice().sort((a,b)=>a-b)[Math.floor(arr.length/2)];
const metrics=['performance','accessibility','bestPractices','seo','lcpMs','cls','tbtMs','speedIndexMs','transferBytes'];
const summary={path:paths[name],samples,errors,medians:{}};
for(const device of ['mobile','desktop']){
  const s=samples.filter(x=>x.device===device);
  summary.medians[device]=Object.fromEntries(metrics.map(k=>[k,s.length===3&&s.every(v=>Number.isFinite(v[k]))?median(s.map(v=>v[k])):null]));
}
await writeFile(join(out,'summary.json'),JSON.stringify(summary,null,2));
console.log('NXT_LIGHTHOUSE_SUMMARY '+JSON.stringify(summary));
if(errors.length||samples.length!==6)process.exitCode=1;
