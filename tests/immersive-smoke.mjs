import { chromium, webkit, devices } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:3000';
const out = 'artifacts/immersive';
await mkdir(out, { recursive: true });
const routes = ['/', '/services/web-design', '/services/ai-automation', '/services/seo', '/services/google-ads', '/work', '/contact', '/experience-lab', '/services', '/about', '/faq', '/blog', '/free-website-audit', '/free-seo-audit', '/work/next-level-detailing', '/work/next-level-screening'];
const report = [];
const failures = [];
const scenarios = [
  { name:'desktop', engine:chromium, options:{ viewport:{width:1440,height:900}, reducedMotion:'no-preference' }, launch:{ channel:'chrome', args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] } },
  { name:'iphone-webkit', engine:webkit, options:{ ...devices['iPhone 13'], reducedMotion:'no-preference' } },
  { name:'narrow-reduced', engine:chromium, options:{ viewport:{width:320,height:720}, reducedMotion:'reduce', hasTouch:true } },
  { name:'iphone-large', engine:webkit, options:{ ...devices['iPhone 13'], viewport:{width:430,height:932}, reducedMotion:'no-preference' } },
  { name:'iphone-small', engine:webkit, options:{ ...devices['iPhone 13'], viewport:{width:320,height:700}, reducedMotion:'reduce' } },
];
for (const scenario of scenarios) {
  const browser=await scenario.engine.launch(scenario.launch ?? {});
  try {
    const context=await browser.newContext(scenario.options);
    await context.addInitScript(() => {
      const metrics = {lcpMs:null, cls:null, longTasksMs:null};
      window.__nxtMetrics = metrics;
      try {
        const types = PerformanceObserver.supportedEntryTypes || [];
        if(types.includes('largest-contentful-paint')) new PerformanceObserver(list => {
          const entries=list.getEntries();metrics.lcpMs=Math.round(entries.at(-1).startTime);
        }).observe({type:'largest-contentful-paint',buffered:true});
        if(types.includes('layout-shift')) {
          metrics.cls=0;let start=-1,last=-1,sum=0;
          new PerformanceObserver(list => {
            for(const e of list.getEntries()){
              if(e.hadRecentInput)continue;
              if(start<0||e.startTime-last>=1000||e.startTime-start>=5000){start=e.startTime;sum=0;}
              last=e.startTime;sum+=e.value;metrics.cls=Math.max(metrics.cls,sum);
            }
          }).observe({type:'layout-shift',buffered:true});
        }
        if(types.includes('longtask')) {
          metrics.longTasksMs=0;
          new PerformanceObserver(list => {for(const e of list.getEntries())metrics.longTasksMs+=e.duration;}).observe({type:'longtask',buffered:true});
        }
      }catch{}
    });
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
        await page.waitForFunction(()=>getComputedStyle(document.querySelector('nav[aria-label="Primary navigation"]')).position==='sticky',null,{timeout:8000});
        await page.waitForFunction(()=>{const img=document.querySelector('nav[aria-label="Primary navigation"] img');return img?.complete&&img.naturalWidth>0;},null,{timeout:8000});
        entry.localPerformance=await page.evaluate(()=>{
          const nav=performance.getEntriesByType('navigation')[0];
          const resources=performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin+'/'));
          const bytes=type=>resources.filter(e=>e.initiatorType===type).reduce((sum,e)=>sum+e.transferSize,0);
          return {domContentLoadedMs:Math.round(nav.domContentLoadedEventEnd),loadEventMs:Math.round(nav.loadEventEnd),localResourceCount:resources.length,localResourceTransferBytes:resources.reduce((sum,e)=>sum+e.transferSize,0),scriptTransferBytes:bytes('script'),imageTransferBytes:bytes('img'),...window.__nxtMetrics};
        });
        if(path==='/'){
          const heroImage=page.locator('img[alt="Aerial view of the Main Street Pier in Daytona Beach"]');
          await heroImage.evaluate(img=>img.decode());
          assert.ok(await heroImage.evaluate(img=>img.naturalWidth>0),'Hero image missing');
          const video=page.locator('main video[src*="hero-daytona"]');
          if(scenario.options.reducedMotion==='reduce'){
            assert.equal(await video.count(),0,'Reduced motion must not request the hero video');
          }else if(scenario.name==='desktop'){
            const pause=page.getByRole('button',{name:'Pause background video',exact:true});
            const play=page.getByRole('button',{name:'Play background video',exact:true});
            const control=page.locator('[data-hero-video-control]');
            try {
              await video.waitFor({state:'attached',timeout:15000});
              await control.waitFor({state:'visible',timeout:15000});
              await page.waitForFunction(()=>{const el=document.querySelector('main video');return el?.readyState>=2;},null,{timeout:20000});
              // Observe actual media events; allow browser autoplay policy to
              // require an explicit user click, but never fake media playback.
              await page.waitForFunction(()=>document.querySelector('main video')?.paused===false,null,{timeout:3000}).catch(()=>{});
              if(await play.isVisible())await play.click();
              await pause.waitFor({state:'visible',timeout:20000});
              const t=await video.evaluate(el=>el.currentTime);
              await page.waitForFunction(start=>{const el=document.querySelector('main video');return el&&!el.paused&&Math.abs(el.currentTime-start)>.08;},t,{timeout:10000});
              await pause.click();
              await play.waitFor();
              await page.waitForFunction(()=>document.querySelector('main video')?.paused===true);
              const pausedAt=await video.evaluate(el=>el.currentTime);
              await page.waitForTimeout(300);
              assert.ok(Math.abs((await video.evaluate(el=>el.currentTime))-pausedAt)<.06,'Manual pause must stop video progress');
              await play.click();
              await pause.waitFor({state:'visible',timeout:20000});
              const resumedAt=await video.evaluate(el=>el.currentTime);
              await page.waitForFunction(start=>{const el=document.querySelector('main video');return el&&!el.paused&&Math.abs(el.currentTime-start)>.08;},resumedAt,{timeout:10000});
              await page.evaluate(()=>window.scrollTo({top:Math.min(document.body.scrollHeight-innerHeight,innerHeight*2),behavior:'instant'}));
              await page.waitForFunction(()=>document.querySelector('main video')?.paused===true,null,{timeout:10000});
              await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
              await pause.waitFor({state:'visible',timeout:20000});
            } catch(e) {
              entry.videoDiagnostics=await page.locator('main video').first().evaluate(el=>({src:el.getAttribute('src'),error:el.error?.message,networkState:el.networkState,readyState:el.readyState,paused:el.paused,currentTime:el.currentTime,documentHidden:document.hidden,muted:el.muted,canPlayMP4:el.canPlayType('video/mp4; codecs="avc1.42E01E"'),rect:el.getBoundingClientRect().toJSON(),connection:navigator.connection?.effectiveType}));
              throw e;
            }
          }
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
        if(path.startsWith('/work/next-level-')){
          const capture=page.locator('[data-project-evidence] img');
          await capture.scrollIntoViewIfNeeded();
          await capture.evaluate(img=>img.decode());
          assert.ok(await capture.evaluate(img=>img.naturalWidth>0),'Archived project image missing');
        }
        if(path==='/contact'){
          await page.goto(base+'/contact?service=seo#contact-form',{waitUntil:'networkidle'});
          assert.equal(await page.locator('select[name="service"]').inputValue(),'Local SEO','Service CTA prefill failed');
          await page.goto(base+path,{waitUntil:'networkidle'});
        }
        const footer=page.locator('footer');
        assert.ok(await footer.getByRole('link',{name:'Start your project',exact:true}).count(),'Footer primary action missing');
        assert.equal(await footer.locator('a[href="tel:+13863164008"]').count(),1,'Footer phone missing');
        assert.ok(await footer.locator('a[href="/coaster"]').count(),'Coaster link missing');
        if(path.startsWith('/services/')){
          const diagram=page.locator('[data-service-scene]');
          assert.equal(await diagram.count(),1,'Unique service diagram missing');
          assert.ok(await diagram.isVisible(),'Service diagram invisible');
          if(scenario.name==='iphone-webkit'||scenario.name==='iphone-large'){
            const position=await diagram.evaluate(el=>({top:el.getBoundingClientRect().top,viewport:innerHeight}));
            assert.ok(position.top < position.viewport*.88,'Service illustration starts below usable initial screen: '+JSON.stringify(position));
          }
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
          // The hero shows real project captures on wide screens only.
          const heroWork=page.locator('main figure').filter({hasText:'Real sites I built'});
          await page.evaluate(()=>window.scrollTo(0,0));
          assert.equal(await heroWork.isVisible(),page.viewportSize().width>900);
          if(scenario.options.reducedMotion==='reduce'){
            assert.equal(await page.locator('canvas[data-ready="true"]').count(),0);
          }
        }
        await page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
        await page.waitForFunction(()=>window.scrollY===0);
        const navBounds=await page.getByRole('navigation',{name:'Primary navigation',exact:true}).boundingBox();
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
