# NXT launch gate — all seven workstreams

Candidate is an isolated audit branch. Do not merge or deploy production without explicit release approval.

| Workstream | Acceptance criteria |
| --- | --- |
| Video | Actual time advances, manual pause and resume, offscreen pause, reduced-motion no download. |
| Mobile | 320–430px and desktop browser cases; physical iPhone Safari and Android Chrome; no clipping or blocked contact controls. |
| Portfolio | Archived images decode; founder-owned project identified; no invented testimonials or results. |
| Conversion | Service links preselect scope; only confirmed server success counts as a lead; fake-provider regression and a separately authorized live receipt. |
| Intelligence | Rules-based assistant accurately disclosed, quote and timeline claims grounded, no unsolicited booking after refusal. Live model/integrations require separate approved provider, budget and data handling. |
| Infrastructure | Website and coaster production service snapshots unchanged; encrypted outbox private directory + key on durable single-writer volume; coaster budget ledger volume; restore drill; CI deployment gating; live health/readiness checks; monitoring. |
| Launch | Exact reviewed commit, all CI checks and screenshot evidence, accessibility/performance review, physical device confirmation, owner approval, tested rollback. |

## Production checklist (not yet applied)
1. Snapshot deployed commits, branch configuration, public routes and environment variable names. Preserve coaster QR rewrites.
2. Provision separate private persistent volumes for the website outbox and coaster ledger with approved hosting cost. Configure the outbox subdirectory mode 0700 and 32-byte random base64 key using Railway secrets; never commit a key. Configure AI_BUDGET_FILE under its private volume. Use one writer per volume. Verify backup/restore before release.
3. Configure production readiness healthcheck and CI gate. Readiness must not return healthy if lead storage or mail configuration is missing. Confirm actual email delivery with an authorized synthetic inquiry and owner receipt. Verify idempotency and recovery. Do not send real emails during preview.
4. Establish monitoring for 5xx, readiness, failed outbox records, failed AI budget ledger operations and spend. Confirm alerts and rollback procedures.
5. Confirm preview header noindex, production canonical URLs and sitemap, lead routes, tracking, protected coaster path. Do not interpret preview SEO scores as production SEO.
6. Explicit owner release authorization, merge only approved commits, deploy and verify exact SHA, run authorized synthetic check, rollback to recorded healthy deployments if acceptance fails.

## Preview isolation
The existing separate Railway preview remains pinned. No provider secrets are copied. Preview notice enabled only with NEXT_PUBLIC_NXT_PREVIEW=1 at build. New code goes through CI before updating the preview. Public preview is for owner review only; it does not receive live leads or proxy the live AI coaster.

## Current limitations
No production storage, live mail receipt, physical devices, external generative AI credentials/budget or independent final approval have been provided. These are release gates rather than completed tasks.
