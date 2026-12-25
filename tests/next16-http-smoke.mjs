import assert from 'node:assert/strict';
const base='http://127.0.0.1:3000';
let ready=false;
for(let i=0;i<50;i++){
  try{if((await fetch(base+'/api/health')).ok){ready=true;break;}}catch{}
  await new Promise(r=>setTimeout(r,500));
}
assert.ok(ready,'Server health did not become ready');
for(const path of ['/','/contact','/services','/work','/sitemap.xml','/robots.txt','/api/readiness']){
  const r=await fetch(base+path,{redirect:'manual'});
  assert.equal(r.status,200,path);
  assert.match(r.headers.get('x-robots-tag')||'',/noindex/i,path);
  console.log('PASS',path,r.status);
}
const qr=await fetch(base+'/?utm_source=coaster&utm_medium=print',{redirect:'manual'});
assert.equal(qr.status,307);
const target=new URL(qr.headers.get('location'),base);
assert.equal(target.pathname,'/coaster');assert.equal(target.searchParams.get('utm_source'),'coaster');
const coaster=await fetch(base+'/coaster',{redirect:'manual'});assert.equal(coaster.status,404);
console.log('PASS QR redirect and isolated preview (no live coaster proxy)');

const optimized=await fetch(base+'/_next/image?url=%2Fimages%2Ficon-192.png&w=128&q=75',{headers:{accept:'image/webp'}});
assert.equal(optimized.status,200,'local image optimizer');assert.match(optimized.headers.get('content-type')||'',/^image\//);assert.ok((await optimized.arrayBuffer()).byteLength>0);console.log('PASS local image optimization');
