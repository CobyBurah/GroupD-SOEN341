# Sprint 4 application acceptance results

Prepared for [#209](https://github.com/CobyBurah/GroupD-SOEN341/issues/209) by Parsa Morshedlou with Codex assistance on November 29, 2026. Codex drove Chromium and the authenticated database checks; this record does not claim a separate human manual test session.

**Result:** all six acceptance scenarios passed on main revision [`ec830461`](https://github.com/CobyBurah/GroupD-SOEN341/commit/ec830461dbbce94dd1f8161deaa0f35e7d8bd44e). The production Next.js build ran at `http://127.0.0.1:32129` against the team's real Supabase project (`qgmkgmzchregytvtkdum.supabase.co`). This is the main revision available at execution, not a claim about future changes before submission.

## Live results

| Test | Observed result |
|---|---|
| [#101](https://github.com/CobyBurah/GroupD-SOEN341/issues/101) | Saved a posting from Jobs. Its selected heart survived reload; Favourites retained it after logout/login. Seeker B had an empty list. A duplicate authenticated insert was rejected and the original row remained unique. |
| [#102](https://github.com/CobyBurah/GroupD-SOEN341/issues/102) | Saved two postings, removed one from Jobs and the other from Favourites, and observed the empty state. Both original postings remained available. Recruiter UI refused Favourites; recruiter and anonymous database writes were rejected. A follow-up with two existing owner favourites confirmed the owner sees both rows while recruiter and anonymous sessions each see zero. |
| [#103](https://github.com/CobyBurah/GroupD-SOEN341/issues/103) | Uploaded a readable synthetic PDF and submitted it through the form. The success message and database showed one application with the chosen resume and initial Applied status. It survived reload and logout/login. The owning recruiter saw it and downloaded a PDF with the same SHA-256 hash as the submitted fixture. |
| [#104](https://github.com/CobyBurah/GroupD-SOEN341/issues/104) | A seeker without resumes saw upload guidance and a Manage resumes link. The applied UI offered no second Submit button. Authenticated inserts for a duplicate application, a removed posting and another seeker's resume were rejected; no partial rows appeared. |
| [#105](https://github.com/CobyBurah/GroupD-SOEN341/issues/105) | Used the owning recruiter's UI to set Under Review, Interview, Offered and Rejected on separate applications. The seeker saw all five statuses and each matching filter. Submission history displayed Applied, Under Review, Interview oldest first. Saving Interview again did not add history. |
| [#106](https://github.com/CobyBurah/GroupD-SOEN341/issues/106) | Seeker A, seeker B and an unrelated recruiter could not read or change each other's applications/history. The seeker could not forge a status or insert history directly. Removing an applied-to test posting retained its Under Review history. Cancelling withdrawal preserved the application; confirming removed it, and reapplying to the active posting created a new application. |

The initial harness used an abbreviated resume-link label and expected a redirect without `?notice=deleted`. Those checks were corrected to the observed UI; the remaining steps passed on follow-up. No application code changes were needed. The original Applied assertion was observed before the later status transitions. See the per-check notes in [machine-readable results](results.json).

## Evidence and fixtures

- [Saved favourite after re-login](101-favourites.png)
- [Owning recruiter's application and submitted resume](103-recruiter.png)
- [Missing-resume guidance](104-missing-resume.png)
- [All five statuses and expanded history](105-five-statuses.png)
- [Removed-posting history](106-removed-history.png)
- [Fixture IDs, browser version and result timestamps](results.json)
- [Automated results and main workflow links](automated-results.json)
- [Favourites privacy follow-up with a populated owner account](favourites-privacy-followup.json)

Five newly created, clearly named demo accounts cover two seekers, two recruiters and one dual-role user. Only the dedicated fixtures listed in `results.json` were changed. Test resumes contain fictional information. Credentials and environment files remain outside version control. Demo accounts and clearly labelled postings are retained for #206; Eldar's #203 cleanup should preserve those fixtures until the demonstration is finished. Two disposable postings were removed through the recruiter UI to verify history and rejection behavior.

## Supporting automated checks

- `npm test`: **147 passed** on this main revision.
- `npm run build:test` and `npm run build`: passed.
- `npm run test:browser -- tests/browser/applications.spec.mjs tests/browser/job-applied-status.spec.mjs tests/browser/favourites.spec.mjs tests/browser/job-deadline.spec.mjs`: **8 passed** against the local synthetic backend.
- Main's Lint, Typecheck, Unit tests, Build, E2E, Dependency audit and CodeQL workflows succeeded. Their exact run links are in `automated-results.json`. Database/PR workflows use their own event and path filters; a missing run is not described as a passed run.

Re-run affected cases if application code, policies or migrations change before the final submission. Noah approved and merged PR #258 on November 29. The additional favourites positive-control record is included with the personal-deliverables follow-up for review.
