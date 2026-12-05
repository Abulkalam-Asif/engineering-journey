# WAMO Labs (referral through Hasnain Shehzad)

Last updated: 2026-12-05 (see "Update 2026-12-05" at the bottom: coding assessment taken)
Status: **CV target: today or tomorrow (2026-11-14 or 2026-11-15)**, then interview preparation. Deadline is flexible. Source of everything below: the user's chat with Hasnain, written down on 2026-11-14 from Urdu voice notes, translated by Claude. Items marked **(confirm)** are unclear in the transcription or second-hand.

## The referral
- Hasnain Shehzad works at WAMO Labs and will refer the user. He asked the user to send the CV so he can pass it on.
- The user's nickname is "Moon" (Hasnain calls the user that).
- Answers to the open questions are in "Answers" below.

## Answers (user, 2026-11-14)
| Question | Answer |
|---|---|
| Role and seniority | Most open roles at WAMO Labs are **Associate Software Engineer** (about 100K). The user applies directly through the referral and presents as a **Software Engineer** (one level above), targeting at least 160K to 170K (`timeline-and-compensation.md`). The user will have to convince them in the interviews. |
| Stack | No specific job description (the ASE one exists but is not useful). Assume a Software Engineer role on **Node/Express, Next.js, React, PostgreSQL and some AWS services**. React Native is a plus but unlikely to be used on the job. |
| AI tools allowed? | Yes. Hasnain uses Claude Code at WAMO Labs. |
| Interview format | First round probably a remote screening. Expect **3 to 4 rounds**: initial screening, technical assessment, technical interview, then a final interview with the CEO or CTO. |
| CV date | Flexible; aim to finish today or tomorrow. |

## Positioning rules (so the level claim stays defendable)
- **Job titles on the CV stay exactly as employed.** Employers verify titles. "Software Engineer" belongs only in the header line as the target role.
- The case for the higher level rests on **scope and ownership**: production B2B and B2C marketplaces serving Europe and the US, features owned end to end (`work/innovexle/work-summary.md`), security remediation, concurrency and money flows. The current four Innovexle bullets understate this, so B-007 is part of this CV, not later.
- Projects order: 2 to 3 major MERN/Next.js projects first (Innovexle, By-Secret, and so on), then City Online Mart (React Native app plus Next.js admin, a strong end-to-end project).

## What Hasnain said about AI and Claude workflows
These are Hasnain's impressions from his own company and from people he asked. They are **not** WAMO Labs policy, so ask him directly what WAMO Labs allows.
1. Do not become over-dependent on Claude workflows, on the CV or in an interview. The next company may allow AI only to a limited degree.
2. Large repositories make companies cautious. Few want a developer "going wild with AI" inside them.
3. A senior engineer he knows works at a US remote company that allows Claude only for coding, inside a sandbox where no workflow can be built. Another company spent 4 to 5 days in meetings solving a small queue-worker problem on purpose, without AI, because they wanted the team to understand the fix and avoid a repeat as they scale.
4. He has not seen anyone at his own company use AI as heavily as the user does, and has not seen AI co-author marks in colleagues' PRs.
5. What those companies value instead: a good PR over many PRs. One strong PR every two days is fine; the number of PRs per day does not matter.
6. Hasnain's own conclusion: the user's workflow suits the user's current company because it encourages speed, but other companies may not.

## The user's own answer (the first real description of the workflow)
Recorded in full in `workflow/claude-code-workflow.md`. The points that matter for WAMO Labs:
- The user's company prefers fast feature delivery, has little manual code review, and has only senior developers who carry responsibility for secure code. Limits would be tighter with junior developers.
- Main uses of Claude: plan, write code, test. Commits and PRs through Claude are optional and only for speed.
- The real workflow is context files (backlog, worklog, architecture), planning from them, one feature per chat, end-to-end tests, then manual testing and manual code review by the user. Claude does one step at a time and the user approves the next. It is not fully automated.

## Interview structure at WAMO Labs (from Hasnain's last message)
Per Hasnain, interviews there are fundamentals-first. A candidate who knows them passes easily; one who does not leaves a bad impression, even though each topic takes about an hour to prepare. Hasnain did not say whether this is a good way to interview. **(confirm: onsite or remote, number of rounds)**

| Area | What they ask | Prep note |
|---|---|---|
| OOP | The pillars of OOP, method overloading, method overriding, other basic concepts | Know the textbook definitions. JavaScript has no real overloading and TypeScript only has overload signatures, so prepare the answer in the classic form (Java or C++ style) and then in the user's own stack. |
| DSA | A little: basic data structures and algorithms | Brush up arrays, strings, hash maps, stacks and queues, sorting, searching, Big-O. |
| Databases | SQL vs NoSQL differences, small queries | SQL is a priority anyway (BACKLOG B-015). Prepare joins, GROUP BY, subqueries, indexes, and when MongoDB vs PostgreSQL. |
| Analytical ability | A simple coding or logic problem: "how would you build the logic?" | Practise thinking aloud, by hand, with no AI (BACKLOG B-014). |

## What this means for the WAMO Labs CV
Proposed, not yet decided:
1. **AI section: level 0 (no section) for this first CV**, because AI tools are allowed there but the workflow text is not written yet (B-008). The "AI Tools" line stays in Skills. Mention the workflow in interviews if asked; add the "light" version later. See `cv/decisions.md` for the three levels. If the user keeps any AI wording, it should show control: plan first, tests, manual testing, manual code review, one step at a time.
2. **Lead with fundamentals and ownership**: the full-stack features at Innovexle (B-007) and the SoftBuses projects, not tooling.
3. **Every listed skill will be probed.** An interviewer who tests basics will ask about each tool on the CV, so the skills audit (B-003, B-019) must happen first: GraphQL, Playwright, Selenium, n8n, Retell AI, AWS EC2 and the rest.
4. Build it as a new variant `cv/variants/wamo-labs.json` from the web master; theme `blue` or `mono`. Send the PDF to Hasnain.

## Still unknown
- ~~The interview date and the technical assessment format~~ answered on 2026-12-05 (see the last section). Still unknown: what the later rounds are, and whether there is a technical interview after the assessment.

## Update 2026-11-26: the CV and the AI section
- The `mern` CV (commit `dd64d3a`) went to U Devs and to Muzaffar. **Hasnain has not received a CV yet.**
- That CV has a "Development Workflow" section (custom Claude Code workflows). Hasnain's advice (above) was not to look over-dependent on AI. Open question: send him the same CV, or a `wamo-labs` variant without the section (level 0). Claude's suggestion: a variant without the section, "Software Engineer" in the header line, Skills ordered for Node/Express, Next.js, React and PostgreSQL, and the workflow kept as an interview answer. Decision is the user's. **Decided 2026-11-26:** keep a lighter section (not drop it). Variant `cv/variants/wamo-labs.json` is built and waits for the user's review; nothing is sent to Hasnain yet. **Done 2026-11-26:** the user sent Hasnain the same CV as U Devs (`mern`, commit `dd64d3a`). The `wamo-labs` variant (lighter section) is ready if he asks for it; archive it in `submitted-cvs/` when it is sent.

## Update 2026-12-05: coding assessment taken
- **Onsite coding assessment at WAMO Labs, 2026-12-05, 12:00. Taken.** Offers go out 2026-12-06. Result not known yet.
- Format (from the colleague): no IDE or IntelliSense, no logs or prints, you write only the body of a given function, two visible sample tests, hidden tests decide, graded on syntax and logic. Problems take plain arrays or numbers (trees come as level-order arrays).
- Preparation used the colleague's list of 7 hard problems; the rules per problem are in `interview/fundamentals/coding-rulebook.md`, the practice files in `interview/fundamentals/drills/`. Details and what was solved: `interview/plan.md` ("Sprint outcome").
- Not recorded yet: which problems were really asked and how it went. The user adds them to `interview/log.md`.

