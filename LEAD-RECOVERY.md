# Lead recovery and runtime release gate

This branch is an implementation candidate, not a live deployment. No volumes, secrets, email destinations or spending have been changed.

- Owner notifications persist to an authenticated AES-256-GCM encrypted outbox before attempting Resend.
- Provider acceptance removes the encrypted customer payload from the record and retains a fingerprint and receipt for deduplication.
- An unsuccessful delivery remains pending; the API preserves its existing error response. An identical retry can recover it using the same provider idempotency key. No autonomous replay worker or new real customer messaging is enabled.
- In-flight identical requests share a send; conflicting payloads using the same key are rejected. The design requires one writer and one active replica. Do not scale this filesystem implementation across processes.
- Resend retains idempotency keys for 24 hours (https://resend.com/changelog/idempotency-keys). Ambiguous pending requests older than 23 hours are blocked from automatic replay and require operator review.
- The outbox fails closed if configuration, storage, encryption key or a record is invalid. Capacity is 5000 records. No automatic retention/deletion policy is activated; owner must approve retention, backup and cleanup policy before release. Do not store or expose key in repository or logs.
- Provider acceptance does not prove delivery to the owner's inbox. Confirmation emails to prospects retain the previous non-critical behavior, and are not stored in the owner outbox.

## Provisioning (only with production/change approval)

1. Mount a persistent Railway volume on website service (not the coaster), for example /data. Confirm RAILWAY_VOLUME_MOUNT_PATH at runtime. Create /data/leads with permissions 0700 in the authorized start environment. Never place it under public/.
2. Set LEAD_OUTBOX_DIR=/data/leads. Generate a unique 32-byte base64 LEAD_OUTBOX_KEY through an authorized secure shell, store it as a secret, and back it up securely; do not print it in chat. Do not rotate without migrating encrypted records.
3. Confirm a single replica, no concurrent writer, volume backup/restore and data retention policy. Volume attachment/redeployment requires owner approval and can cause downtime. See https://docs.railway.com/volumes.
4. Verify /api/health for liveness and /api/readiness for configured live dependency readiness (not inbox delivery). Test encrypted persistence across restart, duplicate handling, storage failure, owner receipt and browser retry using authorized synthetic requests.
5. For a private authorized operator shell, `node --experimental-strip-types scripts/lead-outbox-review.mjs` lists opaque ids/state without customer content. `--show <record-id>` privately decrypts one pending request for operator recovery. Never copy this output into public logs. This script does not send or delete anything. Review provider receipt before manually contacting or resending a lead. Do not resend outside the idempotency window without reconciliation.
6. Monitor provider acceptance, inbox delivery, pending/unreadable record counts and volume capacity. Approve retention and backup/restore before enabling production.

No public recovery endpoint exists. Preview never writes or sends real leads. The encrypted outbox is a single-service recovery mechanism, not a distributed CRM or a guarantee of delivery.
