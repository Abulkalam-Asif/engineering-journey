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

First company-specific case: **WAMO Labs** (`job-search/wamo-labs.md`). A colleague there advises against looking dependent on AI, so the proposal is level 0, or at most the "light" version. Not decided yet.

## Pending
- Build the bullet pool, theme by theme (B-007), then the template and script (B-026).
- Rewrite the Innovexle section from `work/innovexle/work-summary.md` (B-007).
- Add the Claude Code workflow section (B-008).
- Audit the skills list against evidence (B-003, B-019).
- Add the PostgreSQL + TypeORM project (B-016).
