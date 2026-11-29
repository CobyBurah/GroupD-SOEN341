# Sprint 4 Acceptance Verification — Job Search and Listings

- **Tester:** Nour Belkacemi (NourBelka)
- **Date:** November 29, 2026
- **Tracking issue:** #208
- **Tested revision:** `36e8484`
- **Environment:** Chromium, production Next.js build, team Supabase project

## Acceptance test results

| Test | Observed results | Status |
|---|---|---|
| #70 — Keyword search | Matching jobs were displayed in newest-first order. Keywords were preserved in the search bar, searches were case-insensitive, and employment-type searches using "full time" worked correctly. | PASS |
| #71 — No search results | A nonexistent keyword displayed the expected empty-state message. Selecting "See all jobs" restored the job listings. | PASS |
| #72 — Available job listings | Eligible postings matched the Supabase records and were displayed in newest-first order. Deleted, archived and expired postings were excluded. | PASS |
| #99 — Combined filters | Keyword, location, category, employment-type and workplace-type filters worked together. Removing individual filters and resetting all filters updated the results correctly. | PASS |
| #100 — Pagination and job details | Each page displayed a maximum of 10 postings. Pagination and page refresh worked correctly. Job details displayed the expected information, and invalid or deleted job IDs returned an appropriate unavailable response. | PASS |

## Test fixtures

Existing QA postings were reused for the combined-filter acceptance test (#99).

| Job posting | Fixture ID |
|---|---|
| AT Frontend Developer (edited) | `b681b332-9b65-4d75-ba17-67bb4d12e7ee` |
| AT Backend | `45c694e7-26f4-45fb-b193-e72d8433d20b` |
| AT Designer | `b660e021-b1b8-44e8-9a8a-bc79c63c5df7` |

Searching for "AT Acme" returned all three controlled postings.
Combining Montreal, Software Development, Full time and Hybrid
returned only the expected Frontend posting.

## Automated regression coverage

- `tests/browser/job-navigation.spec.mjs`
- `tests/browser/job-pagination-boundaries.spec.mjs`
- `tests/browser/job-search.spec.mjs`
- `tests/job-filtering.test.mjs`
- `tests/job-navigation.test.mjs`
- `tests/jobs.test.mjs`
- `tests/job-search.test.mjs`

## CI evidence

The following workflows were recorded as successful for the
tested main revision:

- [Unit tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494854)
- [E2E tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494784)

## Defect discovered

During the keyword search acceptance test, searches containing
hyphenated employment types ("full-time" and "part-time")
did not return the expected results.

The issue was documented in [#252](https://github.com/CobyBurah/GroupD-SOEN341/issues/252)
with reproduction steps, root cause and acceptance criteria.

The defect was subsequently resolved through
[PR #257](https://github.com/CobyBurah/GroupD-SOEN341/pull/257),
which added unit and browser regression coverage.

Post-fix manual verification remains to be recorded.

## Manual verification evidence

- [#70 — Keyword search](https://github.com/CobyBurah/GroupD-SOEN341/issues/70#issuecomment-7260796924)
- [#71 — No search results](https://github.com/CobyBurah/GroupD-SOEN341/issues/71#issuecomment-7260818941)
- [#72 — Available listings](https://github.com/CobyBurah/GroupD-SOEN341/issues/72#issuecomment-7260862287)
- [#99 — Combined filters](https://github.com/CobyBurah/GroupD-SOEN341/issues/99#issuecomment-7261131202)
- [#100 — Pagination and job details](https://github.com/CobyBurah/GroupD-SOEN341/issues/100#issuecomment-7261201939)

## Conclusion

All five original acceptance tests passed.
One additional defect was identified, reported and subsequently fixed.

Verification tracking issue #208 is closed.

Evidence consists of written acceptance-test results and linked
workflow records. 