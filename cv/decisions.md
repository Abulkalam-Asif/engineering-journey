# CV decisions

Last updated: 2026-11-12

**Golden rule: everything on a CV must be 100% defendable in an interview.** This file records what each CV claims, what was decided and why, so every version stays consistent and defensible.

## CV files
| File | Notes |
|---|---|
| `full-stack-2026-09.pdf` | The 2026-09-20 CV. Deleted from the working tree on 2026-11-13; still in git history (commit `ccd9d4c`). |
| `full-stack-mern.pdf` | FlowCV export of the web CV, updated after Innovexle started. Dates match `career-timeline.md`. Content still the old four Innovexle bullets. |
| `full-stack-rn.pdf` | FlowCV export of the old React Native CV from the early-2026 job search. Stale: see B-024. Do not send. |

Naming: `<variant>-<yyyy-mm>.pdf`, for example `full-stack-2026-09.pdf` or `backend-2027-05.pdf`. Never overwrite an old version; add a new dated one and a row above. The editable source of the CV is not in this repo yet (BACKLOG B-021).

## Decisions (user-confirmed 2026-11-12)
| Topic | Decision | Notes |
|---|---|---|
| SoftBuses end date | CV shows **01/2026** | A CV choice so there is no gap between jobs. The factual date the startup closed is 2025-11 (`career-timeline.md`). |
| SoftBuses title | Keep "Associate Software Engineer" | The user will defend it through their skills. |
| PostgreSQL | Stays in Skills | Backed by the recent PostgreSQL + TypeORM project (not on the CV yet, B-016) and SQL preparation (B-015). |
| Freelance entry | Stays "08/2023 - Present" | Freelancing is still active. |
| Summary | Keeps "2+ years of professional experience" | Counts job experience only, from 2024-07. Freelancing is not counted. |
| Innovexle section | Names `exactsolution.com` and `b2b.exactsolution.com` | They are live marketplaces in Europe and the US, which strengthens the CV. Keep the employment arrangement off the CV (`work/innovexle/overview.md`). |

## Decisions (user-confirmed 2026-11-13): CV structure and tooling
| Topic | Decision | Notes |
|---|---|---|
| Variants | Two: **web** (MERN, Next.js; the master) and **React Native**. Both list both stacks in Skills; they differ in header line, summary, skills order, project order and which bullets lead. | The React Native CV is a variant of about 20% difference, not a separate history. |
| One pool of facts | Every bullet lives once in `cv/content.json` (JSON, not YAML: Node reads it with no packages), with an ID. A variant file picks and orders bullets by ID. | Per-company CVs are selections from the pool, never new unvetted claims, so the golden rule holds. |
| Rendering | One HTML/CSS template plus a small script; PDF through Chrome print. Single column, real text, standard headings. | Check ATS by extracting the PDF text. Keep the template minimal: applying for jobs comes first. |
| FlowCV | Kept as a fallback until the HTML output is at least as good, then retired. | Free plan allows one CV per account. |
| Photo | Removed from all CVs. | |
| Old React Native CV | Rebuilt from the pool, not patched (B-024). | It dates from the early-2026 job search, before Innovexle. |
| PDF names | `full-stack-mern.pdf` and `full-stack-rn.pdf` to be renamed to `<variant>-<yyyy-mm>.pdf`. | The FlowCV exports stay as history. |

## Layout (user-confirmed 2026-11-14)
| Topic | Decision | Notes |
|---|---|---|
| Section order | Summary, Skills, Professional Experience, Education | Fixed by the user. The optional AI section goes just above or below Professional Experience. Order is set per variant (`sections`). |
| Icons | Small line icons beside the contact items and section titles | Inline SVG shapes with no text, so a PDF text extraction never shows them. |
| Themes | `blue` (default), `teal`, `slate`, `mono` | Set per variant (`theme`). Use `mono` for very conservative employers and print. |

## Fleet Command Center, second Innovexle project (2026-11-24)
| Topic | Decision | Notes |
|---|---|---|
| What it is | Second project under the Innovexle entry in `content.json` (id `fleet-platform`): admin web app and API for GonzoCar, a US car-rental company (NestJS, PostgreSQL, TypeORM, React). Facts in `work/fleet-platform/overview.md`. | Also the PostgreSQL + TypeORM project from B-016. |
| Where it sits | A project under Innovexle (10/2026 – Present), next to the Exact Solution marketplaces. Innovexle assigned it (user, 2026-11-24). | Both projects show as indented headings under the one Innovexle entry. |
| Name | "Fleet Command Center \| gonzocar.com", with "for GonzoCar, a US car-rental company" in its first bullet and no "(client project)" label (user's choice). | The client is named; the user decides whether the client agrees. |
| Claims kept out | "In production", "vehicle management", driver counts, money figures, Saad's and the drivers' names | It runs on staging (production is not defined yet). Vehicles are only a dropdown in contracts. Staging holds the client's real data. |
| Wording (2026-11-19) | Features and impact in plain words. No counts (tests, migrations) and no implementation details (integer cents, Chicago time, DKIM) on the CV. | User's call: numbers like these can be inflated and impress nobody; the details are kept for interview answers. 7 bullets: scope, payments, ledger, e-signature, check-in/out photos (Module 3), AI licence reading, Quo messages and dashboard. Corrected 2026-11-23: the app has one role, the admin (no "staff"), and Quo is an inbox where the admin reads and replies to messages, not "two-way texting". Payment reminders are off by default, so they are not on the CV. |
| Photo count | Not on the CV ("guided photos of the car") | User's call, 2026-11-21: 15 or 21 makes no difference; the CV states functions and results only. The real number is 21 (`MODULE3_SPEC.md`, D114) for interviews. |

## SoftBuses projects on the MERN CV (user-confirmed 2026-11-25)
| Topic | Decision | Notes |
|---|---|---|
| Projects shown | City Online Mart, By-Secret, VisiblePaths, SoftBuses (company site), in that order. With the two Innovexle projects, that is six projects on the CV. | Immersalynx and Shoperz are left out of the `mern` variant (frontend-only, thin). They stay in `content.json`, so another variant can bring them back. |
| Importance | City Online Mart, Exact Solution marketplaces and Fleet Command Center are the three core projects. | City Online Mart's bullets are rewritten next, from the codebase the user will share (BACKLOG B-007). |
| Mechanism | The variant lists project IDs and a `projectsLine` for the entry (build.mjs reads `projectsLine` from the variant first). | |

## City Online Mart bullets (2026-11-25, draft, awaiting review)
Placement (user's call): stays a project under SoftBuses. It was a SoftBuses services project; the company closed with the project unfinished and the user carried it alone, so most of the work is dated after the SoftBuses end date (the app started 2025-09, the admin repo 2025-12, work continues to 2026-11). **Interview answer to have ready:** "It was SoftBuses's project. When the company closed I continued it on my own." Source: `D:\city-online-mart` (CLAUDE.md, ARCHITECTURE.md, business-rules, git history: the app's early commits use the "SoftwareInvictus" name with the user's email; Haris Naeem made 13 app commits in 2025-09 to 2025-11; every admin commit is the user's).

| Bullet | Keywords to prepare | Notes |
|---|---|---|
| `com-main` | React Native (Expo), Next.js admin, Firebase Cloud Functions | The earlier three bullets are replaced. |
| `com-multicity` | multi-city, hub project, one Firebase project per city, service layer | The user's strongest point: scalable, any number of cities, fully separate data. |
| `com-orders` | stock batches, scheduled Cloud Functions (expire and archive), delivery slots, delivery areas | Scheduled jobs are Firebase scheduled Cloud Functions. |
| `com-offers` | discounts, free delivery, coupons, referrals | The user's rule: say what was built and what it gives; the how (for example, the coupon marked used inside the order transaction) is an interview answer, not CV text. |
| `com-refunds` | partial and full refunds, coupon recovery, extra charges, Super Admin only | |
| `com-alerts` | push notifications, WhatsApp Cloud API (Meta), admin alerts | Three kinds of notification. The closed-browser admin push was built but not run end to end (WORKLOG 2026-11-21): not on the CV, say so if asked. The docs call it the Meta Cloud API, so the CV says that. |
| `com-auth` | OTP login, Firebase Authentication, custom claims, Firestore rules | The admin on/off switch is not on the CV (user's call); it exists because the client wanted it for a small city. When on, OTP works fully. The 2026-11-11 security review lists the public `mobileGenerateCustomToken` function as a sign-in blocker: know it, do not deny it. |
| `com-quality` | audit log, integration tests, Jest, Firebase emulator | Tests cover all admin-side services (user's statement; the repo has dozens of test files). |

Left off on purpose: any "live", "production", "staging" or "launched" word (the user's call: "we just built it"), counts, and the security review findings.

## By-Secret, VisiblePaths, SoftBuses site (2026-11-26)
| Project | Decision | Notes |
|---|---|---|
| By-Secret | One main bullet ("Built the full-stack ad-campaign management platform...", keywords React, Express, GraphQL) with 4 children: advertiser campaigns and Stripe, admin approvals and RBAC, JWT authentication, deployment. "Built", not "Contributed": all 121 commits across the two public repos are the user's. | Be ready to say the client left before it was finished, and that campaigns are stored records with nothing running. The CV says "management platform" and no campaign types, invoices or Cloudinary. Stripe is one light mention: the user built it with AI help, so read `invoiceResolver.ts` and `getStripeKeys.ts` in the backend before an interview. |
| Ubuntu VM | One plain phrase, no bold, no Nginx or PM2 on the CV. | The user set it up twice (this project and another by the same client) with ChatGPT and does not know it in depth. Interview answer: Nginx as a reverse proxy and PM2 to keep the Node app running, following a guide; no claims about hardening, SSL or firewalls. The VM was supplied by the client and its provider is unknown, so it does **not** back "AWS EC2" in Skills. |
| VisiblePaths | Unchanged (2 bullets). | |
| SoftBuses site | Down to one bullet ("Built the company website with smooth animations and transitions"). | The vague "improved responsiveness and performance" bullet is removed. |
| Links and live status | No repo links, no site URLs, no "live" wording for these three. | All three are closed or offline. |

## Skills section (user-confirmed 2026-11-26)
Eight groups, about 30 items, each backed by a project or by the user's statement that they used it. Groups: Languages, Frontend, Backend, Databases, Testing & tools, Automation, Cloud & deployment, AI Tools (`content.json` > `skills`, order set per variant).

| Item | Decision | Notes |
|---|---|---|
| Added | JavaScript, SQL, REST APIs, Socket.IO, TanStack Query | Socket.IO from the Innovexle chat work; TanStack Query from City Online Mart and the Fleet frontend. |
| Playwright | One mention, worded "Playwright (web scraping and automation)" | The user used it for scraping and automation projects (freelance), not for E2E testing, so "E2E Testing (Playwright)" is gone: City Online Mart has no browser test suite. |
| n8n | Kept | The user says they understand it well; freelance workflow work. Prep: be able to explain one workflow. |
| Azure Functions, Heroku, Netlify, Vercel | Kept | Used on several freelance and SoftBuses projects (user's statement). Vercel at Innovexle is DevOps-managed. |
| Cloudinary, Postman, Redux Toolkit, GraphQL | Kept | The user used each in at least one project (Cloudinary and GraphQL: By-Secret). |
| Dropped | Selenium, Retell AI, Thunder Client, AWS EC2 | EC2: the user knows how it works and has configured an Ubuntu VM, but that VM came from a client and its provider is unknown, so EC2 is not claimed. The By-Secret bullet still says "Ubuntu VM". |
| Firebase | Firestore under Databases; Auth and Cloud Functions under Cloud & deployment | Not listed twice as the same thing. |
| Added (user's call, 2026-11-26) | NestJS (Backend), TypeORM (Databases), Firebase Rules Unit Testing (Testing & tools) | NestJS and TypeORM are the Fleet stack, so every question about them is fair: prep is B-028 and B-030. Rules unit testing is `@firebase/rules-unit-testing` in the City Online Mart admin, used with Jest and the emulator; the `com-quality` bullet says "Firebase unit testing". |

## Summary, freelance and last fixes (2026-11-26, draft, awaiting review)
| Topic | Decision | Notes |
|---|---|---|
| Summary | "Full-Stack Engineer with 2+ years ... building web and mobile apps with React, Next.js, Node.js and React Native, including live European and US marketplaces and a multi-city grocery platform." | The user approved the three hooks and asked not to highlight NestJS and PostgreSQL. Dropped "architecting". |
| Exact Solution intro | "Worked with a team of senior engineers ..." is now a plain intro line under the project heading (`intro` field), not a bullet. | The 7 achievements are first-level bullets under it. |
| Freelance | Three bullets in the `mern` variant: `fl-projects` (20+ projects), `fl-scraping`, `fl-n8n`. The generic `fl-clients` bullet stays in the pool but is not picked. | No scraped site is named: the real-estate site is offline, and naming third-party sites invites legal questions. Scrapers: real-estate listings and an Italian business registry (infocamere.it), about a year ago. |
| n8n | Worded "Set up", not "Built". | The two workflow files the user shared (UGC video with nano banana; 24/7 automated faceless videos) match public community templates (setup notes, community links and a promo code are inside them). If the user designed or heavily changed one, "Built" is fair. Be ready to walk through the nodes: trigger, LLM prompts, fal.ai images and video, ElevenLabs audio, polling waits, render, post to social media. Never share these files: they contain live API keys in plain text. |
| Exchange rates | Pricing bullet now says "daily exchange rates from the Stripe FX Quotes API" (user, 2026-11-26). | The report shows a first version with ECB rates from Frankfurter (June), then Stripe FX Quotes work. Be ready to say why it changed. |
| Left as is | Education (no year), Fleet bullets splitting across the page, "Built" repeated. | User's call. |

## ExactTek (2026-11-26)
ExactTek (exacttek.com) is a live marketplace built for the US market on the B2C codebase. It is merged into the Exact Solution project, not a separate project (user's call, no new lines): the project title lists exacttek.com, and the intro says "including ExactTek, built for the US market, where I built the seller KYC flow and moved its data into the new production database". Sources: the user's statement that the KYC flow is new work after 2026-11-11 (the daily report ends 2026-11-11, so those entries are not in it yet: add them to `work/innovexle/daily-report.md`); the report's 2026-10-15 entries for the data move (a mongosh copy script with a dry-run mode, 141 collections, matching counts and indexes, plus a mixed-content API URL fix on exacttek.com). Interview prep for KYC: the B2C KYC flow in the report (4-section form, generated PDF the seller signs, critical-field changes force a re-sign, PDF safety scan on uploads, admin approvals with dates and an audit log) shows how the flow works; be ready to say what is specific to the US version.

## WAMO Labs variant (2026-11-26, draft, not sent)
File `cv/variants/wamo-labs.json`, built from `mern`. The user did not want the AI section dropped for WAMO, only lighter, so it uses the `lighter` version (intro plus two bullets).
| Topic | Decision | Notes |
|---|---|---|
| Header line | "Software Engineer \| Node.js • React • Next.js • PostgreSQL" | The target role goes in the header line only. Job titles stay "Associate Software Engineer". |
| Skills order | Languages, Backend, Databases, Frontend, Testing & tools, Automation, Cloud & deployment, AI Tools | WAMO's likely stack is Node/Express, Next.js, React, PostgreSQL. |
| AI section | `lighter`: "Structured how I use AI coding tools so the work stays planned, reviewed and tested", context files, and plan-review-phases-testing. | Dropped from the `light` version: "custom Claude Code workflows", "significantly improved speed", worktrees and custom skills. Hasnain advised not to look over-dependent; he uses Claude Code, so the Skills line stays. |
| Everything else | Same as `mern` (summary, projects, freelance, education). | No new claims. |
| Gap | "Some AWS services" is not on the CV (EC2 was dropped from Skills). | Prepare an honest answer about what the user knows. |

## Innovexle bullets (2026-11-24, draft, awaiting review)
Rules from the user: bullets state the functionality at a high level plus its impact on the live platform; each bullet carries a few **keywords** that become the interview-prep list; verbs match the user's real part ("Built" only for from-scratch work, otherwise "Extended", "Implemented", "Integrated"). Impacts come from the daily report or are mild, sensible inferences.

| Bullet | Keywords to prepare | The user's real part |
|---|---|---|
| `innovexle-support` | real-time, Socket.IO, ticket escalation, SLAs, seller performance score, buy-box | Module existed. Moved chat to real-time by reviewing and adapting a senior dev's long-pending socket PR, adding support events, wiring the frontend. Also improved UI and UX. |
| `innovexle-promo` | promo codes, discounts, vendor vs admin scope, Black Friday sale | Built from scratch, end to end. Promo codes are admin only; vendors only discount. The engine ran the Black Friday sale (live since 2026-11-01, ends 2026-11-28, user's statement). The report backs the surrounding work: the hot-deals banner retitled Black Friday (2026-10-30), the vendor sale banner (2026-11-02), the campaign join flow (2026-11-04). |
| `innovexle-omnibus` | Omnibus rule, 30-day lowest price, price history | The user understands the rule well. |
| `innovexle-pricing` | market-specific pricing, regional prices, daily exchange rates | Prerequisite of the promo work. Simple: `basePrice` replaced by regional prices, the frontend passes a `market`. |
| `innovexle-zones` | warehouse to shipping zone to product, deactivation cascade | Zones and warehouses already existed. The user implemented the enforcement epic. |
| `innovexle-ai` | AI catalogue, backend integration (no browser calls), bulk upload from any Excel layout | The AI service was built by the AI developer. The user integrated backend and frontend. |
| `innovexle-security` | XSS, brute-force login (rate limiting, MFA, reCAPTCHA), sessions, uploads, API responses | Most fixes were the user's, other devs helped. Issue types only, no details of the sites' flaws. |

Hosting: the user removed AWS EC2 from the Innovexle tagline (2026-11-24) because DevOps manages the infrastructure. Vercel stays for now: the report shows hands-on work with it (build fixes, a stale-cache diagnosis, the rate limiter resetting on cold starts). Interview line: DevOps owns the infrastructure; the user handled the build and deploy issues of their own changes. EC2 in the Skills section is still open (B-003).

Left out on purpose: Stripe payments (already built by others, the user does not know them in depth), trade-in (thin), the 5% commission. **Check before the interview:** the user remembers the exchange rates as "Stripe FX Quotes API", but the report (2026-06-03 entry on FxRates) says the daily job fetches ECB rates from Frankfurter, and Stripe FX Quotes was only the epic's name and was researched. The CV says only "daily exchange rates" until the user confirms which source the code uses.

## AI section: opt-in per company (framework, user-confirmed 2026-11-14)
Both questions are decided per company: **whether** the CV has the section, and **what** it says. The content is not written yet (B-008); `cv/content.json` has an empty `aiSection` waiting for it, and the build refuses to draw the section while it is empty.

| Level | What the CV shows | When to use it |
|---|---|---|
| 0 | No section. Only the "AI Tools" line in Skills. | Traditional employers, finance, government, or a job post that never mentions AI. |
| 1 | The "light" version: 2 to 3 bullets about engineering practice (plan first, tests, review), not tools. | The default for most product companies. |
| 2 | The "full" version: workflow described with dated, checkable evidence. | AI-forward companies, or when the job post or engineering blog names Claude, Copilot, Cursor or agents. |

Rules for the content, whatever the level:
- Describe engineering judgement (specs, plans, tests, multi-lens review, small PRs), not "the AI wrote it". The reader should finish thinking "this person controls the tool".
- Every number needs a source in `work/innovexle/daily-report.md`. No speed or usage multipliers without a measurement.
- Be ready to code without AI in an interview (BACKLOG B-014). A section that invites "can you code without it?" needs a ready answer.
- Check whether the workflow belongs to you or to Innovexle before describing its details (B-008).

**First version written (2026-11-26): "light", used in the `mern` variant only.** Heading "Development Workflow" (renamed 2026-11-26 from "AI-Assisted Development", which can sound like dependence on AI), one intro line and three bullets, placed after Professional Experience. The user's two points: it was an experiment (their own ideas, refined over time), and they stayed in control (planned with the AI, critically reviewed each plan, built in phases, tested each phase with AI help and by hand). Evidence: City Online Mart and Fleet repos (CLAUDE.md, BACKLOG, WORKLOG, ARCHITECTURE, DECISIONS, per-module specs, worktrees). No speed or usage numbers. Not in the WAMO variant (level 0). Be ready for "can you code without AI?" (B-014) and to explain each file's job. **Added the same day:** "custom skills for repetitive tasks" (user's statement). **Kept off the CV on purpose:** the plan to mature the workflow, present it to the team and propose it in the company's monthly ideas programme. A plan is not a fact and cannot be checked; it is an interview line ("I am maturing it to present to my team and to the monthly ideas programme"). If the presentation happens, add it as a fact. **2026-11-26 (later):** intro now says "Built and refined custom Claude Code workflows that significantly improved speed, efficiency and consistency" (the user wanted it clear the workflows are custom-built). The user's own estimate is "several times" faster; the CV says "significantly" and gives no multiplier, because nothing is measured and an interviewer will ask how. Interview answer to prepare: it took time to get on track, then a concrete before/after example (a feature, its dates and what was delivered). **Safety rule:** include the section only for companies that welcome AI (job post or blog mentions Claude, Copilot, agents, or product startups); leave it out where AI use is limited or the repo is large and cautious (the variant's `ai` setting is one line).

First company-specific case: **WAMO Labs** (`job-search/wamo-labs.md`). A colleague there advises against looking dependent on AI, so the proposal is level 0, or at most the "light" version. Not decided yet.

## Pending
- Build the bullet pool, theme by theme (B-007), then the template and script (B-026).
- Rewrite the Innovexle section from `work/innovexle/work-summary.md` (B-007).
- Add the Claude Code workflow section (B-008).
- Audit the skills list against evidence (B-003, B-019).
- Add the PostgreSQL + TypeORM project (B-016).
