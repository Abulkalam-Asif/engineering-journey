# My Claude Code workflow

Last updated: 2026-11-12
Status: **skeleton only.** The workflow has not been explained yet (BACKLOG B-009). Nothing below describes the real workflow until you fill it in with me.

## Why this file exists
- It documents the custom Claude Code development workflow built over the last few weeks (as of 2026-11-12). Exact start date to be added.
- It feeds the dedicated CV section about Claude Code (BACKLOG B-008).
- It is a permanent reference: anyone (including future me) should be able to reproduce the workflow from this file alone.

## Before and after
- **Before:** one long chat per task, never compacted, growing to tens of MB. Ad-hoc, wasteful, hard to resume.
- **After:** a custom workflow that improves speed and efficiency and keeps Claude Code usage low.

## To be written (one section per topic, in your own words)
1. Principles (what the workflow optimises for)
2. How a task goes from idea to finished, step by step
3. The context files (like the ones in this repo) and what each holds
4. How a chat is started, ended and thrown away without losing anything
5. How usage is kept low (compaction, scoping, what goes where)
6. Results: concrete before/after examples we can defend in an interview

## First description from the user (2026-11-14, from a chat with a colleague)
Said in a voice note while discussing AI use at work. It is **not** the full explanation yet; treat it as notes to build on, not as final wording.
- **What the workflow is, in the user's words:** keep permanent context in files (a proper backlog file, a worklog file, an architecture file), then plan each feature from those files, implement one feature per chat, test it end to end, then test manually and review the code manually.
- **Main jobs for Claude:** plan, write code, test.
- **Optional extra:** commits and PRs. The user used to do these by hand and now lets Claude do them only to save time. The user gives the commit message rules and Claude executes. Not part of the core workflow.
- **Control:** not fully automated. Claude does one step, then the user says to do the next. Claude has no free hand.
- **Context for why it works at the current company:** the company wants fast feature delivery, review is relatively light, and every developer is senior and accountable for secure code.
- **Caution from a colleague:** other companies may limit AI use, especially on large repositories, so the CV and interviews should not make the user look dependent on it. See `job-search/wamo-labs.md`.

## Principle already agreed
Context lives in files, not in chats. Any chat can be deleted, and a new one resumes from CLAUDE.md, BACKLOG.md and the latest WORKLOG.md entry.
