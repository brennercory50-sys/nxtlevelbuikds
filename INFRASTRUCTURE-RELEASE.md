# Operation 03 release controls

This document prepares owner review only. Do not merge or push master/main or modify Railway resources without explicit release approval. Website and coaster are separate deploy targets. Current known good production commits: website 8da83448e8b64ef2ab1df020af58562146bd02c3; coaster 53341d08143813e8252a935d59c0e9e7b5a7cfe8. Reconfirm before release.

## Preconditions
- Clean CI on exact candidate commit: npm ci, audit all severities (runtime and full), lint, generated route type check, regression tests, build, HTTP and browser smoke. Preserve the committed audited lockfile. Coaster audit tests must also pass on its exact candidate SHA.
- Owner-approved production branch protection for master and main: restrict direct pushes, require PR and applicable passing checks, prevent deletion and force pushes. Use branch-specific required checks that actually run. Do not require a skipped job. The two branch trees have distinct workflows; add a dedicated coaster production check through a separately coordinated release change if required. Enable Railway deployment approvals/CI gating only after validating trigger behavior; no setting changed by this document.
- Website: verify Node 22 build and runtime, expected branch/env vars, no preview secrets or live rewrites, correct canonical domain and QR behavior. Provision and test private encrypted lead outbox as specified in LEAD-RECOVERY.md before releasing that code. Require mounted storage and secret at runtime. Coaster: provision and test its separate persistent AI budget volume before releasing the budget change. Do not release either candidate into unconfigured production.
- Confirm owner-approved retention/cleanup, backups, secure key backup and recovery. Verify data and quota persistence across restart. No secrets in GitHub or public logs. Budget and outbox designs require one active writer.
- Test live-owner inbox delivery in an approved isolated environment with synthetic submissions. No real customer communication during verification. Provider acceptance is not proof of inbox delivery.
- Set service liveness/readiness checks and monitor uptime, failed leads, pending/unreadable records, resource/volume usage, API errors and QR compatibility. Avoid public diagnostic endpoints exposing PII. Establish external monitoring destination and spending limits at release checkpoint.

## Release and recovery
1. Review diffs, exact candidate SHAs and CI runs. Preserve rollback deployment IDs, previous configuration and volume backups. Verify permissions/branch settings and deployment approval mechanism.
2. Coordinate isolated preview deployment, test synthetic email and AI requests using approved credentials/quotas, then request explicit production release approval. Never deploy merely because operation review is approved.
3. Deploy one service at a time; verify health, logs, QR routing, assets, normal homepage, forms, headers, and confirmed owner inbox receipt. Do not change DNS or delete data.
4. If readiness fails or leads/QR fail, stop release and request authorized rollback to previous known-good code/config. Preserve volume state and encryption key; never restore stale budget or outbox state over newer data without reconciliation. Confirm rollback functionality and owner receipt before declaring recovery.
5. Document exact deployed commit IDs, verification evidence, remaining risk, backup/restore procedure and monthly review.

Operation 04 remains locked. Production infrastructure is not certified until actual environment and inbox checks are completed.
