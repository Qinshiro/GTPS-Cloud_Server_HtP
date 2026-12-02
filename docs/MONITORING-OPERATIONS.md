# Monitoring operations

Cron: GET /api/cron, bearer CRON_SECRET, every minute. Manual test: POST /api/test-webhook with same bearer. Never publish secrets. Rotate exposed credentials and redeploy; update scheduler authorization.

Public GET /api/status returns live health and upstream request durations. GET /api/history returns sampled hourly buckets, period uptime, peaks and incident history. Bucket fields: epoch hour, online, offline, unknown, optional sampled peak. Missing checks are not uptime. Degraded counts as reachable. History is retained for 720 hourly buckets. Graph groups 7/30-day ranges into rolling 24-hour blocks.

The first upgraded scheduler run queues a startup message once. Status transitions require three separate consecutive minute checks after baseline. Pending webhook events are persisted before delivery, retried with backoff, and delivered FIFO. Discord does not guarantee idempotency: a successful send followed by a failed Redis write can duplicate a message. Monitor reload is not proof of server restart.

Normal scheduler budget: about 172800 Redis commands per 30 days, excluding delivery writes, public history reads and retries. Check actual usage in Upstash console; no quota API is configured. No guarantee of free-tier fit.

Validation: manual webhook confirmed by owner; automatic offline/recovery, reload, retries and deployment still require live tests. Maintenance announcement remains separate from measured availability.
