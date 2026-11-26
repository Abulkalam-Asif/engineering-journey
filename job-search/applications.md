# Applications

Last updated: 2026-11-26

One row per application. For each one, the exact PDF that was sent is kept in `submitted-cvs/` and never edited. Name: `<company>_<yyyy-mm-dd>_<variant>_<commit>.pdf`, where the commit is the repo commit the CV was built from. This table answers "which CV did company X get, and what did it claim?"

## Rules
1. Before sending a CV, note the variant and the commit (`git log -1 --format=%h -- cv/content.json cv/variants`).
2. After sending, copy the exact file into `submitted-cvs/`, add a row below, and give the company its own note (`job-search/<company>.md`) with the claims made and a prep list.
3. A different CV for a different job (for example backend only) is a new variant file in `cv/variants/`, never an edit of the one already sent.
4. Compare a rebuild with an archived copy by its text, not by its bytes: the PDF embeds a creation time, so every rebuild differs byte for byte.
5. A claim must be on the CV and in the note, so the interview prep covers it.

## Table
| Company | Role | Sent | Variant | CV copy | Note | Status | Follow up |
|---|---|---|---|---|---|---|---|
| U Devs | Full Stack Engineer (remote, USD) | 2026-11-26 | `mern` at `dd64d3a` | `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `udevs.md` | Sent by email | 2026-12-03 |
| WAMO Labs | Software Engineer, by referral (Hasnain Shehzad) | 2026-11-26 (the user said "for now"; time not recorded) | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `wamo-labs.md` | Sent to Hasnain. If he asks for a lighter version, send the `wamo-labs` variant (built, not yet sent) | |
| Cogent Labs | Full Stack Engineer (on-site, Township Lahore; Python/Django) | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `cogent-labs.md` | Applied through the job page (28 months, expected 170,000). Required Python/Django is a gap | 2026-12-03 |
| Broadstone Technologies | Software Engineer (Full Stack), on-site Lahore | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `broadstone.md` | Applied through a Google Form (experience option 1-2 years, CGPA 3.27) | 2026-12-03 |
| Muzaffar (previous project manager) | a person, not a company: shared the CV, purpose not recorded | date not recorded | `mern` at `dd64d3a` (user, 2026-11-26) | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | none | Shared | |
