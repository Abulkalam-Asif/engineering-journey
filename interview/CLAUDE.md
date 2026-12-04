# interview/

Last updated: 2026-11-27. Rules for working in this folder. The plan itself is in `plan.md`; real questions from real interviews go in `log.md`.

## Purpose
Prepare for interviews in parallel **tracks**, made of **topics** of about one hour each. The user must be able to explain every topic aloud, so notes here are written to be learned from, not to look complete.

## Levels (the only measure of progress)
| Level | Meaning |
|---|---|
| 0 | Not started |
| 1 Read | The user went through the topic file |
| 2 Drilled | The user solved the drill questions by hand, with no AI help |
| 3 Can explain | The user explained it aloud in about two minutes and Claude found no gaps |

- **The user sets the level.** Claude proposes a level only after the user has answered the questions, and says what was weak.
- Only level 3 counts as ready.

## Two passes: breadth first, then depth (user, 2026-11-28)
There are only a few weeks, so every topic is covered shallowly first.
- **Pass 1 (breadth):** one short **card** per topic, about 10 to 30 minutes. Related topics share a file (for example `fundamentals/oop.md` covers F-01 to F-03). Goal: the user knows what it is, the usual questions and their one-line answers, and has answered the card's quick check once. A topic leaves pass 1 at **level 1**.
- **Pass 2 (depth):** starts only when pass 1 covers the major topics. The same file grows: depth sections, harder questions, real drills. Goal: levels 2 and 3. The order comes from `log.md` (what real interviews asked) and from the weakest answers in pass 1.
- A deep technology (React, Node, NestJS and so on) gets **one** card in pass 1, not three or four topics. The extra topics are added in pass 2.
- Do not go deep in pass 1, even when a topic is interesting: write the question under "Go deeper later" at the bottom of the card and move on.

## How a topic is run
1. Claude writes the topic file (format below) in small steps and explains each part. The user reads it.
2. The user answers the quick-check questions (pass 1) or drill questions (pass 2) **first**, without AI and without looking at the notes. Claude shows model answers only afterwards, and marks the user's answers honestly.
3. The user explains the topic aloud (typed in chat is fine). Claude asks follow-up questions like an interviewer would.
4. `plan.md` gets the new level. Weak points go back into the topic file as "Gotchas".

## Topic file format (one page, keep it short)
A **pass 1 card** has: What it is, Key points (with a short example), a one-line answer to each usual question, **Quick check** (3 to 8 questions, no answers), and **Go deeper later**. Pass 2 adds the sections below to the same file.
- **What it is**: plain definition, then the textbook one.
- **Key points**: what an interviewer expects to hear.
- **Common questions**: the five to ten that really get asked, each with a short answer.
- **Drill**: questions or exercises for level 2.
- **Gotchas**: mistakes the user actually made.
- For a project topic instead: what it does, why it was built that way, how it works, trade-offs, what the user would do differently, likely follow-ups. Facts come from `cv/content.json` and `work/`; do not copy them here, link to them.

## Language and style rules
- **OOP** is answered in **C++** first (classic definitions), then in JavaScript / TypeScript (no real overloading in JS; TypeScript has overload signatures only).
- **DSA / LeetCode** is solved in **JavaScript or TypeScript**.
- **SQL** runs on PostgreSQL. Explain every database choice in plain terms and contrast with NoSQL where it helps.
- **NestJS** is explained through its Express equivalent first, and where the analogy breaks.
- Drill solutions and code live in a `drills/` folder inside the track folder, one file per topic.
- Track folders are `fundamentals/`, `stack/`, `projects/`, `architecture/` and `communication/`, each created when its first topic file arrives.
- No confidential employer or client details in any note (same rule as the root `CLAUDE.md`).

## Review tier
Everything here is Tier 2 (`notes:`): the user skims when flagged. `plan.md` changes often; that is normal.
