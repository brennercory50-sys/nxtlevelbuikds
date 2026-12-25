# Absolute Foundation — engineering register (2026-12-25)

Baseline website 8da83448e8b64ef2ab1df020af58562146bd02c3; coaster 53341d08143813e8252a935d59c0e9e7b5a7cfe8. Website audit branch advanced concurrently; preserve lead repair aef69881fec31ba9b8b3ddf53dc8f1cff6b2153a and visual commit 1d806b841f0662d22247dad3576991c809c58419. The commit introducing this register contains the additional foundation changes; resolve SHA via git log.

| ID | Severity | Baseline evidence | Cause and impact | Remediation / state | Before / after and limitation |
|---|---|---|---|---|---|
| ENG-001 | Critical | app/api/contact/route.ts:31-55; app/api/lead/route.ts:36-87 | Ignored Resend returned errors; lead loss | Concurrent lead repair checks message id, stable client keys, one retry; foundation adds api_error classification and preview guard | Static defect confirmed; mock tests added; CI pending; inbox delivery and durable lead queue unverified |
| ENG-002 | Critical | app/api/chat/lead/route.ts:34-72 | False capture | Concurrent lead repair checks owner acceptance, handles missing memory conversation | Mock tests pending; actual inbox delivery unverified |
| ENG-003 | High | Railway preview has Groq/Tavily variable names and shares production environment | Credential isolation not proved | Open; isolate environment/credentials and enforce no provider egress | No production AI calls |
| ENG-004 | High | coaster-v19/server.mjs:72; production lacks listed LEAD_WEBHOOK_URL | Direct endpoint returns 503 | Open; confirm UI route and approved destination | No customer messages |
| ENG-005 | High | Railway source.checkSuites=false; GitHub branches protected=false | Unchecked release | Open; owner approval for protection and gating | Read-only |
| ENG-006 | High | .github/workflows/ci.yml:3-7 | CI missing master and tests | Add master triggers/type check; preserve existing mock tests | CI pending |
| ENG-007 | High | lib/csrf.ts:8-19 | Prefix origin bypass | Exact origin, cryptographic conversation IDs, sanitize chat website link | Added origin regression; headerless nonbrowser clients now rejected; integration pending |
| ENG-008 | High | lib/chat/store.ts:3; lib/rate-limit.ts:1; coaster-v19/server.mjs:9 | Restart resets volatile state/caps | Lead repair handles missing conversation; durable state and budgets still open | No restart or load tests |
| ENG-009 | Medium | Railway website no healthcheckPath | No readiness gate | Add liveness route; wiring requires owner approval | HTTP test pending |
| ENG-010 | Medium | coaster-v19/.env.example:2-4 | Obsolete provider docs | Open on coaster branch | Actual env names inspected |
| ENG-011 | High | next.config.mjs:25-29 | Audit builds proxy production AI | Require Railway production/master for rewrites and email | Mock preview email test added; confirm Railway build/runtime system vars, preview proxy absence and live compatibility before release |
| ENG-012 | Medium | app/api/contact/route.ts:18; app/api/lead/route.ts:18 | Malformed JSON uncontrolled | Concurrent lead repair returns 400 | Mock tests pending |

## Architecture
Next.js 14.2.35 / React 18 / TypeScript strict / Zod 4 / Resend 6. Contact/audit/chat → Resend; chat uses rule-based logic and in-memory state. Website rewrites /coaster, /coaster/assets/* and /api/analyze to Node 22+ service main:/coaster-v19 → Tavily and Groq with industry JSON fallback. GA4 analytics. Railway production environment, three single-replica US East services, no provisioned volumes, buckets or database. Preview service sleeps, AI keys present by name only. No secrets retrieved.

## Verification and rollback
Run npm ci, npm run lint, npm test, npx tsc --noEmit, npm run build. Verify browser E2E on both canonical origins, malformed input, provider failure, retry, conversion, preview no outbound email/AI, health/version and assets. Confirm Railway system variables at build and runtime before owner-approved release. No production load, real messages, credits, or data operations. Known rollback-capable deployments at inspection: website 544e8b4f-a9b9-4481-87bf-91bd59cb99e6; coaster 485b68ab-0865-4f9b-98c7-c53e4e02e7db. If approved release fails, owner approves Railway rollback and production branch revert; verify domain, health, assets and mocked lead flow. Do not roll back now.

## Outstanding
Dependency vulnerabilities, complete file review, costs, deployment isolation, provider failure simulations, durable lead recovery, E2E and independent review pending. No new infrastructure or billing changes.
