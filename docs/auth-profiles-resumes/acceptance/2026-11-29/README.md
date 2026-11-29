# Issue #207: Sprint 4 verification of Feature 1 (authentication, profiles and resumes)

Date: November 29, 2026. Executor: Coby (Claude Code-assisted).
Tested main revision: `36e848436edee8512f8e58377965054bbe9c48c0`.

**Result: all 11 acceptance tests (#85–#95) PASS against the real team Supabase project. Automated suites are green. No defects were found, so no bug issues were opened.**

## Automated suites

| Check | Result | Evidence |
|---|---|---|
| Unit tests (`npm test`, all `tests/*.test.mjs`, including `passwords`, `resumes`, `dual-roles` and `resume-account-cleanup`) | 147 passed, 0 failed | [unit-results.txt](unit-results.txt) |
| Chromium browser specs `password-reset.spec.mjs` and `resumes.spec.mjs` (fixture build) | 5 passed, 0 failed | [browser-suites.txt](browser-suites.txt) |
| Main Unit tests workflow | Success at `36e8484` | [GitHub run](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494854) |
| Main E2E tests workflow | Success at `36e8484` | [GitHub run](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494784) |

## Live environment

- Application: normal production build (`npm run build`, Next.js 16.4.6) served at `http://localhost:3000`. It used the real team Supabase project `qgmkgmzchregytvtkdum.supabase.co`, with no fixture API. See the [build log](live/build-results.txt).
- Browser: Playwright 1.64.1 Chromium (headless), with a separate browser context for each account. Node 24.13.0.
- Accounts were created through the real `/signup` page. Only the publishable key and each user's own session were used, so RLS applied to every request. No service-role key was used, no migration was applied, and no team data outside the fixtures below was changed.
- Passwords, session cookies and recovery links were kept in a private temporary file outside the repository. The email address of seeker A is a personal test inbox and is redacted everywhere: it appears in screenshots as `<personal-test-inbox>`.
- Supabase "Confirm email" is **off** on the project, so signup signs the user in immediately and no confirmation email is sent.

### Fixtures (for the #203 cleanup)

| Label | ID | Notes |
|---|---|---|
| seeker A (job seeker) | `1fb3ef3e-82d7-4871-8772-5ad92e9023e5` | Personal test inbox. Name reset to `QA-S4-207 Seeker A` after the run. |
| seeker B (job seeker) | `5867eaa9-b4a8-411b-80b6-04916dfdc694` | `qa-s4-207-20261129-seeker-b@example.com` |
| recruiter 1 | `b1ef52b4-52b4-4a06-942f-270c04b6bdd7` | `qa-s4-207-20261129-recruiter-1@example.com` |
| recruiter 2 | `5cf67c0a-b6cb-4e8e-bf5b-e01435f444a9` | `qa-s4-207-20261129-recruiter-2@example.com` |
| A's resumes | `7e6ab87d-…b011` (second.pdf), `3f40612e-…dafd` (third.pdf), `a8f576cd-…2496` (resume.docx) | Synthetic `qa-s4-207-*` files |
| Posting by recruiter 1 | `52c90bf4-3689-48c5-b650-931d50c1059e` | `QA-S4-207 Resume Access` |
| A's application | `09f95a2c-747b-4f74-834f-746724fb1183` | Submitted with second.pdf |

The #94 resume (`fea126e2-…`) was deleted by the test itself. Full IDs are in [results.json](live/results.json).

All resume files were generated for this run: readable text PDFs, a DOCX that mammoth can parse, a .txt, a 0-byte PDF, a text file renamed .pdf, and a PDF over 5 MB.

## Results

| Acceptance test | Observed result | Status |
|---|---|---|
| [#85](https://github.com/CobyBurah/GroupD-SOEN341/issues/85) Reset with the real recovery email | The recovery email arrived in the real inbox. Its link, opened in the browser that requested it, went verify → `/auth/callback` (with code) → `/reset-password` and showed "Choose a new password". After a matching 22-character password was set, the browser went to `/dashboard`. After logout, the old password went to `/error` and the new password went to `/dashboard`. | **PASS** |
| [#86](https://github.com/CobyBurah/GroupD-SOEN341/issues/86) Invalid recovery links and password input | A malformed email showed "Enter a valid email address." `/reset-password` with no session showed "Reset link expired" and no form. A tampered code or token hash, and a re-opened used link, all went to `/forgot-password?error=expired` with no form. In a valid recovery session, a 7-character password and a mismatched confirmation were each rejected, and the old password still worked. External `next` values (`https://evil.example`, `//evil.example`, `/\evil.example`, `https:evil.example`) on `/auth/callback` and `/auth/confirm` all stayed on the app. | **PASS** |
| [#87](https://github.com/CobyBurah/GroupD-SOEN341/issues/87) Register a new job seeker | `/signup` signed the user in and went to `/`. There is exactly one profile row, with the submitted name and the `job_seeker` role. Login after logout went to `/dashboard`. `/dashboard`, `/profile`, `/resumes` and `/applications` were all reachable. | **PASS** |
| [#88](https://github.com/CobyBurah/GroupD-SOEN341/issues/88) Invalid and duplicate registration | A blank name, a malformed email, a 7-character password and a mismatched confirmation (submitted with client validation bypassed) each showed a specific message. None created an account or a session. Re-registering A's email showed Supabase's response "User already registered". The duplicate's password does not sign in, and A's name and password are unchanged. | **PASS** |
| [#89](https://github.com/CobyBurah/GroupD-SOEN341/issues/89) Valid and invalid credentials | Valid credentials set a session, went to `/dashboard`, and `/profile` showed A's name. A wrong password and an unknown email each went to `/error` ("Sorry, something went wrong. Please check your details and try again.") with no auth cookie, and `/profile` then redirected to `/login`. | **PASS** |
| [#90](https://github.com/CobyBurah/GroupD-SOEN341/issues/90) Logout removes access | After logout, `/profile` and `/applications` redirect to `/login` on navigation and on reload. Browser Back stays on `/login`, and none of A's data is visible. In a fresh signed-out context, `/recruiter` redirects to `/login`. | **PASS** |
| [#91](https://github.com/CobyBurah/GroupD-SOEN341/issues/91) Save the profile and keep it across sessions | "Acceptance Seeker A" / "QA Analyst" / "Montreal" / "Sprint 2 acceptance profile" were saved ("Profile updated.") and stayed after reload and after logout and login. `/profile` lists each resume with its size, for example `qa-s4-207-resume.docx — 1.1 KB`. | **PASS** |
| [#92](https://github.com/CobyBurah/GroupD-SOEN341/issues/92) Invalid profile values and another user's profile | A blank name was rejected in the UI. 121-, 101- and 2001-character values were rejected by the server action (with `maxlength` removed) and by authenticated REST (`23514` check constraint). B's update and delete of A's row each changed 0 rows. A's values were intact after signing back in. | **PASS** |
| [#93](https://github.com/CobyBurah/GroupD-SOEN341/issues/93) Upload and view several resumes | Two PDFs and one DOCX produced "Uploaded 3 resumes." Names and sizes are correct (753 B, 753 B, 1.1 KB). Each download returned 200 with a SHA-256 identical to the source file. The files are still listed after reloading `/resumes` and `/profile`. | **PASS** |
| [#94](https://github.com/CobyBurah/GroupD-SOEN341/issues/94) Replace, rename and delete | The rename to "QA Resume" stayed after reload. Replacing the file kept the same record ID, the size went from 754 to 844 B, the download serves the replacement's bytes, and the old object was removed. Cancelling the delete kept the record. Confirming the delete removed it from `/resumes`, `/profile`, the table and storage. | **PASS** |
| [#95](https://github.com/CobyBurah/GroupD-SOEN341/issues/95) Invalid uploads and unauthorized access | Uploading the .txt, the 0-byte PDF, the renamed text file and the PDF over 5 MB each showed a specific error and created no record. B could not view, read, rename, delete, sign, download, overwrite or remove A's resume, and A's file and name were unchanged. Recruiter 2 sees "Only job seekers can manage resumes." and their REST insert was rejected (`42501`). Recruiter 1, the posting owner, downloaded exactly the resume A submitted to their posting, and got 404 or denied for A's personal resumes. Recruiter 2 got 404 or denied for that submitted resume. | **PASS** |

Screenshots are in [live/](live/) and the timestamped log is in [execution-log.txt](live/execution-log.txt).

## Notes on the run

- **#85 took three recovery emails.** For the first two links, Supabase returned `error_code=otp_expired` on the very first request from the test browser: the redirect chain showed no `code` reaching `/auth/callback`. That was 45 seconds after the email was sent for the second link. So the one-time token had already been used before the test browser opened it, most likely by the mail client's link preview or scanner. The app handled it correctly by showing "That reset link is invalid or has expired." The third link, copied without being previewed, completed the flow above. This is an environment effect, not an app defect.
- Two harness errors were fixed during the run, with no app changes. An ambiguous "Replace" selector stopped the first #94 attempt, and its leftover record was deleted before the rerun. A navigation race sent one reset form empty, so no email was sent.

## Observations (not failures)

These do not contradict any acceptance criterion. They are recorded for the team to decide on:

1. An authenticated REST call can set a user's **own** `full_name` to an empty string. The UI and server action reject a blank name, but the database only enforces the length limits.
2. A recruiter can upload an object into their own folder of the `resumes` storage bucket through the storage API. The database rejects the resume record, so nothing appears or can be managed in the app.
3. Re-registering an existing email shows "User already registered", which reveals that the account exists. The password-reset form deliberately does not.
4. A failed login goes to the generic `/error` page instead of showing an inline message on `/login`.

## Scope

This verifies the main revision above. Rerun it if the authentication, profile or resume code, or their policies, change before the Sprint 4 deadline.
