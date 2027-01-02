# OPERATION NXT LEVEL BUILDS V1000 — transformation

Baseline: main 53341d08143813e8252a935d59c0e9e7b5a7cfe8.
First increment c9ba1f1e0789fcab3f30748feeed6aff622aed86 added 20 local skills and /experience-lab. GitHub CI run 49616552454 completed successfully.

## Second increment — approved chrome / AI / device direction
- Upgrade the real homepage on the isolated development branch.
- CSS-extruded NXT centerpiece, mouse-responsive depth, glass service cards, selectable workflow visualization, device showroom using existing project screenshots, and dark closing CTA.
- Preserve local SEO metadata, contact and phone links, founder copy, project cards, service paths and coaster route.
- At the second increment, no new runtime packages or WebGL were added. AI visualization illustrates workflows; it does not run those workflows. Phone frame uses the same existing screenshot, not a separate verified mobile capture.
- No production deploy or new spend. PR remains draft.

## Release gates (pending for second increment)
- GitHub CI / lint / build, explicit typecheck, browser and physical iPhone tests.
- Check mobile overflow, keyboard, reduced motion, lead delivery, route behavior and Lighthouse comparison.
- Reconcile master-only coaster asset rewrite before merging or deploying the primary website.
- Compare preview against approved concept renders and iterate; real-time WebGL and custom models remain optional subsequent work.

## Third increment — NXT 3D V2
- Second increment CI run 49620598756 completed successfully.
- Add lazy-loaded native WebGL torus mesh with simulated reflective shading and a rotating 3D network point/edge mesh. CSS chrome lettering and SVG remain as fallback; not photorealistic environment-mapped reflections.
- GPU rendering is desktop fine-pointer only, caps internal canvas dimension at 850 pixels, limits animation to 4.2 seconds, repaints on scroll, pauses offscreen and when document hidden, handles reduced motion and context loss. Scroll transforms also support the CSS device frames.
- No new npm dependencies or deployment costs. Browser rendering, shader compilation on actual devices, accessibility and performance are not yet verified. Third increment CI pending.

## Fourth increment — Signature edition
- V2 GitHub CI 49621225759 passed. Add solid NXT letter geometry to the native WebGL renderer; retain CSS word when GPU unavailable. Simulated metal, not photorealistic environment maps.
- Extend dimensional service scenes to web design, AI, SEO and Google Ads; add showroom to work page; refine shared nav and keyboard dropdown controls.
- No dependency or hosting changes. Browser/physical iPhone validation pending; no deployment. Replacing existing service hero photos on web design and SEO is an intentional design decision for the signature aesthetic; original assets remain in git.

## Fifth increment — acceptance and fixes
- Correct portfolio showroom data binding to existing allProjects alias; improve Escape and focus-exit navigation behavior; avoid redundant canvas resize clears.
- Add isolated browser CI: 8 local routes × desktop Chromium, emulated iPhone WebKit and 320px reduced-motion Chromium, screenshots and JSON evidence. Tests check HTTP response, visible heading, overflow, JavaScript errors, interactive controls and desktop WebGL initialization. Test-only Playwright version pinned; no application dependency or lockfile changes.
- Browser suite is newly authored, not yet run at commit time. WebKit emulation is not a physical iPhone test. No external calls or actual form submissions in this suite. Standard public-repository GitHub-hosted runner selected; no Railway service created.

## Sixth increment — preview validation infrastructure
- Commit aa2cf4a87ce56c7ba511bca1f356797fed92e87e: lint and build passed (CI 49621962909); explicit tsc and build also passed in browser run 49621963192. Browser installation failed before tests because ubuntu-latest resolved to Ubuntu 26.04, unsupported by pinned Playwright 1.56.1.
- Pin browser runner to Ubuntu 24.04 and isolate Playwright installation in runner temp, so installing test tooling cannot mutate the application dependency tree. Re-run browser checks on the new commit. Previous test installation reported dependency advisories; actual locked application dependencies require separate audit and triage, not forced upgrades.
- Existing Railway preview belongs to the separate coaster service. Do not repurpose it. No new hosting service or production deployment made. Standalone HTML concept preview was separately delivered in chat; its Chromium checks do not validate the full Next.js application.

## Seventh increment — founder and original brand preservation
- Restore original Daytona hero video behind the new dimensional hero, with original static photo retained. Rebalance overlays to show the photography.
- Add existing founder portrait to the founder introduction, and restore the original desk and Daytona SEO photography together with dimensional graphics on those service pages.
- Preserve all original pages, public business information, logo, footer, project records, images and videos. No invented portrait or client image. These changes are on the development branch; browser visual verification pending.

## Eighth increment — cinematic signature upgrade
- Prior CI 49623501231 passed. Browser run 49623501247: 23/24 passed; desktop WebGL initialized; iPhone WebKit homepage overflowed 39px. The current changes constrain the hero/mobile geometry and add detailed overflow diagnostics; a rerun is required to verify the fix.
- New beveled extruded letter beams, procedural studio reflection shader, larger stage with lit platform and grid, dimensional keyboard and phone frames, continuous dark founder and portfolio sections with existing photos and screenshots.
- No external visual assets or packages added. The procedural render is not a photorealistic baked model; comparison against the approved reference is pending browser screenshots. Existing content, links, and public assets retained. Production not deployed.

## Ninth increment — targeted iPhone WebKit correction
- Cinematic commit 18be197695932bb3b165e84be587f1ec9e9f1954 passed CI 49690893424, explicit TypeScript and build. Browser run 49690893500 passed 23/24 scenarios including desktop WebGL. The sole failure remained homepage iPhone WebKit overflow (390px viewport, 429px scroll width); diagnostics identified chromeLayer and chromeFace spans beyond the viewport.
- Replace implicit layered grid layout with a bounded absolute-positioned letter box. Mobile/coarse-pointer fallback uses a single gradient face with layered shadows and a paint-contained stage instead of coplanar 3D spans. Desktop GPU rendering remains unchanged. No original content/assets removed.
- Latest correction requires a fresh browser run; no physical iPhone or production release claimed. Rollback: revert this commit on development branch.

## Tenth increment — mobile-first signature
- Reviewed actual archived screenshots from browser run 49860968753. The iPhone WebKit screenshots show missing global styles and broken images, not merely overflowing chrome layers. 23/24 prior reported checks are insufficient to establish visual readiness. Build CI 49860968668 passed.
- Replace layered text fallback with bounded, font-independent SVG extruded lettering; mobile hero places compact visual first, then headline, quote and call actions, original founder photo and stats. Desktop GPU geometry retained.
- Improve mobile gutters, safe-area bottom bar, navigation disclosure controls, touch targets, compact service sections and portfolio selector.
- Local HTTP test documents omit only the upgrade-insecure-requests CSP directive via Playwright interception (hypothesis for missing local assets, not verified). Production security config is unchanged. Require sticky nav styles and loaded logo/hero images before reporting pass; exercise mobile menu; add 320px and 430px WebKit checks (40 total route/scenario combinations).
- New commit is not browser validated or deployed. Original media, business information, forms and service routes retained. Revert commit on development branch if necessary.

## 2027-01-01 - Search content and indexing (branch seo/blogs-indexing-2027-01, not released)
- Source: master 7b69471. Skills read: search-intelligence, quality-engineering, growth-engine.
- Added six guides (app/blog/posts-2027.ts) for topics the site already appears for in Search Console. Expanded the SEO, web design, contractor and free website audit pages. Added article Open Graph metadata, /coaster in the sitemap and a canonical tag on the coaster page.
- Local results: tsc, eslint and next build pass; local crawl found every sitemap page except /coaster (separate service, not run locally) returning 200 with a matching canonical, one h1, valid JSON-LD and no duplicate titles.
- Not verified: Google index status (needs URL Inspection) and physical devices. Older blog claims about client results need owner confirmation.
- Rollback: revert this branch's merge commit.

## 2027-01-02 - Form failure fallback (branch fix/form-email-fallback, not released)
- Source: master e976b58. Skill read: lead-management.
- Contact and audit forms now offer call and prefilled-email links when sending fails. This is a stopgap: Resend still rejects mail until the owner replaces the production API key.
- Rollback: revert this branch's merge commit.

## Dead LinkedIn link removed (2027-01-02)
- linkedin.com/company/nxtlevelbuilds does not exist. Removed the footer icon and both `sameAs` entries in `app/layout.tsx`. Restore all three if the owner creates the page.
- Owner approved publishing this change once CI passes.

## 2027-01-02 - Homepage loading screen (branch claude/project-thread-w63726, not released)
- Owner asked for a standout loading page. Replaces the retired IntroLoader design and restores it to the homepage, superseding the earlier "no blocking intro" note in INTEGRATION.md. Skills read: motion-design, performance, quality-engineering.
- CSS-only 2.4s timeline over the server-rendered page: components/IntroLoader.tsx, components/IntroMark.tsx (logo traced to SVG), app/globals.css. Homepage only, once per session, skippable, off for reduced motion. /?intro replays it.
- Not verified: physical iPhone/Android and Safari.
- Rollback: remove <IntroLoader /> from app/page.tsx.

## Google review button (2027-01-02)
- The homepage review link now opens the Google review form for NXT Level Builds (link copied from the Business Profile, opened and confirmed) and is styled as a button.
- Owner approved publishing this change once CI passes.
