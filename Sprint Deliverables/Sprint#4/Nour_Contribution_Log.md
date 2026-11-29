# Sprint 4 Individual Contribution Log

**Team member:** Nour Belkacemi

**GitHub username:** NourBelka

**Project:** CareerConnect — GroupD-SOEN341

**Sprint:** 4, November 17 to December 7, 2026

**Updated:** November 29, 2026

## Contributions and time spent

| Date | Activity | Contribution | Estimated time spent | Evidence |
|---|---|---|---|---|
| Nov 22 | Job search normalization and escaping | Fixed surrounding and repeated whitespace, literal special-character matching, partial multi-word keyword searches and location matching while preserving existing filters and pagination. | 1h 30min | [#198](https://github.com/CobyBurah/GroupD-SOEN341/issues/198); [PR #245](https://github.com/CobyBurah/GroupD-SOEN341/pull/245) |
| Nov 22 | Search regression testing | Added and updated unit and Playwright tests to cover the new search behavior and ensure existing filters, pagination and navigation continued to work correctly. Manually verified acceptance test #199. | 30 min | [#199](https://github.com/CobyBurah/GroupD-SOEN341/issues/199); [PR #245](https://github.com/CobyBurah/GroupD-SOEN341/pull/245) |
| Nov 29 | Feature 2 verification | Re-ran the five job search and listing acceptance tests, covering keyword search, empty results, available postings, combined filters, pagination and job details. Recorded the results on GitHub. | 1h | [#208](https://github.com/CobyBurah/GroupD-SOEN341/issues/208); #70, #71, #72, #99, #100 |
| Nov 29 | Employment-type search bug investigation | Identified and investigated inconsistent search results for hyphenated employment types. Documented the root cause, reproduction steps, expected behavior and acceptance criteria in a new bug issue. | 30 min | [#252](https://github.com/CobyBurah/GroupD-SOEN341/issues/252) |
| Nov 29 | Feature 5 verification | Re-ran the application activity summary and chart acceptance tests, covering application counts, status filters, empty states, time ranges, chart grouping, tooltips and responsiveness. | 40 min | [#212](https://github.com/CobyBurah/GroupD-SOEN341/issues/212); #141, #142 |
| Nov 29 | Sprint 4 documentation | Prepared written acceptance-test results for job search and analytics, the individual contribution log and the AI usage report. | 30 min | [#216](https://github.com/CobyBurah/GroupD-SOEN341/issues/216) |

**Total estimated time:** 4h 40min

## Issues owned

| Issue | Responsibility | Status |
|---|---|---|
| #198 | Search normalization and special-character handling | Closed |
| #199 | Search acceptance test | Closed — PASS |
| #208 | Feature 2 verification: job search and listings | Closed |
| #212 | Feature 5 verification: analytics dashboard | Closed |
| #252 | Hyphenated employment-type search bug investigation | Closed — resolved through PR #257 |
| #216 | Individual contribution and AI usage logs | Pending submission |

## Pull requests authored

| PR | Change | Status |
|---|---|---|
| [#245](https://github.com/CobyBurah/GroupD-SOEN341/pull/245) | Job search normalization, escaping, multi-word searches, location matching and regression tests. | Merged |
| Pending | Sprint 4 contribution log, AI usage report and acceptance-test documentation. | Pending |

## Validation and AI assistance

I used AI during Sprint 4 mainly for implementation support, debugging and regression testing. I reviewed and adjusted the suggestions to preserve the project's existing functionality.

The job search improvements were validated through unit tests, Playwright tests and manual acceptance testing.

The Sprint 4 acceptance tests for Features 2 and 5 were re-run on main (`36e8484`) using Chromium, a production Next.js build and the team Supabase project. All seven original acceptance tests were recorded as PASS. An additional search defect was identified and documented separately in issue #252.
