# Applications

Last updated: 2026-12-05

One row per application. For each one, the exact PDF that was sent is kept in `submitted-cvs/` and never edited. Name: `<company>_<yyyy-mm-dd>_<variant>_<commit>.pdf`, where the commit is the repo commit the CV was built from. This table answers "which CV did company X get, and what did it claim?"

## Rules
1. Before sending a CV, note the variant and the commit (`git log -1 --format=%h -- cv/content.json cv/variants`).
2. After sending, copy the exact file into `submitted-cvs/`, add a row below, and give the company its own note (`job-search/<company>.md`) with the claims made and a prep list.
3. A different CV for a different job (for example backend only) is a new variant file in `cv/variants/`, never an edit of the one already sent.
4. Compare a rebuild with an archived copy by its text, not by its bytes: the PDF embeds a creation time, so every rebuild differs byte for byte.
5. A claim must be on the CV and in the note, so the interview prep covers it.
6. Each company gets its own salary figure. Write it in the `Salary told` column the moment it is entered or said, so the number is the same if they call. The user's floor (160,000 PKR a month) is never told to anyone.

## Table
| Company | Role | Sent | Variant | CV copy | Note | Status | Follow up | Salary told |
|---|---|---|---|---|---|---|---|---|
| U Devs | Full Stack Engineer (remote, USD) | 2026-11-26 | `mern` at `dd64d3a` | `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `udevs.md` | Sent by email | 2026-12-03 | none |
| WAMO Labs | Software Engineer, by referral (Hasnain Shehzad) | 2026-11-26 (the user said "for now"; time not recorded) | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `wamo-labs.md` | Sent to Hasnain. If he asks for a lighter version, send the `wamo-labs` variant (built, not yet sent). **Onsite coding assessment taken 2026-12-05; result expected 2026-12-06** | 2026-12-06 (result) | none |
| Cogent Labs | Full Stack Engineer (on-site, Township Lahore; Python/Django) | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `cogent-labs.md` | Applied through the job page (28 months, expected 170,000). Required Python/Django is a gap | 2026-12-03 | 170,000 PKR a month (form, 2026-11-26) |
| Broadstone Technologies | Software Engineer (Full Stack), on-site Lahore | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `broadstone.md` | Applied through a Google Form (experience option 1-2 years, CGPA 3.27) | 2026-12-03 | none |
| Softonoma | Full Stack Developer (on-site Johar Town, Lahore) | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `softonoma.md` | Submitted through a Google Form with the CV uploaded. English is mandatory | 2026-12-03 | 180,000 PKR a month (form, 2026-11-26; current 130,000) |
| Buggcy | Mid-Level MERN Stack Developer (hybrid / on-site, Park View City, Lahore) | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `buggcy.md` | Submitted through the careers page form (reference APP-9333514A, review in 3 to 5 business days). English is mandatory | 2026-12-03 | 170,000-190,000 PKR a month (form range, 2026-11-26; current 130,000) |
| CacheLogic | Software Engineer (onsite, Lahore; 1-3 or 2-4 years) | 2026-11-26 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `cachelogic.md` | Submitted through the Cheesyhire form (no reference number). Page said they will reply soon | 2026-12-03 | 170,000 PKR a month (form, 2026-11-26; current 130,000) |
| Mammoth-AI | Full Stack Engineer (on-site, Lahore; asks 3-5 years) | 2026-11-27 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `mammoth-ai.md` | Applied through Taraki (step 1 seen; 14-day notice). Experience bar and AWS, Docker, Redis gaps | 2026-12-04 | 170,000 PKR a month (form, 2026-11-27; current 130,000) |
| HR Navigator (Belgian HR-tech startup) | Junior to Mid-Level Full Stack Developer, Web & Mobile (on-site, Model Town, Lahore; 2-4 years; 170K-220K) | 2026-11-27 | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `navigator-hr.md` | Applied through the careers page (notice entered as 10 days). Asks 1+ year of React Native | 2026-12-04 | 190,000 PKR a month (form, 2026-11-27; current 130,000) |
| Devfied | MERN Stack Developer (on-site, Lahore; 2+ years) | 2026-11-27 (time not recorded) | `mern` at `dd64d3a` | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | `devfied.md` | Sent by email to `hr@devfied.com` (Gmail draft checked from a screenshot: 124K attachment). Agile, AWS and Docker not claimed | 2026-12-04 | none |
| Muzaffar (previous project manager) | a person, not a company: shared the CV, purpose not recorded | date not recorded | `mern` at `dd64d3a` (user, 2026-11-26) | same file as U Devs: `submitted-cvs/udevs_2026-11-26_mern_dd64d3a.pdf` | none | Shared | | none |
