# Backlog

Last updated: 2026-12-05

Things still to do or decide. Each item has a stable ID (B-001, B-002, ...). Never reuse an ID. When an item is finished, move it to "Done" with its date and add a line to WORKLOG.md.

Statuses: `open`, `blocked` (waiting on the user), `in progress`, `done`.

## CV: facts to confirm (golden rule: everything must be defendable in an interview)

| ID | Item | Status |
|---|---|---|

| B-024 | `cv/full-stack-rn.pdf` is the OLD CV from the early-2026 job search (before Innovexle); the MERN CV was updated later (confirmed by the user 2026-11-13). It contradicts the true timeline and the MERN CV, so it must be rebuilt from the pool, not patched: no Innovexle entry; SoftBuses "Software Engineer" 06/2024 - Present; "Associate Software Engineer" 06/2023 - 06/2024; freelance 01/2022 - Present; summary "2 years". Also lists EmpLearnings.com with no entry, and unaudited skills (Lambda, Microsoft SQL, make.com, ElevenLabs, Railway, Nginx, PM2). Do not send it until it matches `cv/career-timeline.md`. | blocked |

## WAMO Labs referral (time-sensitive)

| ID | Item | Status |
|---|---|---|
| B-027 | CV for WAMO Labs, target 2026-11-14 or 2026-11-15. Positioned as Software Engineer (titles on the CV stay factual). Notes and answers in `job-search/wamo-labs.md`. Steps: 1) skills audit (B-003, B-019), because every listed skill gets probed; 2) Innovexle bullets for the strongest themes (B-007), which carry the "Software Engineer" case; 3) AI section: level 0; 4) create `cv/variants/wamo-labs.json`, build, review; 5) send the PDF to Hasnain. | in progress 2026-11-26: the `mern` CV was sent to Hasnain; the `wamo-labs` variant is built and waits in case he asks for the lighter version. |
| B-028 | Prepare the WAMO Labs interview fundamentals: OOP pillars, overloading and overriding, basic DSA, SQL vs NoSQL and small queries, a simple coding or logic problem. About an hour per topic, as Hasnain said. Overlaps B-014 and B-015. `interview/` created 2026-11-27; the WAMO topics are F-01 to F-21 in `interview/plan.md`. 2026-12-05: the onsite coding assessment was taken (B-041); the coding sprint is written up in `interview/plan.md`. OOP quick-check answers and SQL are still to do. | in progress |
| B-040 | Interview preparation programme: five parallel tracks (Fundamentals, Stack, Projects, Architecture, Communication) with a weekly rhythm and a level per topic, in `interview/plan.md`. Skeleton built 2026-11-27. Next: start the "Start here" list (OOP in C++ first). Includes B-013, B-014, B-015 as topics. 2026-12-05: a coding sprint (7 hard problems, `interview/fundamentals/coding-rulebook.md` and `drills/`) came first because of the WAMO assessment; the normal rhythm resumes in a new chat. | in progress |
| B-041 | WAMO Labs coding assessment (onsite, 2026-12-05) is taken. Do: 1) the user tells Claude the real problems and how it went, then add them to `interview/log.md` and set the fix topics; 2) 2026-12-06: record the result (offers go out that day) in `job-search/applications.md`; 3) if there is another round, prepare it from `job-search/wamo-labs.md`. Optional leftovers from the sprint: solve Q7 (alien dictionary) and Q2 (Word Search II), `drills/04_valid_parentheses.js`, then rewrite the Q7 rules in the user's words. | open |

## CV: new content

| ID | Item | Status |
|---|---|---|
| B-007 | Rewrite the Innovexle section to include every major feature built since 2026-02. Start with the current four bullets (Customer Support, security fixes, Promo Codes & Discounts, market-specific pricing), then add the rest. You list the features; we turn each into a defendable bullet. Waiting for your daily task report covering the whole time at Innovexle (about 9.5 months). Also name exactsolution.com and b2b.exactsolution.com on the CV. Report received 2026-11-12 and digested in `work/innovexle/work-summary.md`. Next: you pick which themes to feature; we draft bullets together. 2026-11-24: 7 bullets written into `cv/content.json` from the user's feedback (support and chat merged, promo, Omnibus, pricing, zones, AI catalogue, security; Stripe dropped); keywords table in `cv/decisions.md`; awaiting review. Open: confirm the exchange-rate source (ECB per the report vs Stripe FX) and the AWS EC2 tagline (B-003). Ownership: Customer Support was **improved and extended, not built from scratch** (B2C from March, B2B April to May, a gap, then new B2C features in November), so use "Improved/Added", not "Built". Still to confirm for the other bullets: built or contributed, and how much of the Stripe payout and refund code. | in progress |
| B-008 | Add a dedicated CV section on the Claude Code custom workflow: how it works, how it raised speed and efficiency, how it reduced usage. Waiting for you to explain the workflow. Section is opt-in per company at three levels; framework in `cv/decisions.md`. The build slot (`aiSection` in `cv/content.json`) is ready and empty. Before writing it, confirm whether the workflow is yours or Innovexle's to describe. 2026-11-26: the "light" version is written from the user's description and used in the `mern` variant (not WAMO). Still to do: the full write-up in B-009 so the bullets match the real workflow. | in progress |
| B-016 | Fleet Command Center (NestJS, PostgreSQL, TypeORM) is now the second project under Innovexle on the CV (`work/fleet-platform/overview.md`). Reworded 2026-11-19 (7 bullets incl. check-in/out photos and AI licence reading). Open: you review the bullets; prep to explain schema, migrations, transactions. | in progress |
| B-030 | Skills follow-ups: NestJS and TypeORM are now in Skills (2026-11-26), so prep to explain them is needed (B-028); decide AWS EC2 (dropped for now: the Ubuntu VM was supplied by a client and its provider is unknown); prep to explain n8n, Azure Functions, Redux Toolkit slices and Playwright scraping. | open |
| B-031 | U Devs (Full Stack Engineer, remote, USD): email sent 2026-11-26, CV archived (`job-search/applications.md`). Follow up on 2026-12-03 if no reply. Gaps in the post: Python, RAG, agentic AI (prepare only if called; claims table and prep list in the same note). | open |
| B-032 | Cogent Labs (Full Stack Engineer, on-site Lahore, needs Python/Django): applied 2026-11-26 through the job page with the same CV (28 months, expected 170,000; details in `job-search/cogent-labs.md`). Follow up on 2026-12-03 if no reply. | open |
| B-033 | Broadstone Technologies (Software Engineer Full Stack, on-site Lahore): applied 2026-11-26 through a Google Form with the same CV; details in `job-search/broadstone.md`. Follow up on 2026-12-03 if no reply. | open |
| B-034 | Softonoma (Full Stack Developer, on-site Johar Town, English mandatory): submitted 2026-11-26 through the Google Form with the same CV (expected 180,000; details in `job-search/softonoma.md`). Follow up on 2026-12-03 if no reply. Prepare English: a two-minute spoken introduction and project explanation. | open |
| B-035 | Buggcy (Mid-Level MERN Stack Developer, hybrid / on-site Park View City, Lahore, English mandatory): submitted 2026-11-26 with the same CV, reference APP-9333514A (details in `job-search/buggcy.md`). Follow up on 2026-12-03 if no reply. Prepare MongoDB indexing and query optimisation, JWT / OAuth, Agile answers, and a 45-minute architecture walkthrough. | open |
| B-036 | CacheLogic (Software Engineer, onsite Lahore, 1-3 years): submitted 2026-11-26 through the Cheesyhire form with the same CV (expected 170,000; details in `job-search/cachelogic.md`). Follow up on 2026-12-03 if no reply. Prepare OOP and basic data structures. | open |
| B-037 | Mammoth-AI (Full Stack Engineer, on-site Lahore, asks 3-5 years): applied 2026-11-27 through Taraki with the same CV (expected 170,000, notice 14 days; details in `job-search/mammoth-ai.md`). Follow up on 2026-12-04 if no reply. Gaps: AWS, Docker, CI/CD, Redis, Azure AD, SP-API (prepare only if called; not claimed). | open |
| B-038 | HR Navigator, Belgian HR-tech startup (Junior to Mid-Level Full Stack, Web & Mobile, on-site Model Town Lahore, 170K-220K): applied 2026-11-27 through the careers page with the same CV (expected 190,000, notice entered as 10 days; details in `job-search/navigator-hr.md`). Follow up on 2026-12-04 if no reply. Best fit so far; prepare NestJS, React Native timeline (they ask 1+ year), OAuth and Redis basics. | open |
| B-039 | Devfied (MERN Stack Developer, on-site Lahore, 2+ years): email sent to `hr@devfied.com` on 2026-11-27 with the same CV (details in `job-search/devfied.md`). Follow up on 2026-12-04 if no reply. Not claimed: Agile, AWS, Docker. Prepare JWT and auth explanations, TypeScript basics, two REST integrations, and what Agile looked like at Innovexle. | open |
| B-017 | Clean `work/innovexle/daily-report.md` only if wanted: 8 stray "Muhammad Ali / Admin" lines, 3 duplicate lines, truncated lines, and a pasted chat message. The digest does not depend on it. | open |
| B-020 | Prepare interview answers about the work setup (who the manager and team were, who can act as a reference), because the CV will name the live sites. | open |
| B-021 | Find or create the editable source of the CV (which tool made the PDF?) and keep it in `cv/`. | blocked |
| B-022 | The first push already happened (private repo), so the obfuscated production admin path (about line 1377 of `daily-report.md`) and the production database names (about line 301) are on GitHub in the history. Decide: accept that for a private repo, or redact them and rewrite history (needs a force push, the user's call). The repo must never be made public before this is done. | open |
| B-023 | Decide whether any GitHub contribution number goes on the CV (personal 931, company account 1,068, see `cv/evidence.md`). Confirm you can vouch for the company account's activity as your own work. | open |

## Project setup

| ID | Item | Status |
|---|---|---|
| B-009 | Document the Claude Code workflow in `workflow/claude-code-workflow.md` once you have explained it. | blocked |
| B-010 | Set the new job-search timeline. The Sep-Oct plan has lapsed (details in `job-search/timeline-and-compensation.md`). | blocked |
| B-011 | Repo name `engineering-journey`; local folder renamed on 2026-11-12. Pushed to the private GitHub repo `Abulkalam-Asif/engineering-journey` (first push by 2026-11-26; Claude pushed 6 more commits on 2026-11-26 at the user's request). Visibility: private (confirmed with `gh` on 2026-11-26). Remaining: B-022, and keep it private. | done |
| B-012 | Record the exact project dates. The file metadata only shows 2026-09-20. The user will finalise dates (2026-11-13). Open conflicts between the old RN CV and `cv/career-timeline.md`: SoftBuses start 06/2024 vs 2024-07; "Associate" 06/2023 - 06/2024 vs not in timeline; freelance start 01/2022 vs 2023-08; title "Software Engineer" vs "Associate Software Engineer". Also the dates of each SoftBuses project. | blocked |
| B-026 | CV pipeline. First version built 2026-11-13: `cv/content.json`, `cv/variants/mern.json`, `cv/template.css`, `cv/build.mjs`. It reproduces the current MERN CV exactly (same words, 2 pages). Remaining: you review the layout against FlowCV; add `react-native` variant once its dates are final (B-012, B-024); rename the old PDFs; retire FlowCV when satisfied. | in progress |
| B-025 | JoinBarber (React Native CLI) was a small job: 3-4 days, the client left before the end (user, 2026-11-13). Keep it off the CV or give it one short, honest line; never a lead project. The "15+ screens" claim needs checking against what was really finished. City Online Mart stays the main React Native evidence. | open |

## Skills refresh (from the original plan; progress unknown)

| ID | Item | Status |
|---|---|---|
| B-013 | Web fundamentals and system architecture revision. | open |
| B-014 | Manual coding practice, no AI generation. | open |
| B-015 | SQL / PostgreSQL revision for interviews. Now a priority: PostgreSQL is going on the CV, so it must be defendable. | open |

## Done

| ID | Item | Done on |
|---|---|---|
| - | Renamed AGENTS.md to CLAUDE.md; created BACKLOG, WORKLOG and WORKFLOW | 2026-11-12 |
| - | Merged the private details into CLAUDE.md after the repo was confirmed private | 2026-11-12 |
| B-018 | `tasks.json` (client's vulnerability export) deleted by the user; not needed now that the daily report is digested | 2026-11-12 |
| - | Restructured the repo into `cv/`, `work/innovexle/`, `workflow/` and `job-search/`; CLAUDE.md reduced to a map | 2026-11-12 |
| B-001 | SoftBuses end date: keep 01/2026 on the CV (startup actually closed 2025-11; user will explain if asked) | 2026-11-12 |
| B-002 | SoftBuses title: keep "Associate Software Engineer" (user will defend it through their skills) | 2026-11-12 |
| B-005 | Freelance entry stays "08/2023 - Present" (still active) | 2026-11-12 |
| B-004 | Summary keeps "2+ years", counted from jobs only (from 2024-07). Freelancing is not counted | 2026-11-12 |
| B-006 | Products worked on: B2C site and B2B site; ExactSyn is the staging environment of the B2B site. Exactflow and i-focus.pl are not the user's work | 2026-11-12 |
| - | PostgreSQL stays on the CV (recent PostgreSQL + TypeORM project; details in B-016, SQL prep in B-015) | 2026-11-12 |
