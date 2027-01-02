import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base='http://127.0.0.1:3000';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),'nxt-chrome-'));
const chrome=spawn(process.env.CHROME_BIN||'google-chrome',[
  '--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking',
  '--no-first-run','--no-default-browser-check','--remote-debugging-port=0',
  '--remote-debugging-address=127.0.0.1','--user-data-dir='+dir,'about:blank'
],{stdio:['ignore','ignore','pipe']});
let chromeLog='';
chrome.stderr.on('data',chunk=>{chromeLog=(chromeLog+chunk).slice(-3000)});
let launchError;
chrome.on('error',e=>{launchError=e;});
let ws;
const requests=new Map();
const exceptions=[];
let id=0;
try{
  let port;
  for(let i=0;i<300;i++){
    if(chrome.exitCode!==null)throw Error('Chrome exited '+chrome.exitCode+': '+chromeLog);
    if(launchError)throw launchError;
    try{port=(await readFile(join(dir,'DevToolsActivePort'),'utf8')).split('\n')[0];if(port)break;}catch{}
    await sleep(100);
  }
  assert.ok(port,'Chrome did not start: '+chromeLog);
  const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const tab=tabs.find(t=>t.type==='page');
  assert.ok(tab,'Chrome tab unavailable');
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
  const cdp=(method,params={})=>new Promise((resolve,reject)=>{
    const n=++id;
    const timer=setTimeout(()=>{requests.delete(n);reject(Error('CDP timeout: '+method));},15000);
    requests.set(n,{resolve,reject,timer});
    ws.send(JSON.stringify({id:n,method,params}));
  });
  ws.addEventListener('message',event=>{
    const m=JSON.parse(event.data);
    if(m.id&&requests.has(m.id)){
      const r=requests.get(m.id);requests.delete(m.id);clearTimeout(r.timer);
      if(m.error)r.reject(Error(m.error.message));else r.resolve(m.result);return;
    }
    if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.text);
    if(m.method==='Fetch.requestPaused'){
      const p=m.params;
      const local=p.request.url.startsWith(base+'/');
      cdp(local?'Fetch.continueRequest':'Fetch.failRequest',local?{requestId:p.requestId}:{requestId:p.requestId,errorReason:'BlockedByClient'}).catch(()=>{});
    }
  });
  await cdp('Page.enable');await cdp('Runtime.enable');
  await cdp('Fetch.enable',{patterns:[{urlPattern:'http://*'},{urlPattern:'https://*'}]});
  const evaluate=async expression=>{
    const r=await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error('Browser evaluation failed: '+r.exceptionDetails.text);
    return r.result.value;
  };
  async function waitFor(expression,label){
    for(let i=0;i<100;i++){
      try{if(await evaluate(expression))return;}catch{}
      await sleep(100);
    }
    throw Error('Browser condition not reached: '+label);
  }
  async function nav(path){
    await cdp('Page.navigate',{url:base+path});
    await waitFor("location.pathname==="+JSON.stringify(path)+" && document.readyState==='complete'",'page '+path);
    await sleep(1000);
  }
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await nav('/');
  await waitFor("!document.querySelector('.intro')",'homepage intro clears itself');
  await nav('/');
  await waitFor("!document.querySelector('.intro')||getComputedStyle(document.querySelector('.intro')).display==='none'",'intro plays once per session');
  await cdp('Emulation.setScriptExecutionDisabled',{value:true});
  await cdp('Page.navigate',{url:base+'/?intro'});
  await sleep(4000);
  await cdp('Emulation.setScriptExecutionDisabled',{value:false});
  assert.equal(await evaluate("(e=>!e||getComputedStyle(e).visibility)(document.querySelector('.intro'))"),'hidden','Intro must clear without JavaScript');
  console.log('PASS homepage intro clears, plays once and never traps the page');
  await nav('/');
  await waitFor("!!document.querySelector('button[aria-label=\"Toggle menu\"]')",'mobile menu');
  await evaluate("document.querySelector('button[aria-label=\"Toggle menu\"]').click()");
  await waitFor("[...document.querySelectorAll('nav a')].some(a=>a.innerText.includes('Book A Strategy Call')&&a.getBoundingClientRect().width>0)",'menu expanded');
  console.log('PASS real Chromium mobile navigation');
  await cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await nav('/contact');
  await waitFor("!!document.querySelector('form #message')",'contact form');
  await evaluate("(()=>{for(const [id,value] of Object.entries({name:'Synthetic Test',phone:'555-0100',email:'test@example.test',message:'Synthetic browser failure test'})){document.getElementById(id).value=value;} document.querySelector('form:has(#message)').requestSubmit();return true})()");
  await waitFor("document.body.innerText.includes('Something went wrong')||document.body.innerText.includes('Network error')",'contact error');
  const fallback=await evaluate("(()=>{const a=document.querySelector('[role=\"alert\"] a[href^=\"mailto:\"]');const m=document.querySelector('textarea[name=\"message\"]').value;return {mail:!!a,keepsMessage:!!a&&m.length>0&&decodeURIComponent(a.href).includes(m),call:!!document.querySelector('[role=\"alert\"] a[href^=\"tel:\"]')}})()");
  assert.deepEqual(fallback,{mail:true,keepsMessage:true,call:true},'Failed contact form must offer call and email with the typed message');
  assert.equal(await evaluate("location.pathname"),'/contact');
  assert.equal(await evaluate("document.getElementById('email').value"),'test@example.test');
  console.log('PASS real Chromium contact failure stays on form and retains input');
  await evaluate("localStorage.setItem('ei_ab_variant','A');localStorage.removeItem('ei_dismissed');localStorage.removeItem('ei_converted');window.dispatchEvent(new Event('pointermove'));true");
  await waitFor("!!document.querySelector('button[aria-label=\"Open chat\"]')",'deferred chat loaded');
  await evaluate("document.dispatchEvent(new MouseEvent('mouseleave'));true");
  await waitFor("!!document.querySelector('input[placeholder=\"Your name\"]')",'exit offer displayed');
  await evaluate("(()=>{const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;for(const [placeholder,value] of [['Your name','Synthetic Test'],['Your email','test@example.test']]){const el=document.querySelector('input[placeholder=\"'+placeholder+'\"]');set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}));}return true})()");
  await sleep(250);
  await evaluate("document.querySelector('input[placeholder=\"Your name\"]').closest('form').requestSubmit();true");
  await waitFor("[...document.querySelectorAll('[role=\"alert\"]')].some(e=>e.textContent.includes(\"couldn't confirm your request\"))",'exit form provider error');
  assert.equal(await evaluate("document.body.innerText.includes('Request Received')"),false);
  assert.equal(await evaluate("document.querySelector('input[placeholder=\"Your email\"]').value"),'test@example.test');
  console.log('PASS real Chromium exit-intent failure never shows success');
  assert.deepEqual(exceptions,[],'Unexpected browser runtime exceptions');
  console.log('PASS no uncaught runtime exceptions in tested flows');
} finally {
  if(ws)ws.close();
  for(const r of requests.values()){clearTimeout(r.timer);r.reject(Error('Browser closed'));}
  chrome.kill();
  await sleep(300);
  await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200});
}
