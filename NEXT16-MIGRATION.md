# Next.js 16 migration candidate — 2026-12-25

Isolated branch based on website audit commit 9650b4c167ba818d0d04d33b6dc4e9c720383f4e. No Railway service targets this branch. Not approved for merge or deploy.

Baseline CI 51842471370: build, lead/config tests and pinned coaster HTTP/budget tests passed; runtime audit failed (1 critical, 3 high); full audit failed. npm recommends Next.js and eslint-config-next 16.5.3. Verified current stable Next 16.5.3, React 19.3.1, Zod 4.6.7, PostCSS 8.5.35 using published package listings. Sources: https://nextjs.org/support-policy and https://nextjs.org/docs/app/guides/upgrading/version-16.

Changes: explicit supported framework and React targets, Node 22, ESLint flat config/CLI, equivalent proxy convention preserving QR and canonical redirects, Webpack retained to minimize build changes. Tailwind 3 and original visual assets remain. Dynamic routes already await params. Generated lockfile must be retrieved from migration CI artifact and committed via reviewed isolated branch update. Do not merge stale lockfile or temporary migration workflow. Never force npm audit fixes. Review any lint/type/build failures and full dependency audit results. Verify actual Railway build Node version, environment variables, browser behaviors and all live routes before owner-approved release.

No production or storage changes, customer emails, or provider requests are authorized here.

Sharp 0.35.6 is also an explicit audited migration target, moved to runtime dependencies to support self-hosted image optimization. Added local optimizer smoke test; npm audit must confirm no vulnerable nested copy remains. Normal CI now uses Node 22, generated route types and a strict all-severity audit on this candidate branch's future promoted code.
