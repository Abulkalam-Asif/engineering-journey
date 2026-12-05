# Worklog

A dated record of what was done, newest first. Append a new entry at the top at the end of each working session. Use absolute dates (YYYY-MM-DD), never "today" or "last week".

Entry format: what was done, files changed, decisions made (and why), next step.

---

## 2026-12-05: WAMO Labs coding assessment taken
- Coding sprint for the onsite assessment (12:00): practised the colleague's 7 hard problems. Solved: Q1 running median, Q3 serialize tree, Q4 max path sum, Q5 minimum window, Q6 merge k lists (practice files `interview/fundamentals/drills/05` to `09`, each with small and large tests). Skipped: Q2; Q7 only has draft rules.
- Wrote `interview/fundamentals/coding-rulebook.md` (rules per problem, the thing to recite) and `js-toolkit.md` (min-heap and templates). `interview/plan.md` has the sprint outcome and the real test format; Q3 rules updated with the empty-array gotcha.
- The user took the test and reported it done. The questions and the result are not recorded yet (B-041, `interview/log.md` row left as pending). Offers go out 2026-12-06.
- Tracker and `job-search/wamo-labs.md` updated. `drills/test.js` is the user's scratch file and is not committed.
- Next: the user records the real questions; then the normal interview rhythm (new chat).

## 2026-11-26: Softonoma submitted
- **2026-11-27 (interview prep):** agreed the structure with the user: five parallel tracks (Fundamentals, Stack, Projects, Architecture, Communication), topics of about one hour, levels 0 to 3 (only "can explain" counts). Set-up: 1-2 h weekdays, 3-4 h weekends; DSA in JS/TS; OOP in C++ first. Created `interview/CLAUDE.md`, `plan.md` (rhythm, "Start here" list, 79 topics from the CV) and `log.md`; repo map and backlog (B-040, B-028) updated. No topic written yet. Next: F-01 OOP pillars in C++. Committed 2026-11-27 (`fae0393`).
- **2026-11-27 (Devfied):** new post (MERN Stack Developer, on-site Lahore, 2+ years; apply by email to `hr@devfied.com`). The short link only opens the LinkedIn post. Added `job-search/devfied.md` (post, fit table, email draft, claims), a tracker row and backlog B-039. Same `mern` CV, no new claims; Agile, AWS and Docker are not claimed. The email was cut to two short paragraphs at the user's suggestion, then the user sent it on 2026-11-27 (draft checked from a screenshot); follow-up 2026-12-04. Not committed.
- **2026-11-27 (HR Navigator):** the user applied to the Belgian HR-tech startup role (Junior to Mid-Level Full Stack, Web & Mobile, Model Town Lahore, 170K-220K) through the careers page with the same CV (expected 190,000, notice 10 days). Read the post. Added `job-search/navigator-hr.md`, a tracker row and backlog B-038; follow-up 2026-12-04. Flag: the post asks for 1+ year of React Native, which the user must answer honestly. Mammoth-AI notes were committed first. Not committed.
- **2026-11-27 (Mammoth-AI):** the user applied through Taraki with the same CV and sent form step 1 for review (salary 130,000 / 170,000, notice 14 days). Read the post (3-5 years, AWS, Docker, CI/CD, Redis gaps). Added `job-search/mammoth-ai.md`, a tracker row and backlog B-037; follow-up 2026-12-04. The user says a second job was applied to; its details are still to come. Not committed.
- **CacheLogic (submitted):** the user submitted the Cheesyhire form on 2026-11-26 with the same `mern` CV (current 130,000, expected 170,000; autofill and "remember me" not used). Added `job-search/cachelogic.md`, a tracker row and backlog B-036; follow-up 2026-12-03. Not committed.
- **Buggcy (submitted):** the user submitted the careers-page form on 2026-11-26 with the same `mern` CV (reference APP-9333514A; skills field and cover note corrected first; salary range 170,000-190,000). Added `job-search/buggcy.md` (post, fit table, form entries, claims), a tracker row and backlog B-035; follow-up 2026-12-03. Not committed.
- The user submitted the Softonoma form with the same `mern` CV (`dd64d3a`). Expected salary 180,000 (Cogent got 170,000), notice 15 days, current 130,000. Pages recorded in `job-search/softonoma.md`; the tracker has a new "Salary told" column and rule 6. Follow-up 2026-12-03 (B-034). Decision: the CV's Development Workflow section stays as it is; depth goes in the form answer and the interview. Next: English practice, then the next applications.

## 2026-11-25: SoftBuses projects narrowed
- `mern` variant now shows City Online Mart, By-Secret, VisiblePaths and SoftBuses under the SoftBuses entry (Immersalynx and Shoperz dropped from this variant only). `cv/build.mjs` lets a variant set `projectsLine`. Still 2 pages, with room on page 2. Next: the user shares the City Online Mart codebase and we rewrite its bullets. Nothing committed.
- **2026-11-25 (later):** City Online Mart stays under SoftBuses (user: it was the services company's project, which closed, and the user carried it alone). Its 3 old bullets are replaced by a main bullet with 7 children (multi-city, catalogue and orders, offers, refunds, alerts, OTP login and roles, audit log and Jest tests), no "live" wording. `cv/decisions.md` has the keywords table and the interview answer. Still 2 pages. Nothing committed.
- **2026-11-25 (feedback applied):** COM bullets trimmed to what and why, not how: no expiry-date wording, no coupon-transaction detail, no "closed browser" phrase, no OTP on/off switch. Notifications bullet names the three kinds and the Meta WhatsApp Cloud API; the tests bullet says Jest integration tests for all admin services. Stack line now includes Jest. Still 2 pages.
- **2026-11-26:** By-Secret rewritten (main bullet plus 4, "Built", Stripe one light mention, Ubuntu VM one plain phrase), SoftBuses site cut to one bullet, VisiblePaths unchanged. Still 2 pages, room on page 2. EC2: the VM's provider is unknown, so it does not back "AWS EC2" in Skills; the user says they only know EC2 in general. Skills audit is next. Nothing committed.
- **2026-11-26 (later):** added NestJS, TypeORM and Firebase Rules Unit Testing to Skills; the City Online Mart tests bullet now names Firebase unit testing. Prep for NestJS and TypeORM is open (B-028, B-030).
- **2026-11-26 (skills):** Skills section regrouped into 8 groups (about 30 items) in `content.json` and the `mern` variant. Added JavaScript, SQL, REST APIs, Socket.IO, TanStack Query; Playwright reworded as scraping and automation; dropped Selenium, Retell AI, Thunder Client, AWS EC2. B-003 and B-019 are done; follow-ups in B-030. Still 2 pages. Nothing committed.
- **2026-11-26 (Softonoma):** new post (Full Stack Developer, on-site Johar Town, English mandatory, AI tools expected). Reviewed the 3 form pages with the user, drafted the "how you use AI in your workflow" answer, added `job-search/softonoma.md`, a tracker row and backlog B-034. Not submitted, not committed.
- **2026-11-26 (Broadstone):** new post (Software Engineer Full Stack, on-site Lahore, no stack stated). The user applied through a Google Form with the same CV (experience option 1-2 years, CGPA 3.27). Added `job-search/broadstone.md`, a tracker row and backlog B-033. Not committed.
- **2026-11-26 (Cogent Labs applied):** the user applied with the same CV, entering 28 months of experience (job experience only, matches the CV) and 170,000 expected (the form first showed 40 and 160,000). Figures logged in `job-search/cogent-labs.md`; follow-up 2026-12-03. Not committed.
- **2026-11-26 (Cogent Labs):** new post (Full Stack Engineer, on-site Lahore, Python/Django required). Added `job-search/cogent-labs.md` (post, fit table, honest note about no Django, tracking) and a tracker row; backlog B-032. Same CV, no new claims. Not sent, not committed.
- **2026-11-26 (sent to Hasnain):** the user sent Hasnain the same `mern` CV (`dd64d3a`); the `wamo-labs` variant is the fallback if he wants a lighter version. Muzaffar also has the `mern` CV. Tracker and notes updated; committed in tiers. Next: more applications after the user signs off around 18:00.
- **2026-11-26 (WAMO variant):** the user wants a lighter AI section for WAMO, not none. Added the `lighter` version to `cv/content.json` and built `cv/variants/wamo-labs.json` (header "Software Engineer | Node.js • React • Next.js • PostgreSQL", backend and databases first in Skills). 2 pages. Waiting for the user's review; nothing sent to Hasnain, nothing committed.
- **2026-11-26 (applications tracker):** the user sent the U Devs email. Their PDF is byte-identical to the build from commit `dd64d3a`; archived as `job-search/submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf`. New `job-search/applications.md` (table and rules: one copy per company, never edited, a new variant for each different job) and repo map and tier rows in `CLAUDE.md`. Follow-up 2026-12-03. Not committed.
- **2026-11-26 (U Devs):** new job post pasted by the user (Full Stack Engineer, remote, USD). Added `job-search/udevs.md` with the post summary, fit table, email draft and a tracking table; backlog B-031. Same CV, no new claims. Not sent, not committed.
- **2026-11-26 (ExactTek):** exacttek.com merged into the Exact Solution project (title and intro: US-market marketplace, seller KYC flow built, data moved into the new production database). Still 2 pages. Open: add the post-2026-11-11 KYC days to `daily-report.md`. Not committed.
- **2026-11-26 (AI section, wording):** intro says "custom Claude Code workflows" and "significantly improved speed, efficiency and consistency" (no multiplier); the context bullet now reads "so any session picks up where the last stopped, and wrote custom skills so repeated tasks need no long prompts". Still 2 pages. Not committed.
- **2026-11-26 (AI section, later):** added "custom skills for repetitive tasks" to the context bullet (still 2 pages). The plan to present the workflow to the team and the monthly ideas programme stays off the CV (it is a plan): interview line only. Safety rule for when to include the section is in `cv/decisions.md`.
- **2026-11-26 (AI section):** added the "light" AI-Assisted Development section (experimental, own ideas; context files, worktrees; planned, reviewed, phased, tested) to the `mern` variant after Experience. To keep 2 pages: removed the redundant "Projects:" line, tightened line height (1.3) and top margin (11mm) in `cv/template.css`, shortened a few bullets (Fleet licence, COM tests, By-Secret main, AI bullets). The profile name now reads "MUHAMMAD ABULKALAM ASIF" (your edit). Not committed.
- **2026-11-26 (final fixes):** new summary, Exact Solution intro line (build.mjs and template.css support a project `intro`), Stripe FX Quotes named in the pricing bullet, freelance now has Playwright scraping and n8n bullets (no site names; n8n worded "Set up" because the two shared workflow files look like public templates). Both files hold live API keys in plain text: the user should rotate them. Still 2 pages. Nothing committed.
- City Online Mart read (`D:\city-online-mart`: CLAUDE.md, ARCHITECTURE.md, WORKLOG.md, business-rules, git logs). Findings: app commits from 2025-09-15 are the user's (the "SoftwareInvictus" identity uses the user's email; 13 commits by Haris Naeem, 2025-09 to 2025-11); admin repo starts 2025-12-10, all the user's; heavy work continues through 2026-11 (99 admin commits in 2026-10). So most of the project is dated after SoftBuses, and the CV puts it under SoftBuses (to 01/2026). Waiting for the user: what the arrangement is and where it should sit. Nothing is released to customers (MVP, one city), so never say "live". The old bullet "OTP-based authentication" is not safe (OTP is switchable and the 2026-11-11 security review found a sign-in blocker); reword to "phone-number login with an admin-controlled OTP switch". Draft bullets were sent in chat, not yet in `content.json`.

## 2026-11-24: Innovexle bullets written
- Replaced the 4 old child bullets with 7 in `cv/content.json` (support, promo, Omnibus, pricing, zones, AI catalogue, security) from the user's feedback: functionality, impact, keywords. `cv/decisions.md` has the keyword and real-part table. MERN CV still 2 pages (after merging chat into support). Nothing committed.
- Innovexle now holds two projects as indented headings: "Exact Solution Marketplaces | exactsolution.com, b2b.exactsolution.com" and "Fleet Command Center | gonzocar.com" (the standalone Fleet entry is gone, also from the `mern` variant). Each project has one main bullet with sub-bullets.
- Promo bullet now ends with the Black Friday sale run on the engine (2026-11-01 to 2026-11-28, per the user). The user removed EC2 from the Innovexle tagline (DevOps manages hosting); Vercel kept, see `cv/decisions.md`.
- `cv/template.css`: a bullet with children may now split across pages, and project headings are indented under the company. Still 2 pages.
- Flagged: exchange-rate source (ECB per the report, Stripe FX per the user's memory); Stripe payments left out.

## 2026-11-23: Fleet wording fixed, Innovexle bullets drafted
- Fleet bullets corrected: one role (the admin, no "staff"); Quo is an inbox the admin reads and replies in, not "two-way texting"; payment reminders left off the CV (off by default). `cv/content.json`, `cv/decisions.md`, `work/fleet-platform/overview.md`.
- Innovexle (B-007): proposed 8 bullet drafts from `work-summary.md`. User's first feedback: Customer Support was improved and extended, not built from scratch; merging the seller score into it is fine. Rest of the feedback is due on 2026-11-24. Nothing from this is written into `cv/content.json` yet. Nothing committed.

## 2026-11-19: Fleet entry reworded, two modules added

- Read the last commits and PRs of both gonzo-car repos (Module 3 check-in/out, D102 to D115; driver data card and licence read, D116).
- Applied your wording points: plain features and impact, dropped integer cents, Chicago time, DKIM and the test and migration counts. Added bullets for check-in/out photos (21 shots) and AI licence reading. Still 2 pages.
- 2026-11-21: removed the photo count from the check-in/out bullet (functions and results only). You confirmed you were paid (not stated on the CV) and the licence read is live on staging. Prep notes come after the CV is final.
- `work/fleet-platform/overview.md` now lists the modules and sizes. Nothing committed.
- Next: your review of the 7 bullets, then the skills audit.

---

## 2026-11-15: Fleet platform project added to the CV

- Read the gonzo-car workspace (CLAUDE.md, architecture, worklog, client scope) and counted the repos. Added the `fleet-platform` project (6 bullets) to `cv/content.json` (now a project under Innovexle). Built: still 2 pages.
- Recorded in `cv/decisions.md`.
- Left out on purpose: "in production" (it is on staging), vehicle management, client and driver names, money figures.
- Renamed the entry "Fleet Command Center | gonzocar.com" at your request, then dropped the "(client project)" label.
- Added `work/fleet-platform/overview.md`. Not committed.
- Next: your review of the bullets, then the skills audit (NestJS and TypeORM are not in Skills yet).

---

## 2026-11-13: Two CV variants reviewed

**Done**
- You created `cv/full-stack-mern.pdf` and `cv/full-stack-rn.pdf` in two FlowCV accounts (free plan allows one CV each); photos removed from both. I read both.
- MERN CV is the old CV unchanged (Innovexle still 4 bullets), dates match `cv/career-timeline.md` and the decisions.
- RN CV is stale and contradicts the timeline (see B-024). You confirmed it is the old CV from the early-2026 job search; the MERN CV is the later one. Dates will be finalised later (B-012).
- JoinBarber was a 3-4 day job and the client left, so it is a small project (B-025).

**Decisions (proposed, awaiting your yes)**
- Two variants (web master, React Native) built from one pool of vetted bullets, not one blended CV.
- Move from FlowCV to a content file plus HTML template, so per-company CVs are selections from the pool.
- Rename the PDFs to `<variant>-<yyyy-mm>.pdf` once confirmed.

---

## 2026-11-14 (evening): Answers recorded, review tiers, tiered commits

- Recorded your WAMO Labs answers in `job-search/wamo-labs.md`: apply as Software Engineer (most open roles are Associate, about 100K), stack Node/Next.js/PostgreSQL/AWS, AI allowed, 3 to 4 rounds, CV due today or tomorrow. B-027 is in progress.
- Decided: job titles on the CV stay factual; "Software Engineer" is only the target in the header. First WAMO CV has no AI section.
- Added "Review tiers" to CLAUDE.md: four tiers, one commit per tier with a prefix (`review:`, `notes:`, `tooling:`, `context:`). Committed the pending work as four commits.
- Next: skills audit (B-003, B-019), then Innovexle bullets (B-007), then the `wamo-labs` variant.

---

## 2026-11-14 (later): WAMO Labs referral noted

**Done**
- You shared your chat with Hasnain Shehzad (Urdu voice notes, already transcribed in the paste). He will refer you to WAMO Labs and wants your CV in a couple of days.
- Wrote `job-search/wamo-labs.md`: the referral, his advice about AI and Claude workflows, the interview structure (OOP, DSA, SQL vs NoSQL, a simple coding problem), the CV implications and the open questions for him.
- Recorded your own description of your workflow in `workflow/claude-code-workflow.md` (first real input for B-008/B-009).
- Added B-027 (WAMO Labs CV) and B-028 (interview fundamentals); noted the nickname "Moon" in CLAUDE.md.

**Decisions (proposed, not confirmed)**
- WAMO Labs CV: AI section at level 0, or at most "light"; lead with fundamentals and ownership; audit every listed skill first, because they will be probed.

**Next**
- You answer Hasnain's open questions, then we do the minimum skills audit and build the `wamo-labs` variant.

---

## 2026-11-14: CV layout polish and AI-section slot

**Done**
- Added line icons (contact items and section titles; inline SVG, no text), a label column for Skills, company-first job headers (company and dates on one line, role and place below), muted stack text on project titles, and four themes (`blue`, `teal`, `slate`, `mono`).
- Variants can now set `sections` (order), `theme` and `ai`. Built an opt-in AI section: `aiSection.versions` in `cv/content.json` is empty on purpose, and the build refuses to draw the section while it is empty (tested).
- Verified: still 2 pages and the same words as the FlowCV PDF.
- Wrote the three-level AI-section framework and content rules in `cv/decisions.md`.

**Decisions**
- Section order stays Summary, Skills, Experience, Education; the AI section sits next to Experience when used.

**Next**
- You choose theme and review the layout. The AI section waits for your explanation of the workflow (B-008).

---

## 2026-11-13 (build): First generated CV

**Done**
- You asked to build the CV from the current content first and discuss bullets later.
- Created `cv/content.json` (the current MERN CV copied exactly, with IDs), `cv/variants/mern.json`, `cv/template.css` and `cv/build.mjs`. Run `node cv/build.mjs mern` to get `cv/build/mern.html` and `cv/build/mern.pdf` (printed by Chrome, no npm packages).
- Verified: 2 A4 pages; the extracted words match the FlowCV PDF (only line-wrap hyphens differ); single column, real text, no icons or images.
- Added `.gitignore` for `cv/build/`; updated the CLAUDE.md map and fixed its stale git line.

**Decisions**
- JSON instead of YAML for the content file, so the script needs no packages.
- Contact icons and the two-column skills block from FlowCV were dropped for ATS safety; skills are one line per group.
- The content still has the open issues (AWS EC2 and other unaudited skills, old four Innovexle bullets). They were copied as is, not fixed.

**Next**
- You review `cv/build/mern.pdf`. Then the React Native variant (needs final dates), and bullets later as agreed.

---

## 2026-11-13 (later): CV structure approved

**Done**
- You approved: two variants, one bullet pool, HTML template, FlowCV as fallback. Recorded in `cv/decisions.md` (new section) with the CV file table updated. Added B-026 (build the pipeline).
- Drafted candidate bullets for the promo codes theme, each with the question you must be able to answer in an interview.

**Next**
- You mark each promo bullet keep, soften or drop. Then the pool file is created with the keepers.

---

## 2026-11-12 (commit): First commit

**Done**
- Ran `git init` (branch `main`) and made the first commit with all 12 files. Local only, nothing pushed.
- Discussed CV tooling: the CV is built in FlowCV. Recommended a Markdown master in `cv/` for now, with a CV-as-code tool as a later experiment (B-021).

**Decisions**
- The commit uses your existing git identity.
- Because the first commit contains the production admin path and database names (B-022), redact them and amend the commit before the first push.

---

## 2026-11-12 (after rename): CV themes proposed

**Done**
- Confirmed the folder is now `engineering-journey` (not a git repo yet). Updated CLAUDE.md and B-011.
- Proposed which themes from `work/innovexle/work-summary.md` should lead on the CV and in what order. Waiting for your approval before drafting bullets.

**Next**
- Approve or adjust the picks, answer the defendability questions, then draft the Innovexle bullets (B-007).

---

## 2026-11-12 (last): Repo name chosen

**Done**
- Chose the name `engineering-journey`. Updated the CLAUDE.md heading and B-011.

**Decisions**
- The local folder is not renamed from inside a chat, because the chat is attached to the folder. The user renames it from outside and starts a new chat from it.

**Next**
- Redact B-022 items, `git init`, create the private repo, push.
- Continue B-007: choose CV themes.

---

## 2026-11-12 (late night): GitHub numbers recorded

**Done**
- Recorded your two contribution graphs (personal 931, company account 1,068) in the new `cv/evidence.md`, with caveats. Added it to the CLAUDE.md repo map and added B-023.

**Decisions**
- No CV change yet. Whether a contribution count belongs on the CV is open (B-023).

---

## 2026-11-12 (night): Repo restructured

**Done**
- You deleted `tasks.json`. Old worklog entries below still mention it and the old file names; they are history and are left as written.
- Created `cv/`, `work/innovexle/`, `workflow/` and `job-search/` and moved files:
  - `M_ABULKALAM_ASIF.pdf` to `cv/full-stack-2026-09.pdf`
  - `report.md` to `work/innovexle/daily-report.md`
  - `INNOVEXLE_WORK.md` to `work/innovexle/work-summary.md`
  - `WORKFLOW.md` to `workflow/claude-code-workflow.md`
- Split the old CLAUDE.md: CV decisions to `cv/decisions.md`, true history to `cv/career-timeline.md`, role and arrangement to `work/innovexle/overview.md`, salary and timing to `job-search/timeline-and-compensation.md`. CLAUDE.md is now a short map with conventions.
- Updated BACKLOG: B-018 done, new B-021 and B-022, B-011 now includes picking the repo name.

**Decisions**
- Layout left to my call by the user: one folder per employer, CVs as dated files, root keeps only CLAUDE.md, BACKLOG.md and WORKLOG.md.
- `interview/` and `learning/` are created when they get their first content.
- Repo name still open (BACKLOG B-011).

**Next**
- Choose the repo name, then rename the folder last.
- Continue with B-007: choose themes for the CV and draft bullets.

---

## 2026-11-12 (evening): Daily report digested

**Done**
- Read all of `report.md` (209 entries, 2026-02-02 to 2026-11-11) and computed statistics.
- Wrote `INNOVEXLE_WORK.md`: nine themes with dates, numbers and the stack the report actually evidences, plus dated evidence for the Claude Code workflow section.
- Added `report.md` and the digest to the CLAUDE.md file table; updated first-day date (2026-02-02); B-007 is now in progress; added B-017 to B-020.

**Decisions**
- `report.md` stays untouched as the source of truth. The digest is what future chats read.
- `tasks.json` is probably no longer needed (B-018); not deleted, waiting for your call.

**Next**
- You choose which themes to feature on the CV; we draft bullets and you check each one is defendable.

---

## 2026-11-12 (later): CV facts confirmed

**Done**
- Recorded your answers on B-001, B-002, B-003 (PostgreSQL part), B-005 and B-006 in CLAUDE.md ("CV decisions") and moved them to Done in BACKLOG.md.

**Decisions**
- SoftBuses end date stays 01/2026 and the title stays "Associate Software Engineer", even though the startup closed in 2025-11. You will defend both in interviews.
- PostgreSQL stays on the CV because of a recent PostgreSQL + TypeORM project. That project is not on the CV yet.
- Freelancing is still active, so "Present" stays.
- ExactSyn is the staging environment of the B2B site, so your products are the B2C and B2B marketplaces.
- B-004: the summary keeps "2+ years", counted from jobs only. Freelancing is not counted.
- You edited CLAUDE.md yourself: startup closing date now 2026-01, Innovexle tenure "about 9.5 months", a note that notice can be negotiated down to 15 days, and the CV will name exactsolution.com and b2b.exactsolution.com. I treat that file as the current state.
- B-007 is waiting on your daily task report for the whole time at Innovexle.
- Tables stay factual: the startup closing date in the timeline is back to 2025-11. The CV still shows 01/2026, recorded as a CV choice in "CV decisions".

**Next**
- B-016: tell me about the PostgreSQL + TypeORM project so it can be added to the CV.
- B-003 (rest of the skills list) is still open.
- B-008 and B-009: you explain the Claude Code workflow.

---

## 2026-11-12: Context files set up

**Done**
- Read the original AGENTS.md and the CV (M_ABULKALAM_ASIF.pdf). Checked the public pages of exactsolution.com and b2b.exactsolution.com.
- Corrected the career timeline using the facts you gave: freelancing from 2023-08, startup from 2024-07 to 2025-11, graduation 2025-05, Innovexle from 2026-02.
- Renamed AGENTS.md to CLAUDE.md and rewrote it.
- Created BACKLOG.md, WORKLOG.md and WORKFLOW.md (skeleton only).
- First put salary, timing and the employer arrangement in a git-ignored PRIVATE.md. You then said the repo will be private, so I merged them into CLAUDE.md and deleted PRIVATE.md and .gitignore.

**Decisions**
- The GitHub repo will be **private**, so personal and salary details live in CLAUDE.md.
- Confidential employer material (the vulnerability list in tasks.json) still never goes on the CV.

**Found while reading the CV**: end date for SoftBuses, its job title, the PostgreSQL skill claim, and the "Present" on the freelance entry need your confirmation. They are listed as B-001 to B-006 in BACKLOG.md.

**Next**
- You answer B-001 to B-006.
- You explain the Claude Code workflow so it can be written into WORKFLOW.md (B-009).

---

## 2026-09-20: Project created

Original AGENTS.md written (profile, objective, action plan, timeline), the CV PDF added, and tasks.json exported. Date taken from file metadata.
