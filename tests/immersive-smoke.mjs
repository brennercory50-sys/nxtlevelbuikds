import { chromium, webkit, devices } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:3000';
const out = 'artifacts/immersive';
await mkdir(out, { recursive: true });
const routes = ['/', '/services/web-design', '/services/ai-automation', '/services/seo', '/services/google-ads', '/work', '/contact', '/experience-lab', '/services', '/about'];
const report = [];
const failures = [];
const scenarios = [
  { name:'desktop', engine:chromium, options:{ viewport:{width:1440,height:900}, reducedMotion:'no-preference' }, launch:{ args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] } },
  { name:'iphone-webkit', engine:webkit, options:{ ...devices['iPhone 13'], reducedMotion:'no-preference' } },
  { name:'narrow-reduced', engine:chromium, options:{ viewport:{width:320,height:720}, reducedMotion:'reduce', hasTouch:true } },
  { name:'iphone-large', engine:webkit, options:{ ...devices['iPhone 13'], viewport:{width:430,height:932}, reducedMotion:'no-preference' } },
  { name:'iphone-small', engine:webkit, options:{ ...devices['iPhone 13'], viewport:{width:320,height:700}, reducedMotion:'reduce' } },
];
for (const scenario of scenarios) {
  const browser=await scenario.engine.launch(scenario.launch ?? {});
  try {
    const context=await browser.newContext(scenario.options);
    const page=await context.newPage();
    // Test only the local site; do not call analytics, real lead endpoints or external APIs.
    await page.route('**/*', async route => {
      const request=route.request();
      if(!request.url().startsWith(base+'/'))return route.abort();
      if(request.resourceType()!=='document')return route.continue();
      const response=await route.fetch();
      const headers={...response.headers()};
      if(headers['content-security-policy']){
        headers['content-security-policy']=headers['content-security-policy'].split(';').filter(d=>d.trim()!=='upgrade-insecure-requests').join(';');
      }
      return route.fulfill({response,headers});
    });
    let errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    for (const path of routes) {
      errors=[];
      const entry={ scenario:scenario.name, path };
      try {
        const response=await page.goto(base+path,{waitUntil:'networkidle'});
        assert.ok(response?.ok(), 'HTTP '+response?.status());
        await page.locator('main h1').first().waitFor({state:'visible'});
        await page.waitForTimeout(1800);
        await page.waitForFunction(()=>getComputedStyle(document.querySelector('nav')).position==='sticky',null,{timeout:8000});
        await page.waitForFunction(()=>{const img=document.querySelector('nav img');return img?.complete&&img.naturalWidth>0;},null,{timeout:8000});
        if(path==='/'){
          const heroImage=page.locator('img[alt="Aerial view of the Main Street Pier in Daytona Beach"]');
          await heroImage.evaluate(img=>img.decode());
          assert.ok(await heroImage.evaluate(img=>img.naturalWidth>0),'Hero image missing');
          if(scenario.name!=='desktop'){
            const menu=page.getByRole('button',{name:'Toggle menu'});
            await menu.click();
            assert.equal(await menu.getAttribute('aria-expanded'),'true');
            const services=page.locator('#nxt-mobile-menu').getByRole('button',{name:'Services'});
            await services.click();
            assert.equal(await services.getAttribute('aria-expanded'),'true');
            assert.ok(await page.locator('#nxt-mobile-services').getByRole('link',{name:'Web Design & Dev'}).isVisible());
            await menu.click();
            assert.equal(await menu.getAttribute('aria-expanded'),'false');
          }
        }
        const dimensions=await page.evaluate(()=>{const width=document.documentElement.clientWidth;return {width,scrollWidth:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('main *,header *,nav *,footer *')].map(el=>({el,rect:el.getBoundingClientRect()})).filter(({rect})=>rect.right>width+2||rect.left< -2).slice(0,15).map(({el,rect})=>({tag:el.tagName,cls:String(el.className).slice(0,110),left:Math.round(rect.left),right:Math.round(rect.right)}))};});
        assert.ok(dimensions.scrollWidth<=dimensions.width+1, JSON.stringify(dimensions));
        if(path==='/services'){
          assert.equal(await page.locator('main article').count(),4,'Four service catalog cards required');
          for(const route of ['/services/web-design','/services/google-ads','/services/seo','/services/ai-automation']) assert.ok(await page.locator('main article a[href="'+route+'"]').isVisible(),'Service link missing '+route);
        }
        const footer=page.locator('footer');
        assert.ok(await footer.getByRole('link',{name:'Start your project',exact:true}).count(),'Footer primary action missing');
        assert.equal(await footer.locator('a[href="tel:+13863164008"]').count(),1,'Footer phone missing');
        assert.ok(await footer.locator('a[href="/coaster"]').count(),'Coaster link missing');
        if(path.startsWith('/services/')){
          const diagram=page.locator('[data-service-scene]');
          assert.equal(await diagram.count(),1,'Unique service diagram missing');
          assert.ok(await diagram.isVisible(),'Service diagram invisible');
          const stages=diagram.getByRole('button');
          assert.equal(await stages.count(),3,'Interactive stage count');
          const original=await diagram.locator('[aria-live="polite"]').innerText();
          await stages.nth(2).click();
          assert.equal(await stages.nth(2).getAttribute('aria-pressed'),'true');
          assert.notEqual(await diagram.locator('[aria-live="polite"]').innerText(),original);
          await stages.nth(0).click();
        }
        if(path==='/'){
          const workflow=page.getByRole('button',{name:'Automate workflows',exact:true});
          await workflow.click();
          assert.equal(await workflow.getAttribute('aria-pressed'),'true');
          assert.equal(await page.locator('[data-preview-device]').getAttribute('data-preview-device'),'phone');
          await page.getByRole('button',{name:'Next Level Screening',exact:true}).click();
          assert.equal(await page.locator('[data-preview-device]').getAttribute('data-preview-device'),'desktop');
          const selectedImage=page.getByRole('img',{name:'Next Level Screening archived desktop homepage'});
          await selectedImage.scrollIntoViewIfNeeded();
          await page.waitForFunction(()=>{const img=document.querySelector('[data-preview-device="desktop"] img');return img?.complete&&img.naturalWidth>0;},null,{timeout:15000});
          await selectedImage.evaluate(img=>img.decode());
          assert.ok(await page.getByRole('heading',{name:'Next Level Screening',exact:true}).count());
          assert.equal(await page.getByRole('link',{name:'View project →',exact:true}).getAttribute('href'),'/work/next-level-screening');
          if(scenario.name==='desktop'){
            await page.evaluate(()=>window.scrollTo(0,0));
            await page.locator('canvas[data-variant="chrome"][data-ready="true"]').waitFor({state:'attached',timeout:12000});
            entry.webglChromeReady=true;
          }
          if(scenario.options.reducedMotion==='reduce'){
            assert.equal(await page.locator('canvas[data-ready="true"]').count(),0);
          }
        }
        await page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
        await page.waitForFunction(()=>window.scrollY===0);
        const navBounds=await page.locator('nav').boundingBox();
        assert.ok(navBounds&&navBounds.y>=-1&&navBounds.y<2,'Navigation not at top of screenshot');
        await page.screenshot({scale:'css',path:out+'/'+scenario.name+'-'+(path==='/'?'home':path.slice(1).replaceAll('/','-'))+'.png',fullPage:true,animations:'disabled'});
        assert.deepEqual(errors,[]);
        entry.status='passed';
      } catch(error){
        entry.status='failed';entry.error=String(error);entry.pageErrors=errors;
        failures.push(entry);
        await page.screenshot({path:out+'/'+scenario.name+'-'+(path==='/'?'home':path.slice(1).replaceAll('/','-'))+'-failure.png',fullPage:true,scale:'css'}).catch(()=>{});
      }
      report.push(entry);
    }
    await context.close();
  } finally { await browser.close(); }
}
await writeFile(out+'/report.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(failures.length)process.exitCode=1;
