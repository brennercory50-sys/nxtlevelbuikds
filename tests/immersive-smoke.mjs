import { chromium, webkit, devices } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:3000';
const out = 'artifacts/immersive';
await mkdir(out, { recursive: true });
const routes = ['/', '/services/web-design', '/services/ai-automation', '/services/seo', '/services/google-ads', '/work', '/contact', '/experience-lab'];
const report = [];
const failures = [];
const scenarios = [
  { name:'desktop', engine:chromium, options:{ viewport:{width:1440,height:900}, reducedMotion:'no-preference' }, launch:{ args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] } },
  { name:'iphone-webkit', engine:webkit, options:{ ...devices['iPhone 13'], reducedMotion:'no-preference' } },
  { name:'narrow-reduced', engine:chromium, options:{ viewport:{width:320,height:720}, reducedMotion:'reduce', hasTouch:true } },
];
for (const scenario of scenarios) {
  const browser=await scenario.engine.launch(scenario.launch ?? {});
  try {
    const context=await browser.newContext(scenario.options);
    const page=await context.newPage();
    // Test only the local site; do not call analytics, real lead endpoints or external APIs.
    await page.route('**/*', route => route.request().url().startsWith(base+'/') ? route.continue() : route.abort());
    let errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    for (const path of routes) {
      errors=[];
      const entry={ scenario:scenario.name, path };
      try {
        const response=await page.goto(base+path,{waitUntil:'networkidle'});
        assert.ok(response?.ok(), 'HTTP '+response?.status());
        await page.locator('main h1').first().waitFor({state:'visible'});
        await page.waitForTimeout(1600);
        const dimensions=await page.evaluate(()=>{const width=document.documentElement.clientWidth;return {width,scrollWidth:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('main *,header *,nav *,footer *')].map(el=>({el,rect:el.getBoundingClientRect()})).filter(({rect})=>rect.right>width+2||rect.left< -2).slice(0,15).map(({el,rect})=>({tag:el.tagName,cls:String(el.className).slice(0,110),left:Math.round(rect.left),right:Math.round(rect.right)}))};});
        assert.ok(dimensions.scrollWidth<=dimensions.width+1, JSON.stringify(dimensions));
        if(path==='/'){
          const workflow=page.getByRole('button',{name:'Automate workflows',exact:true});
          await workflow.click();
          assert.equal(await workflow.getAttribute('aria-pressed'),'true');
          await page.getByRole('button',{name:'Next Level Screening',exact:true}).click();
          assert.ok(await page.getByRole('heading',{name:'Next Level Screening',exact:true}).count());
          assert.equal(await page.getByRole('link',{name:'View project →',exact:true}).getAttribute('href'),'/work/next-level-screening');
          if(scenario.name==='desktop'){
            await page.evaluate(()=>window.scrollTo(0,0));
            await page.locator('canvas[data-variant="chrome"][data-ready="true"]').waitFor({state:'attached',timeout:12000});
            entry.webglChromeReady=true;
          }
          if(scenario.name==='narrow-reduced'){
            assert.equal(await page.locator('canvas[data-ready="true"]').count(),0);
          }
        }
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:out+'/'+scenario.name+'-'+(path==='/'?'home':path.slice(1).replaceAll('/','-'))+'.png',fullPage:true,animations:'disabled'});
        assert.deepEqual(errors,[]);
        entry.status='passed';
      } catch(error){
        entry.status='failed';entry.error=String(error);entry.pageErrors=errors;
        failures.push(entry);
        await page.screenshot({path:out+'/'+scenario.name+'-'+(path==='/'?'home':path.slice(1).replaceAll('/','-'))+'-failure.png',fullPage:true}).catch(()=>{});
      }
      report.push(entry);
    }
    await context.close();
  } finally { await browser.close(); }
}
await writeFile(out+'/report.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(failures.length)process.exitCode=1;
