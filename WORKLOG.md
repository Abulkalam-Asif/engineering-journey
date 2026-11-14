# Worklog

A dated record of what was done, newest first. Append a new entry at the top at the end of each working session. Use absolute dates (YYYY-MM-DD), never "today" or "last week".

Entry format: what was done, files changed, decisions made (and why), next step.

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
