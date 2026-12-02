# AshGTPS v1.0.0 — Release candidate validation

Date: 2026-12-03 (WIB)

## Production evidence
Owner confirmed manual Discord webhook delivery. Owner screenshots show automatic offline notification at 03:44, maintenance started and Lua monitor reload at 03:45, online recovery at 03:47 with 179 seconds observed downtime, and additional Lua reload notifications at 03:47 and 03:48. Owner indicated reloads were intentional. Observed downtime is measured between confirmed transitions, not exact process downtime.

## Release gates
- [x] Production deployment READY (commit 2d79ee3)
- [x] Lua monitor and dual upstream integration
- [x] Authenticated cron and Redis integration
- [x] Manual webhook delivery
- [x] Automatic offline and recovery notification
- [x] Lua reload notification
- [x] Maintenance started notification
- [ ] Confirm maintenance ended notification
- [ ] Confirm startup notification
- [ ] Verify actual Upstash usage against free quota
- [ ] Confirm rotation of previously exposed cron secret and webhook
- [ ] Verify status history UI and retry behavior in production

Release status: RC1; stable designation pending remaining gates. No additional paid services required by design. No full security audit performed.
