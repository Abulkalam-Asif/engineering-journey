# Innovexle work digest (from daily-report.md)

Last updated: 2026-11-12
Source: `daily-report.md` in this folder, the daily report from 2026-02-02 to 2026-11-11. This digest exists so a new chat does not have to re-read the 180 KB original. All facts below come from the report; nothing is invented. Items marked **(verify)** need your confirmation before they go on the CV.

## At a glance
- 209 daily entries: 195 working days, 14 public holidays or leave days (4 of them leave).
- About 1,552 logged hours on working days (average 7.96). These include standup, lunch and prayer time, so do not quote them as "hours coded".
- 8 weekend entries (e.g. 2026-05-10, a Sunday with a very short deadline that was met).
- Probation cleared: 2026-05-15.
- Stack evidenced in the report: Node.js/Express/TypeScript, MongoDB (Mongoose), Next.js 15, React, Redux, MUI, Socket.IO, Stripe (Checkout, Connect, webhooks, escrow transfers), node-cron, Twilio, OpenAI Moderation API, SerpApi, Jest, ExcelJS, Chart.js, Vercel, AWS (S3 signed URLs), Google Tag Manager/GA4, Postman, i18n in 6 languages.
- Not evidenced in the report: **AWS EC2** (on your CV's Innovexle entry), GraphQL, Playwright, Selenium, n8n, Retell AI, PostgreSQL. They may come from other projects (BACKLOG B-003).

## Themes, newest evidence first within each

### 1. Customer Support module (2026-03-10 to 2026-11-11)
Started on B2C (2026-03-10), moved to B2B (2026-04-17 to 2026-05-14), then kept extending both.
- Escalation system: manual and automatic escalation, 24-hour lock, tiers 1 to 3, escalation history in the chat timeline, admin mediation workflow with states.
- SLA engine: 30-minute cron with warning (20-24h), response breach (24-48h) and resolution breach (48h+) windows, auto-escalation to tier 3, seller notifications by app and email. In Nov 2026 extended to trade-in rooms with an agent/owner/admin warning job and live countdown pills (2026-11-10, 2026-11-11).
- Audit trail (SupportAuditLog), soft delete of messages, CSAT ratings, operator KPIs, CS analytics dashboard with 30-day trends.
- Dispute resolution panel with Stripe refunds and fund release (idempotency keys, atomic room claim).
- Abuse moderation: regex plus OpenAI Moderation API, flagged-messages review queue.
- Seller performance: CS penalty score feeding the buy-box algorithm, weekly and daily crons, review-required status, warranty badge cron (5+ tickets, under 10% escalation in 90 days).
- Warranty claim workflow, structured reason/issue forms, Help Center search API, attachments (.txt/.spx/.pdf) with magic-byte checks.
- Real-time chat (2026-09-10 to 2026-09-25): Socket.IO gateway with RBAC room access, typing indicators, unread counts, desktop notifications, audio alert, reconnect tested, per-role read receipts with a backfill migration.
- Side-drawer chat and platform tickets (2026-10-21, 2026-11-06), buyer-friendly SLA badges (2026-11-04).

### 2. Security assessment remediation (2026-02-03 to 2026-07, plus later items)
Fixes and retests against the penetration-test findings on B2C and B2B (VULN IDs appear in the report).
- Auth: v3 login and MFA APIs integrated for admin, seller and buyer; MFA and reCAPTCHA on B2B (2026-05-13); admin MFA branch review (2026-07-13); forced password change; admin email-verification flow; password policy; role-specific JWT lifetimes (8h admin, 12h seller, 24h buyer) with idle-timeout warning modal; session invalidation on password reset and change; cookie/session fixes.
- Rate limiting: Mongo-backed store (the in-memory one reset on every Vercel cold start), tighter login limit, signup limiter; found the cause of production login lockouts (all visitors treated as one) on 2026-08-07.
- Input and output: stored-XSS sanitisation, null-byte and Unicode/Punycode validation, email sub-address and disposable-email blocking, PDF upload hardening, response allowlists (removed password hash and 11 other fields).
- Exposure: privatised public APIs, security headers (CSP, anti-clickjacking, Permissions-Policy, HSTS), obfuscated admin path, gated Swagger docs (2026-10-19), removed staff contact details from a public CMS endpoint (2026-10-27).
- Analytics privacy: Google Consent Mode v2, cookie consent banner, PII redaction in GA4 page views (2026-04-27 to 2026-05-20).
- Verified fixes and updated the assessment sheet; tested other people's fixes on staging.

### 3. Promo Codes and Discounts engine (2026-06-23 to 2026-11-04)
- Models and services: Promotion, PromoCode, PromoCodeUsage, PriceHistory, PriceReferenceTracker; activation, expiry, cancel, conflict guard; per-region overlays.
- EU Omnibus compliance: 30-day lowest-price reference, genuine-reduction gating, compliance preview endpoint; Nov 2026 fix for discarded discounts blocking strikethrough (1-hour grace window).
- Promo codes: 7 eligibility checks, three-state reservation with auto-expiry (fixes abandoned carts exhausting limited codes), atomic concurrency guard and a transaction fix for a double-grant race, min spend, usage limits, personalised and single-use codes, free-shipping codes, no stacking on discounted items.
- Money paths: Stripe charges the post-discount total, vendor payouts split per seller by funding source, rounding bug fixed.
- UI: vendor and admin pages for promotions and promo codes, cart and checkout alerts, listing-card badges.
- Finalised and raised PRs 2026-07-10; testing and a full-diff regression review followed.

### 4. Market-specific pricing and multi-currency (2026-05-07 to 2026-06-21)
- Region-based listings and pricing: listingRegions, regionalPrices, per-region buy-box algorithm, region-aware cart, checkout guards, 6 to 15 supported regions (2026-05-21).
- Localisation: automatic region, currency and language detection (IP first, then replaced by browser timezone detection on 2026-06-03).
- FX engine: researched Stripe FX Quotes, built FxRates model plus midnight cron fetching ECB rates, charm rounding, preferred base currency per seller, trade-in margin handling.
- 5% marketplace commission in the escrow and payout flow (2026-06-19).

### 5. Zones, warehouses and checkout shipping (2026-09-11 to 2026-11-11)
- Per-zone product activation, zone deactivation cascade with restore, repair sweep (hourly job, transactional owed records), warehouse create/update/delete cascade.
- Checkout destination validation across preview, order creation and Stripe payment re-check; buyers can ship to any of 47 countries based on seller zones (2026-10-30).
- Load tested the cascade up to 260,000 product rows (2026-11-11).

### 6. Trade-in module (2026-06-21 to 2026-10-08, plus Nov SLA work)
- Compliance center for regional registrations, data wipe certificate flow, device logging, offer re-award and country handling.
- PDP trade-in drawer, read-only preview endpoint with rate limiting (modelled on Back Market with the QA lead), saved estimates, after-trade-in prices in cart and checkout.
- Nightly highest-bidder selection (TradeInActiveBid).

### 7. AI-assisted catalogue creation and bulk upload (2026-07-13 to 2026-10-12)
- Integrated the AI developer's catalogue service: proxy module, review and settings endpoints, admin AI settings screen, duplicate detection with embeddings sync, audit decisions, vendor access.
- Bulk upload: per-seller dynamic XLSX template, validation, discard rows, AI reprocess, model creation.
- Duplicate-catalogue detection by MPN, GTIN or configuration; vendor catalogue selection wizard (2026-07-13).

### 8. Storefront, SEO and growth
- Product detail page redesign (2026-08-13 to 2026-08-24), Buy Now checkout (2026-08-27), Google reviews carousel via SerpApi with a safe sync job (2026-09-22), automated Hot Deals/Trending/Latest feeds with view tracking and cache purge (2026-10-13 to 2026-10-20), localised subcategory URLs with redirects (2026-10-19), metadata and Merchant Center verification, blog fixes.

### 9. Production operations
- 2026-11-06: repaired 237 seller users in stages (dry run, backup, rollback files) and restored 379 customer care documents.
- 2026-10-15: copied 141 MongoDB collections between databases with a dry-run script and matching counts and indexes.
- Hotfixes with separate worktrees, merge-conflict resolution for production releases, production migrations, stale Vercel cache diagnosis, build-issue fixes.

## Evidence for the Claude Code workflow section (BACKLOG B-008)
Dated mentions in the report that may help document how the workflow evolved:
- 2026-02-10: set up GitHub Copilot premium for the organisation.
- 2026-03-10: began discussing solutions with AI.
- 2026-06-21: reviewed an epic with GitHub Copilot and Claude Code.
- From about 2026-09-21 the entries change shape: "planned the story, settled N design decisions with the QA lead", build, test, multi-lens code review, PRs, docs updated.
- 2026-10-13 and 2026-10-26: multi-lens code reviews; 
- 2026-10-28: analysed Claude config and test files tracked in git.
- 2026-11-03: restructured the b2c workspace into a private repo for docs, Claude skills and workflow config. 
- 2026-11-04 and 2026-11-10: separate worktrees, a docs skill that commits only its own changes.
- Tests per feature grow noticeably (13, 12, 33 backend tests in single days in October).