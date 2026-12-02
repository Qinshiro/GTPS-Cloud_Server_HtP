# Monitoring operations

Cron: GET /api/cron, bearer CRON_SECRET, every minute. Manual test: POST /api/test-webhook with same bearer. Never publish secrets. Rotate exposed credentials and redeploy; update scheduler authorization.

Public GET /api/status returns live health and upstream request durations. GET /api/history returns sampled hourly buckets, period uptime, peaks and incident history. Bucket fields: epoch hour, online, offline, unknown, optional sampled peak. Missing checks are not uptime. Degraded counts as reachable. History is retained for 720 hourly buckets. Graph groups 7/30-day ranges into rolling 24-hour blocks.

The first upgraded scheduler run queues a startup message once. Status transitions require three separate consecutive minute checks after baseline. Pending webhook events are persisted before delivery, retried with backoff, and delivered FIFO. Discord does not guarantee idempotency: a successful send followed by a failed Redis write can duplicate a message. Monitor reload is not proof of server restart.

Normal scheduler budget: about 172800 Redis commands per 30 days, excluding delivery writes, public history reads and retries. Check actual usage in Upstash console; no quota API is configured. No guarantee of free-tier fit.

Validation: manual webhook confirmed by owner; automatic offline/recovery, reload, retries and deployment still require live tests. Maintenance announcement remains separate from measured availability.

## Maintenance and security
Set maintenance.enabled in Server/1475/config.json and deploy. Status history displays the announcement; the scheduler queues start/end notifications. Actual health and uptime remain measured. Outbox holds at most 100 events, preserving the oldest pending event and newest events; overflow drops intermediate events and increments droppedNotifications. Cron response exposes queue counts only to authenticated callers. Rotate previously exposed secrets and webhook, redeploy, update cron authorization. Public history is cached but public traffic can consume Redis quota. Use Upstash dashboard for actual usage; no quota credentials or billing API are configured. Review is limited to monitoring paths, not a full penetration test.
