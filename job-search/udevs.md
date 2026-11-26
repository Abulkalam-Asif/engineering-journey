# U Devs (SMC-Private) Limited: Full Stack Engineer

Last updated: 2026-11-26
Status: **sent by email on 2026-11-26.** CV copy: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` (byte-identical to the build from commit `dd64d3a`). Follow up on 2026-12-03 if there is no reply. The CV is final (`cv/build/mern.pdf`, sent under the name `Full-Stack-Muhammad-Abulkalam-Asif.pdf`). Waiting for the user to send the email below.

## The post (LinkedIn, pasted by the user on 2026-11-26)
- **Role:** Full Stack Engineer, remote, paid in USD, 1 to 10 years (freshers with strong skills welcome). Full-time after a 2-month probation. Training provided.
- **Asks for:** MERN / PERN / MEAN, Python, RAG, Agentic AI, PostgreSQL. "Hands-on knowledge matters more than a long résumé."
- **How to apply:** email the CV to `usama@udevs.company`. Subject: `Application for Full Stack Engineer <Your Name>`. Sites: udevspvtltd.com and udevs.company. A company LinkedIn page exists (`udevs-software-house`).
- The salary figure is not in the post.

## Fit against the CV
| Asked for | CV evidence | Gap |
|---|---|---|
| MERN, PERN | Innovexle (React, Next.js, Express, MongoDB), Fleet (NestJS, PostgreSQL, TypeORM, React) | None |
| PostgreSQL | Fleet Command Center | Interview prep (B-028, B-030) |
| AI products | AI catalogue integration at Innovexle; Fleet payment-email matching and licence reading (Gemini); n8n AI workflows; Development Workflow section | None on the CV |
| Python | None | **Gap.** Ask the user whether they have any Python work |
| RAG | None. The Innovexle catalogue service uses embeddings, but the AI developer built it | **Gap.** Do not claim it |
| Agentic AI | The n8n workflows use LLM agent nodes with structured output; light | Only claim it if the user can explain one workflow node by node |

Decision: send the same CV. This is an AI-forward company, so the Development Workflow section helps (safety rule in `cv/decisions.md`). No Python, RAG or agentic claims are added to the CV.

## Before sending
1. Check the company: both websites and the LinkedIn page, and ask in the first call about salary, probation terms and the stack.
2. Do not put money or the company's phone number in the repo.

## Email draft (the user sends it; Claude does not send email)
Subject: `Application for Full Stack Engineer Muhammad Abulkalam Asif`

> Dear Hiring Team,
>
> I am applying for the Full Stack Engineer role. I have 2+ years of professional experience with React, Next.js, Node.js and MongoDB, and I have built applications with NestJS and PostgreSQL.
>
> Relevant to your AI focus: at Innovexle I integrated an AI catalogue service into live marketplaces, and on a car-rental admin platform I built AI features that match payment emails to drivers and read driver's licences. I also set up n8n workflows that generate video and audio with AI services.
>
> My CV is attached. I would be glad to talk.
>
> Regards,
> Muhammad Abulkalam Asif
> abulkalamasif1129@gmail.com | linkedin.com/in/abulkalam-asif

Attach: `Full-Stack-Muhammad-Abulkalam-Asif.pdf`.

## The post
LinkedIn post by Usama Aslam, CEO of U Devs: `https://www.linkedin.com/posts/usama-aslam-ceo-udevs_hiringnow-wearehiring-fullstackdeveloperjobs-activity-7530718146706612225-7Yqt` (tracking parameters removed).

## Claims made to U Devs (check each one before an interview)
Version of the CV sent: commit `dd64d3a`, file `Full-Stack-Muhammad-Abulkalam-Asif.pdf`.

| Claim | Where | Evidence | Prepare |
|---|---|---|---|
| 2+ years of professional experience with React, Next.js, Node.js, MongoDB | Email, CV summary | Innovexle since 2026-02 and SoftBuses 2024-07 onward (`cv/career-timeline.md`) | Know each project's stack and your part |
| Built applications with NestJS and PostgreSQL | Email, CV | Fleet Command Center | NestJS modules, providers, guards, pipes; PostgreSQL schema, migrations, transactions (B-028, B-030) |
| Integrated an AI catalogue service into live marketplaces | Email, CV | Innovexle daily report, July to October 2026 | Backend proxy, why the browser never calls it, bulk upload from any Excel layout |
| AI features that match payment emails to drivers and read driver's licences | Email, CV | Fleet docs (D-records, Gemini) | Matching order (exact match first, AI fallback with a 70% threshold, else manual review); how the licence read works |
| n8n workflows that generate video and audio with AI services | Email ("set up", changed from "built" on 2026-11-26), CV ("Set up") | Two shared workflow files that match public templates | Be able to walk the nodes |
| Development Workflow section (custom Claude Code workflows, worktrees, custom skills) | CV | City Online Mart and Fleet repos | Answer "can you code without AI?" (B-014); explain each context file |

**Gaps in the post, not claimed:** Python, RAG, agentic AI. The user plans to prepare these only if called for an interview:
- **RAG:** chunking, embeddings, a vector store, retrieval, grounding the prompt, and how to evaluate answers. A small practice project fits the stack: ask questions over the City Online Mart docs with PostgreSQL and pgvector.
- **Agentic AI:** the tool-use loop, planning, guardrails, and where it fails. The n8n agent nodes are the nearest real example.
- **Python:** the basics, plus one small script.

## Tracking
| Date | Event |
|---|---|
| 2026-11-26 | Post found. Fit checked. Email drafted. Not sent. |
| 2026-11-26 | Gmail draft checked from a screenshot: right recipient, subject and attachment (124K). Not sent yet. |
| 2026-11-26 | User chose to apply with the CV and email exactly as drafted: no Python, RAG or agent claims added. Waiting for the user to send it and give the date. |
| 2026-11-26 | Email sent with the CV. Copy archived in `submitted-cvs/`. Follow-up date 2026-12-03. |
