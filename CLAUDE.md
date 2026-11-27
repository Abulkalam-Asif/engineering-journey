# engineering-journey

Last updated: 2026-11-12 (created 2026-09-20). Git repo since 2026-11-12; pushed to a private GitHub repo (`Abulkalam-Asif/engineering-journey`) by 2026-11-26 (BACKLOG B-011, B-022).

## Purpose
1. A permanent, private record of an engineering career over several years: CVs, work evidence, interview preparation, learning notes and the Claude Code workflow used to build it all.
2. Near-term goal: move from Associate Software Engineer to **Software Engineer**. The same repo is reused for every later job change.

Context lives in files, not in chats. Any chat can be deleted and a new one picks up from these files.

## Repo map
```text
CLAUDE.md                 this file: purpose, map, protocol, rules
BACKLOG.md                open tasks, open questions, decisions waiting on the user
WORKLOG.md                dated history of what was done (newest first)
cv/                       every CV version and the reasons behind each claim
  decisions.md            what the CV claims and why it is defendable
  career-timeline.md      the true career history
  evidence.md             numbers that can go on a CV, with sources and caveats
  content.json            the pool of CV facts: every bullet once, with an ID
  variants/*.json         one file per CV: picks and orders items from the pool
  template.css, build.mjs the layout and the script: `node cv/build.mjs <variant>`
  build/                  generated HTML and PDF (git-ignored, rebuilt any time)
  *.pdf                   finished CV files: <variant>-<yyyy-mm>.pdf
work/<employer>/          one folder per employer
  overview.md             role, products, context
  daily-report.md         raw daily reports (source of truth, never edited)
  work-summary.md         themed digest of the reports
  fleet-platform/         the second Innovexle project: facts, size, CV rules
job-search/               timeline, compensation, applications
  applications.md         one row per application: variant, commit, status, follow-up
  submitted-cvs/          the exact PDF sent to each company (never edited)
  <company>.md            claims made to that company and the prep list
workflow/                 the Claude Code workflow, written up
interview/                interview preparation in parallel tracks (rules in its own CLAUDE.md)
  plan.md                 tracks, weekly rhythm, coverage table with a level per topic
  log.md                  real interview questions and what to fix (feeds the priorities)
  <track>/                topic files and drills/, added when the first topic of a track arrives
```
A `learning/` folder (topic notes) is added when its first content arrives. A folder may get its own `CLAUDE.md` with rules for working in it.

## Session protocol
- **Start:** read this file, `BACKLOG.md`, the latest entries in `WORKLOG.md`, and the `CLAUDE.md` of the folder being worked in, if there is one.
- **During:** work in small steps. Finish, explain and verify one step before starting the next.
- **End (or when asked):** add a dated entry at the top of `WORKLOG.md` (done, files changed, decisions, next step) and update statuses in `BACKLOG.md`.
- Use absolute dates (YYYY-MM-DD). Never "today" or "last month".

## Review tiers (what the user must read)
The user reviews changes in VS Code source control and cannot read everything. Every file belongs to one tier. A commit never mixes Tier 1 with another tier, and its message starts with the tier prefix, so the commit list shows what needs reading. One piece of work (for example one job application: note, tracker row, backlog, worklog) is one commit, with the highest-tier prefix among its files (`notes:`); do not split it per tier (user, 2026-11-27).

| Tier | Prefix | What it is | Files |
|---|---|---|---|
| 1 Review | `review:` | Facts that go to employers, or hurt if wrong. Read every change. | `cv/content.json`, `cv/variants/*.json`, finished `cv/*.pdf`, `cv/career-timeline.md`, `cv/evidence.md`, `cv/decisions.md`, `job-search/timeline-and-compensation.md`, the Rules section of this file |
| 2 Skim | `notes:` | Notes about the user and their work. Skim when flagged. | `work/*/overview.md`, `work/*/work-summary.md`, other `job-search/*.md`, `workflow/`, `interview/`, `learning/` |
| 3 Check output | `tooling:` | Tooling. Judge by what it produces (open the PDF), not by reading code. | `cv/build.mjs`, `cv/template.css` |
| 4 Claude's context | `context:` | Never needs review. | `BACKLOG.md`, `WORKLOG.md`, the rest of this file, `.gitignore` |
| Raw | | The user's own sources, and records of what was sent. Claude never edits them. | `work/*/daily-report.md`, `job-search/submitted-cvs/*.pdf` (commit these with `notes:`) |

- At the end of every turn that changed files, Claude states: "Review: ... Skim: ... Nothing else needs your eyes." For a Tier 1 change it names the exact rows or lines changed.
- A new file needs a repo-map line, a tier, and a reason it cannot be a section of an existing file.
- `WORKLOG.md` entries stay short (about 6 lines). `BACKLOG.md` items stay one line each; finished items move to the worklog, and old worklog entries get compressed into summaries when they pile up.
- Generated output is git-ignored.

## Conventions
- Root context files are uppercase (`CLAUDE.md`, `BACKLOG.md`, `WORKLOG.md`). Everything else is lowercase-kebab-case inside a folder.
- Every fact has one owning file. When it changes, update that file instead of repeating it elsewhere.
- Raw sources (daily reports) are never edited; summaries are derived from them.
- Adding a file or folder means updating the repo map above.

## Who
- **M. Abulkalam Asif** (nickname "Moon"). Full-stack: MERN, Next.js, Firebase, React Native.
- **Databases:** strong SQL theory (Oracle, PL/SQL) from university, rusty in practice. Mostly NoSQL since, plus one recent PostgreSQL + TypeORM project (BACKLOG B-016).
- **Dev style:** uses AI heavily for code generation; strong architecture grasp; manual coding needs refreshing. Has built and is refining a custom Claude Code workflow (`workflow/`).
- **Now:** Associate Software Engineer at Innovexle since 2026-02-02 (`work/innovexle/overview.md`).

## Current goals
1. **CV revamp** (`cv/decisions.md`): add every major feature from `work/innovexle/work-summary.md`, plus a Claude Code workflow section.
2. **Skills refresh:** web fundamentals, system architecture, manual coding, SQL and PostgreSQL.
3. **Document the workflow** in `workflow/claude-code-workflow.md`.
4. **Set the new job-search timeline** (`job-search/timeline-and-compensation.md`).

## Rules
- Nothing confidential from an employer or client goes onto a CV: no vulnerability details, internal URLs, customer data or credentials. The repo is private, but a CV is not.
- Credentials and secrets never go into any file here.
- Do not claim anything on a CV that the user cannot explain in detail.
- Explain everything that gets built, so the user understands it.
