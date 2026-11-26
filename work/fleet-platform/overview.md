# Fleet platform (second Innovexle project)

Last updated: 2026-11-24

## What it is
- An admin web app and REST API for a US car-rental fleet operator (client site: gonzocar.com, whose public pages the user did not build). Phase 1: driver applications, onboarding, payments, ledgers, contracts with e-signature, Quo messages (the admin reads and replies in the dashboard), dashboard. One role only: the admin.
- The gonzocar.com application form (client's old site) also posts each application to our API, so applications appear in the admin.
- **Status:** staging on Railway, under client review. Production is not defined yet (`ARCHITECTURE.md` in the project). Staging holds the client's real data.
- **Dates:** first commit 2026-10-02, last seen 2026-11-12. About 228 of 229 backend commits and all but one frontend commit are the user's.
- **Arrangement:** a project Innovexle assigned to the user (user, 2026-11-24); it is the second project there after the Exact Solution marketplaces. The scope was written by Saad Naveed and the repos are on his GitHub account (`reference/CLIENT_SCOPE.md`). The user is the developer. Keep payment details off the CV.

## Stack (from the package files)
Backend NestJS 12, TypeORM, PostgreSQL, Gemini (`@google/genai`), IMAP (`imapflow`), S3 SDK, `pdf-lib`, Vitest and Supertest. Frontend React 19, Vite 8, TypeScript, TanStack Query, `openapi-fetch`, Tailwind, TailAdmin components, ApexCharts. Deployed by hand to Railway.

## Where the evidence is (read these, not the code, for interview prep)
`C:/Users/DELL/Desktop/gonzo-car/CLAUDE.md`, then in `car-rental-backend-nestjs/docs/`: `ARCHITECTURE.md`, `DECISIONS.md` (D1 to D99, the why of every choice), `WORKLOG.md`, `PHASE1_SPEC.md`, `MODULE2_SPEC.md`. `reference/CLIENT_SCOPE.md` is what was promised to the client.

## Modules built (for interview prep)
1. Applications, drivers, payments and ledger, email intake with AI matching, Quo messages, dashboard (Oct to mid-Nov).
2. Contracts and e-signature through firma.dev (late Oct).
3. **Module 3, vehicle check-in and check-out photos (2026-11-16 to 11-18):** public one-time link `/i/<token>` (random token, only its hash stored, 72 h), 21 guided shots, damage question per shot with close-ups, admin review, compare, damage charge to the ledger, ZIP and PDF export. Spec: `MODULE3_SPEC.md`, decisions D102 to D115.
4. **Driver data card and licence read (2026-11-19, D116):** all driver data as copyable text; Gemini reads 14 licence fields on a button. The contract draft also reads 4 licence fields (D86). Live on staging (user, 2026-11-21).

## Size (counted from git, not shown on the CV)
51 migrations, 97 test files, 99+ decision records (D1 to D116). Older counts: 20 entities, 19 controllers, about 26,000 backend and 21,500 frontend lines (2026-11-15). The project worklog reports 529 unit and 926 end-to-end tests (2026-11-19); not re-run.

## Rules for the CV
- The CV names the product ("Fleet Command Center") and gonzocar.com (user's call, 2026-11-15). Do not name Saad Naveed or any driver. Do not put money figures or driver counts on a CV.
- Say "staging", never "production". Do not claim vehicle management.
- Every bullet will be probed (NestJS, PostgreSQL, TypeORM): the user must be able to explain the schema, a migration, a transaction, the matching rules and the webhooks. Prep topics go to BACKLOG B-015 and B-028.
- The project's own docs show it was built with Claude Code in a plan-then-implement workflow. That is the real workflow evidence for B-008.
