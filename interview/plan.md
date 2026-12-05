# Interview preparation plan

Last updated: 2026-12-05. Owns: the tracks, the weekly rhythm and the coverage table (every topic and its level). Rules for working here: `CLAUDE.md`. Real questions asked: `log.md`. Source for the WAMO fundamentals: `job-search/wamo-labs.md`.

## Set-up (user, 2026-11-27)
- **Time:** 1 to 2 hours on each weekday, 3 to 4 hours over the weekend (about 8 to 14 hours a week).
- **DSA / LeetCode:** JavaScript or TypeScript.
- **OOP:** C++ terms first (the classic definitions), then the JavaScript / TypeScript equivalent.
- **Unit of work:** a **topic**. Levels 0 to 3 are defined in `CLAUDE.md`; only level 3 counts as ready.
- **Approach (user, 2026-11-28): breadth first.** There are only a few weeks, so pass 1 covers every topic with a short card and pass 2 goes deep on the major ones. See "Passes".

## Sprint: coding assessment 2026-12-05, 12:00, onsite at WAMO Labs (user, 2026-12-04)
**Status (2026-12-05): taken.** The result is not known yet; offers go out 2026-12-06. The questions asked and how it went are not recorded yet (BACKLOG B-041, `log.md`). What the sprint produced is under "Sprint outcome" below.

Fresh-grad style assessment: problem solving, graded on syntax and logic. **Language: JavaScript** (user, 2026-12-04: C++ was rusty, this machine has no compiler, and JavaScript is on the allowed list). Laptop required, arrive 11:45. Offers go out 2026-12-06 for those who pass, and interviews may follow, so the sprint overrides the normal rhythm until then. All code is written by the user, no AI; Claude gives the problem, the user writes and compiles, Claude reviews.

| Block | Time | Content |
|---|---|---|
| 1 | 2026-12-04, about 1.5 h | Node working (`node --version`); JS toolkit (`fundamentals/js-toolkit.md`); then one problem per pattern: hash map, two pointers, sliding window, stack, binary search (about 12 min each) |
| 2 | 2026-12-04, 20:00 to 22:00 | Strings and counting, sorting with a comparator, linked list, recursion, tree depth, BFS or DFS on a grid; the last 40 minutes are two timed problems (25 min each) |
| 3 | 2026-12-05, 07:00 to 10:00 | Colleague's sample problems first; then two timed mocks (60 min each, written like the real thing); review mistakes; **no new topics after 09:30** |
| Go | 2026-12-05, 10:45 | Leave. Charger, laptop with a working compiler, ID |

Drill files: `fundamentals/drills/NN_name.js`, one per problem, with its own tests at the bottom; run with `node <file>`. Ask the colleague how input is given (function signature or stdin); the toolkit has a template for both.

### Sprint outcome (2026-12-05)
- **Test environment (told by the colleague):** no VS Code or IntelliSense, no logs or prints; you write only the body of a given function; two visible sample tests; Run says only pass or fail; hidden tests decide. Every problem takes a plain array or number and returns a value (the tree problems take a level-order array, `null` = no node).
- **Practice set:** the colleague's "Coding Hard Questions" (7 problems; the PDF is not kept in the repo). Drill files `fundamentals/drills/05` to `09` follow it, each with small and large (10,000-element) tests. Approach: understand and write each once, learn the rules rather than the code, retype from a blank Notepad file.

| Problem | Pattern | Drill file | State on 2026-12-05 |
|---|---|---|---|
| Q1 running median | two heaps | `07_running_median.js` | user wrote it from memory, 10 minutes |
| Q2 Word Search II | trie + DFS | none | skipped (time) |
| Q3 serialize / deserialize tree | queue; the 2-line `join` / `split` version is accepted | `09_serialize_tree.js` | passes (user's simple version) |
| Q4 max path sum | tree from array + recursion | `08_max_path_sum.js` | solution written by Claude, 16 tests pass; user retyped it in Notepad in the final hour |
| Q5 minimum window | sliding window | `05_min_window.js` | user, 14 tests pass |
| Q6 merge k sorted lists | min-heap of entries | `06_merge_k_lists.js` | user, heap version passes 15 tests |
| Q7 alien dictionary | topological sort | none | rules drafted in the rulebook only, never solved |

- **Rules for each problem** (the thing to recite before typing): `fundamentals/coding-rulebook.md`. Min-heap code: `fundamentals/js-toolkit.md`. Q3 and Q7 rules there are still drafts, to rewrite in the user's words.
- **Lessons:** long explanations cost too much time; give the idea and the skeleton first, detail on request. A min-heap was needed by two problems and took longer than planned (about 1.5 hours with the dry runs). `04_valid_parentheses.js` was never attempted; OOP quick-check answers (`fundamentals/oop.md`) are still outstanding.
- **Next:** wait for 2026-12-06. If there is an interview round, the normal rhythm resumes with the WAMO prep list (F-01 to F-03 OOP, F-13 to F-15 SQL) and `job-search/wamo-labs.md`; either way, record the real questions in `log.md` first.

## Passes
| | Pass 1: breadth | Pass 2: depth |
|---|---|---|
| Goal | Know what it is, the usual questions and one-line answers; answer a short quick check once | Drill without AI; explain aloud |
| Ends at | Level 1 | Levels 2 and 3 |
| Starts | Now | When pass 1 covers the major topics; order from `log.md` and the weakest pass 1 answers |

Pass 1 size (estimate, about 24 hours, so 2 to 3 weeks at the hours above):

| Track | Pass 1 content | About |
|---|---|---|
| F | OOP in one card (F-01 to F-03); DSA as one pattern overview with one solved problem per pattern (F-04 to F-12); SQL and databases (F-13 to F-18) with real queries; HTTP and auth (F-19, F-20); logic problems run in the background (F-21) | 7 h |
| S | One card per technology: deep ones about 30 minutes, working ones 20, brief ones 10 | 8 h |
| P | One recall card per feature, about 12 minutes, told aloud | 4 h |
| A | One short design sketch each | 2 h |
| C | Introduction, project explanation, AI answer, salary and notice, stories | 2 h |

Pass 1 order is by interview likelihood, not by track: follow the list below first, then the rest.

## Tracks
| Track | Covers | Hands-on part |
|---|---|---|
| **F** Fundamentals | OOP, DSA, databases and SQL, HTTP and auth basics, logic problems | LeetCode patterns, SQL queries |
| **S** Stack | Every item in the CV Skills section, by depth: deep, working, brief | Small builds without AI: React patterns, Express and Nest endpoints, a Postgres schema |
| **P** Projects | One story card per feature in the CV's Professional Experience | Telling each one aloud |
| **A** Architecture | Small system-design questions taken from the user's own work | One design question on paper |
| **C** Communication | Spoken English, the introduction, project explanation, AI-workflow answer, behavioural stories | Speaking practice |

## Weekly rhythm (starting point; adjust after two weeks)
| Day | Slot (1 hour) | Optional second hour |
|---|---|---|
| Mon | F topic (read, then drill questions) | Drill on the lowest-level topic |
| Tue | F drill: LeetCode or SQL, no AI | Same |
| Wed | S topic | Small build for it |
| Thu | P story card, said aloud | A second card |
| Fri | C: 30 minutes spoken English and 30 minutes review of the week's topics | Catch-up |
| Sat (about 2 h) | Build or design block: S build and A design, alternating weeks | |
| Sun (1 to 2 h) | Mock questions on the week's topics, update levels here, fill `log.md` if any real interview happened | |

## Rules that keep all tracks moving
1. **Hard stop.** When the slot ends, stop even if the topic is unfinished; write what is left next to it in the table.
2. **Interview override.** When a real interview is booked, the days before it go mostly to that company's prep list in `job-search/<company>.md`. Other tracks keep at least 20 minutes a day so they do not go cold.
3. **The log decides priority.** After each real interview, record what was asked in `log.md` and move those topics up.
4. **Do not claim what is not here.** Redis, Docker, AWS, CI/CD and Python are not on the CV. They get a short "only if asked" card later, not a track slot.

## Pass 1 order: start here
Chosen from the applications so far (`job-search/*.md`, BACKLOG B-028 to B-038):
1. F-01, F-02, F-03: OOP in C++ (WAMO, CacheLogic).
2. F-13, F-14, F-15: SQL vs NoSQL, basics, joins (WAMO, and PostgreSQL is on the CV).
3. S-07 NestJS and S-08 PostgreSQL with TypeORM (HR Navigator, and Fleet Command Center is built on them).
4. F-20 JWT and OAuth (Buggcy, HR Navigator) and S-09 MongoDB indexing (Buggcy).
5. C-01 the two-minute introduction (Softonoma, Buggcy: English mandatory).
6. F-04 to F-06: Big-O, arrays, hash maps (CacheLogic, WAMO).
7. Then the rest of F, the deep S cards (JavaScript, TypeScript, React, Next.js, Node, Express), the P cards, the working and brief S cards, A and C.

## Coverage table
Level: 0 not started, 1 read, 2 drilled (no AI), 3 can explain. IDs are stable; never reuse one.

### F: Fundamentals
| ID | Topic | Level | Note |
|---|---|---|---|
| F-01 | OOP pillars in C++: encapsulation, abstraction, inheritance, polymorphism | 0 | WAMO list. Card: `fundamentals/oop.md` (written 2026-11-28, not yet read) |
| F-02 | Overloading vs overriding, virtual functions, compile-time vs run-time binding; then the JS/TS answer | 0 | WAMO list. Same card |
| F-03 | Other OOP basics: constructors and destructors, access specifiers, abstract class vs interface, composition vs inheritance, SOLID in brief | 0 | Same card |
| F-04 | Big-O and how to analyse a solution | 0 | |
| F-05 | Arrays and strings: two pointers, sliding window | 0 | |
| F-06 | Hash maps and sets: counting, lookup | 0 | |
| F-07 | Stacks and queues | 0 | |
| F-08 | Linked lists | 0 | |
| F-09 | Sorting and searching, binary search | 0 | |
| F-10 | Recursion and trees | 0 | |
| F-11 | Graphs: BFS and DFS | 0 | |
| F-12 | Later patterns: heaps, intervals, basic dynamic programming | 0 | Lowest priority |
| F-13 | SQL vs NoSQL; when MongoDB, when PostgreSQL | 0 | WAMO list |
| F-14 | SQL basics: SELECT, WHERE, ORDER BY, LIMIT, aggregates, GROUP BY, HAVING | 0 | B-015 |
| F-15 | Joins (inner, left, self), subqueries and CTEs | 0 | B-015 |
| F-16 | Keys, constraints, normalisation | 0 | |
| F-17 | Indexes and reading a query plan | 0 | |
| F-18 | Transactions, ACID, isolation levels | 0 | |
| F-19 | HTTP and REST: methods, status codes, headers, idempotency, CORS | 0 | B-013 |
| F-20 | Auth basics: sessions, cookies, JWT, OAuth 2.0 | 0 | Buggcy, HR Navigator |
| F-21 | Logic problems: thinking aloud, no AI | 0 | WAMO "analytical ability"; B-014 |

### S: Stack (depth tiers)
Deep: 3 to 4 topics each, listed when the technology is started. Working: one card each. Brief: ten minutes each.

| ID | Technology | Depth | Level | Note |
|---|---|---|---|---|
| S-01 | JavaScript core: scope and closures, `this`, prototypes, async and the event loop, ES6+ | Deep | 0 | |
| S-02 | TypeScript | Deep | 0 | |
| S-03 | React | Deep | 0 | Add architectural patterns for the build slot |
| S-04 | Next.js | Deep | 0 | |
| S-05 | Node.js | Deep | 0 | |
| S-06 | Express.js | Deep | 0 | |
| S-07 | NestJS, explained through Express | Deep | 0 | B-030 |
| S-08 | PostgreSQL with TypeORM | Deep | 0 | B-016; schema, migrations, transactions |
| S-09 | MongoDB: indexes, aggregation, query optimisation | Deep | 0 | Buggcy |
| S-10 | React Native (Expo) | Working | 0 | HR Navigator asks about the timeline |
| S-11 | Redux Toolkit | Working | 0 | B-030 |
| S-12 | TanStack Query | Working | 0 | |
| S-13 | Firebase: Auth, Firestore, rules, Cloud Functions | Working | 0 | |
| S-14 | GraphQL | Working | 0 | |
| S-15 | Socket.IO | Working | 0 | |
| S-16 | Jest and testing, Firebase Rules Unit Testing | Working | 0 | |
| S-17 | Tailwind CSS | Working | 0 | |
| S-18 | n8n | Brief | 0 | B-030 |
| S-19 | Playwright scraping and automation | Brief | 0 | B-030 |
| S-20 | Azure Functions | Brief | 0 | B-030 |
| S-21 | Vercel, Netlify, Heroku, Cloudinary | Brief | 0 | |
| S-22 | Postman and Git (merge vs rebase, worktrees) | Brief | 0 | |

### P: Projects (story cards)
| ID | Topic | Level | Note |
|---|---|---|---|
| P-01 | Exact Solution: Customer Support (chat, escalation, SLAs, seller score) | 0 | |
| P-02 | Exact Solution: Promo codes and discounts | 0 | |
| P-03 | Exact Solution: Omnibus rule and price history | 0 | |
| P-04 | Exact Solution: market-specific pricing and exchange rates | 0 | Confirm the rate source (B-007) |
| P-05 | Exact Solution: warehouse-based shipping zones | 0 | |
| P-06 | Exact Solution: AI catalogue service and Excel upload | 0 | |
| P-07 | Exact Solution: security fixes | 0 | No confidential detail |
| P-08 | ExactTek: seller KYC flow and data move | 0 | |
| P-09 | Fleet Command Center: scope, schema, migrations, transactions | 0 | B-016 |
| P-10 | Fleet: payment tracking and the driver ledger | 0 | |
| P-11 | Fleet: e-signature and check-in / check-out inspections | 0 | |
| P-12 | Fleet: AI licence reading, Quo inbox, dashboard | 0 | |
| P-13 | City Online Mart: multi-city architecture | 0 | |
| P-14 | City Online Mart: catalogue, stock batches, orders | 0 | |
| P-15 | City Online Mart: offers, coupons, referrals, refunds | 0 | |
| P-16 | City Online Mart: notifications | 0 | |
| P-17 | City Online Mart: login, roles, security rules, audit log, tests | 0 | |
| P-18 | By-Secret: campaigns, Stripe, roles, JWT | 0 | |
| P-19 | VisiblePaths: admin features and leads | 0 | |
| P-20 | Freelance: Playwright scrapers and n8n workflows | 0 | |
| P-21 | Work setup: team, manager, reference | 0 | B-020 |

### A: Architecture
| ID | Topic | Level | Note |
|---|---|---|---|
| A-01 | Multi-city catalogue (from City Online Mart) | 0 | Buggcy: 45-minute walkthrough |
| A-02 | A promo and discount engine | 0 | |
| A-03 | A notifications service | 0 | |
| A-04 | Authentication and authorisation design | 0 | |
| A-05 | Caching and rate limiting | 0 | |
| A-06 | Queues and background jobs | 0 | |
| A-07 | Database design for a marketplace, from requirements | 0 | |
| A-08 | Scaling basics: stateless services, read replicas, horizontal scaling | 0 | |
| A-09 | REST vs GraphQL, monolith vs services | 0 | |

### C: Communication
| ID | Topic | Level | Note |
|---|---|---|---|
| C-01 | Two-minute spoken introduction | 0 | Softonoma, Buggcy (B-034, B-035) |
| C-02 | Explaining a project in five minutes | 0 | |
| C-03 | "How do you use AI in your workflow?" | 0 | Draft in `job-search/softonoma.md`; Hasnain's cautions in `job-search/wamo-labs.md` |
| C-04 | Salary, notice period, why leaving | 0 | See `job-search/timeline-and-compensation.md` |
| C-05 | Behavioural stories: a hard bug, a disagreement, a mistake, a strength and a weakness | 0 | |
| C-06 | Spoken English, weekly practice | 0 | |
