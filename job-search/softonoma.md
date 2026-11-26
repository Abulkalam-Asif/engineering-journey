# Softonoma: Full Stack Developer

Last updated: 2026-11-26
Status: **submitted 2026-11-26** through the Google Form, with the `mern` CV (`submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf`, `mern` at `dd64d3a`, same text as the file the user uploaded). Follow up on 2026-12-03 (5 working days).

## The post
LinkedIn post by Rimsha Batool (`https://www.linkedin.com/posts/rimsha-batool-7796202a0_softonoma-is-hiring-full-stack-developer-share-7530307446502846464-soWa`, tracking parameters removed). Form: `https://docs.google.com/forms/d/e/1FAIpQLSftOGgiQ5nGlVuxDz_GPe7Hbpt4Ik2XvpxXjTl9ATlv6UIj9A/viewform`.
- **Role:** Full Stack Developer, **on-site in Johar Town, Lahore**, 1 to 4 years.
- **Stack:** React, Next.js, Node.js, NestJS, Python (FastAPI or Flask), PostgreSQL, Supabase, MongoDB. AI tools (Cursor, Claude, ChatGPT) are "a normal part of how they build software".
- **Client-facing:** direct video calls with international clients. **Strong spoken and written English is mandatory** and the form says so twice.
- Salary not stated.

## Fit
Good. Stack match: React, Next.js, Node.js, NestJS, PostgreSQL, MongoDB. Python is listed but is one option among several. AI use is a requirement, so the Development Workflow section already on the CV helps, and this is the place for the fuller description.

## What the user entered on the form
| Field | Entered | Note |
|---|---|---|
| City now, originally from | Lahore, Haroonabad | |
| Work from the Johar Town office | Yes, already lives in Lahore | |
| Total years of experience | 2 years | 28 months of job experience, same as the other forms |
| Frontend used professionally | React, Next.js, TypeScript, Tailwind CSS, Redux / Zustand | Redux Toolkit is on the CV; Zustand is not, so do not claim it in an interview |
| Backend | Node.js / Express, NestJS | No Python options ticked |
| Databases | PostgreSQL, MongoDB, Firebase Firestore (other) | |
| Self-rating | Intermediate in frontend, backend and databases | Honest and defendable |
| GitHub | `https://github.com/Abulkalam-Asif/` | |
| AI tools | Claude / Claude Code, ChatGPT / Codex, GitHub Copilot, Gemini | |
| How often | Every day | Matches the Development Workflow section |

## Page 4: client communication (entered 2026-11-26)
| Field | Entered | Note |
|---|---|---|
| Communicated directly with clients | Yes, occasionally | The cautious option |
| Describe the experience (revised 2026-11-26) | "I communicate with my remote team at Innovexle regularly in English. Furthermore, as a freelancer I worked on 20+ projects for international clients (US, UK, Australia etc.), discussing requirements and progress over chat, email and video calls." | Names the countries and the channels, and "20+ projects" matches the CV. The form also asked for tools such as Zoom or Slack; none are named, so be ready to say which you used |
| Spoken English | 7 out of 10 | |
| Leading a video call with an international client in English | Very comfortable | A 7 and "very comfortable" sit a little apart; keep both only if true, because the interview will test it |

## Page 5: education (entered 2026-11-26)
| Field | Entered | Note |
|---|---|---|
| Degree | BS Information Technology / Data Science / AI | Closest option to the BS in Information Technology on the CV |
| University | Punjab University (PUCIT) | Matches the CV |
| Graduation year | 2025 | True (graduated 2025-05, `cv/career-timeline.md`). The CV leaves the year off on purpose, but the form requires it, and the other forms say 2025 too |
| Grade 9-10 | Matric | |
| Grade 11-12 | FSc / ICS | |
| School / college for Grade 11-12 | Govt. Graduate College Haroonabad | |

## Page 6: employment and salary (entered 2026-11-26)
| Field | Entered | Note |
|---|---|---|
| Currently employed | Yes | |
| Current / last company | Innovexle | |
| Notice period | 15 days | Same as Cogent Labs. The real notice period is one month, with 15 days negotiable; confirm with Innovexle before an offer |
| Current salary (PKR per month) | 130000 | Matches `job-search/timeline-and-compensation.md` |
| Expected salary (PKR per month) | **180000** (the user's choice, 2026-11-26) | Inside the 170k to 190k target and above the 160k floor, which stays unsaid. Cogent Labs got 170000, so the two forms differ. The post states no salary, so there is no range to check against. |

## Page 7: resume upload and "anything else" (2026-11-26)
- **Upload:** the same `mern` PDF sent to the other companies (`submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf`, the text is identical). PDF, max 10 MB, one file.
- **Anything else:** the user's idea is that the live marketplaces (Europe, UK, US) meant fixing urgent production issues quickly and running production migrations carefully (backward compatible, staging first, dry run, then the real run). The user's spoken draft contrasted this with service-based companies; dropped, because Softonoma is a client-facing company and the contrast could read as a dig.
- **Evidence in the daily report:** production migrations, dry-run scripts with backups and rollback files (2026-10-15 data copy, 2026-11-06 user repair), hotfixes in separate worktrees. UK: a UK zone with GBP in the shipping-zones work.
- **Draft entered:** "I work on live marketplaces serving Europe, the UK and the US, with a team that builds and maintains them continuously. That means urgent production issues that need a fast fix, and production migrations that must stay backward compatible: we run them on staging first, then as a dry run, then for real. This is the day-to-day experience of owning a live product, beyond just delivering features."

## Answer to "Briefly describe how you use AI in your workflow"
Rewritten 2026-11-26 at the user's request: a general explanation of the Claude workflow built around context files, with no project specifics (the form asks for a general answer).
> I use Claude Code every day through a workflow I built around context files. CLAUDE.md holds the project rules, BACKLOG.md the tasks, WORKLOG.md what was done and where I stopped, and ARCHITECTURE.md how the system fits together, plus a spec file for each module, so every new session starts with full context and needs only a short prompt. For each task I ask Claude for a plan, review it critically, build it in phases, and test each phase with AI help and then by hand. I use Git worktrees for parallel work and custom skills for repeated tasks, and I always read and approve the changes myself.

## Claims made (check before an interview)
| Claim | Evidence | Prepare |
|---|---|---|
| Uses Claude Code daily, ChatGPT, Copilot, Gemini | `cv/decisions.md` (Development Workflow); Innovexle report (Copilot, Claude Code) | Be ready to show a session and explain each context file |
| Workflow built around CLAUDE.md, BACKLOG.md, WORKLOG.md, ARCHITECTURE.md and a spec per module; worktrees; custom skills | City Online Mart and Fleet repos | Explain what each file holds and how a session starts from them |
| Reviews the diff and tests by hand | City Online Mart and Fleet worklogs | Answer "can you code without AI?" (B-014) |
| Frontend: React, Next.js, TypeScript, Tailwind, Redux | CV | Redux Toolkit slices |
| 20+ freelance projects for international clients (US, UK, Australia) | CV (freelance entry) and LinkedIn | Name a few clients and what was built; say which video-call tool was used |
| Live marketplaces in Europe, the UK and the US; urgent production fixes; careful production migrations (backward compatible, staging first, dry run, then real) | Daily report: 2026-10-15 data copy, 2026-11-06 user repair, hotfixes | One real incident and one real migration, told in under a minute each |
| Salary: current 130,000, expected 180,000 PKR a month; notice period 15 days | Form (also in `job-search/applications.md`) | Do not go below the floor; real notice is one month, 15 days negotiable |
| Backend: Node.js / Express, NestJS; DBs: PostgreSQL, MongoDB, Firestore | CV | NestJS and PostgreSQL prep (B-028, B-030) |

## English
The role is client-facing and the post says it is non-negotiable. Expect a video or voice round. The CV is in plain English, and the client work on freelance platforms (US, UK, Australia) is relevant. Practise a two-minute spoken introduction and a two-minute explanation of one project.

## Tracking
| Date | Event |
|---|---|
| 2026-11-26 | Post found. Form pages filled (experience, client communication, education, salary, AI-workflow answer, CV upload, "anything else"). Submitted the same day. |
| 2026-12-03 | Follow up if no reply (5 working days). |
