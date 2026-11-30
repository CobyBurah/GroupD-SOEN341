# Sprint 4 Acceptance Verification — Recruiter Dashboard and Posting Management

- **Tester:** Sabrina Marsillo (sm3339)
- **Date:** November 29, 2026
- **Tracking issue:** #210
- **Tested revision:** `36e8484`
- **Environment:** Chrome, local Next.js dev server, team Supabase project

## Acceptance test results

| Test | Observed results | Status |
|---|---|---|
| #96 — Publish and edit an owned job | Submitting the empty form showed "This field is required." on the required fields. Publishing "Sales Associate" with a location chosen from the suggestions showed "Posting published." The edit form opened prefilled, and changing the title to "Senior Sales Associate" showed "Posting updated." A job seeker saw the updated posting on Browse jobs. | PASS |
| #97 — Confirm deletion and enforce posting ownership | Opening the recruiter's edit URL while signed out redirected to the login page; as a job seeker it redirected to the home page; as a second recruiter it showed "Posting unavailable". "Cancel and keep posting" kept the posting. Deleting with the confirmation box ticked showed "Posting deleted from active listings." and removed it from the recruiter's list and from Browse jobs. | PASS |
| #98 — Review received applications and submitted resumes | A job seeker applied with an uploaded PDF. The recruiter's applications page listed the applicant with the submission date, and "View submitted resume" opened the same PDF. Changing the status to Under Review showed "Status updated to Under Review."; the job seeker saw the new status and received a notification. | PASS |
| #148 — Filter applications by status | With 2 applications, filtering by Applied showed "Showing 1 of 2 applications" with only the matching applicant. Filtering by Rejected showed "No applications match these filters" with a show-all link. A status update made in the filtered view showed its confirmation and was saved. | PASS |
| #149 — Filter by date and return to all applications | A From/To range of today listed both applications; a range in the previous month showed "No applications match these filters." "Show all applications" returned to "2 applications" with every filter field cleared. | PASS |
| #161 — Archive a posting | "Archive posting" showed "Posting archived. It no longer appears in job search or accepts applications." The posting moved to "Archived postings" with "2 applications received" and no Edit link. | PASS |
| #162 — Archived postings are closed to job seekers | The archived posting no longer appeared on Browse jobs. The applicant still saw it on My applications with "This posting is closed to new applications." The recruiter could still update an applicant's status ("Status updated to Offered."). | PASS |
| #163 — Restore a posting | "Restore posting" showed "Posting restored to active listings." The posting returned to the active list with its Edit link, and job seekers could find it again. | PASS |

## Test fixtures

| Fixture | Use |
|---|---|
| "Senior Sales Associate" (Maison Halo) | Publish, edit, applications, filters, archive and restore (#96, #98, #148, #149, #161–#163). Kept for the demo. |
| "Stock Room Assistant" | Created only for the deletion test and deleted (#97) |
| One QA recruiter, a second recruiter and two QA job seekers | Ownership checks and applications |

## Automated regression coverage

- `tests/browser/recruiter.spec.mjs`
- `tests/browser/job-archive.spec.mjs`
- `tests/browser/submitted-resumes.spec.mjs`
- `tests/browser/application-filters.spec.mjs` (added in PR #264)
- `tests/recruiter.test.mjs`
- `tests/application-review.test.mjs`
- `tests/application-filters.test.mjs`
- `tests/job-archive.test.mjs`

## CI evidence

The following workflows were recorded as successful for the
tested main revision:

- [Unit tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494854)
- [E2E tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494784)

## Defects

No defects were found. All eight acceptance tests passed on the tested revision.
