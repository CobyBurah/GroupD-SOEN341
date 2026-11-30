# Sprint 4 Individual Contribution Log

**Team member:** Sabrina Marsillo

**GitHub username:** sm3339

**Project:** CareerConnect — GroupD-SOEN341

**Sprint:** 4, November 17 to December 7, 2026

**Updated:** November 30, 2026

## Contributions and time spent

| Date | Activity | Contribution | Estimated time spent | Evidence |
|---|---|---|---|---|
| Nov 19, Nov 27 | Sprint 4 meeting minutes | Attended the two Sprint 4 meetings: on November 19 we went over the Sprint 4 guidelines, reviewed each feature and task and assigned the Sprint 4 work; on November 27 we validated the progress of everyone's tasks and identified what still needed to be started. | 1h 15min | [#205](https://github.com/CobyBurah/GroupD-SOEN341/issues/205) |
| Nov 29 | Feature 4 verification | Set up the app locally against the team Supabase project and re-ran the eight recruiter dashboard and posting management acceptance tests: publish and edit, deletion and ownership, reviewing applications and submitted resumes, status and date filters, archive, archived postings closed to job seekers, and restore. Recorded a PASS result on each test issue. | 1h 30 min | [#210](https://github.com/CobyBurah/GroupD-SOEN341/issues/210); #96, #97, #98, #148, #149, #161, #162, #163 |
| Nov 29 | Verification wrap-up | Confirmed the Unit tests and E2E workflows were green on main at the tested revision, posted the summary on #210, checked off its tasks and closed it. | 20 min | [#210](https://github.com/CobyBurah/GroupD-SOEN341/issues/210) |
| Nov 29 | E2E tests for recruiter application filters | Added Playwright browser tests for US-19, which previously only had unit tests: status filter, date range, combined filters, empty results, "Show all applications", reversed and invalid dates, and access control. Added a `seedApplication` helper to the test fixture. Ran the tests locally (3 passed) and opened a pull request. | 1h 15min | [PR #264](https://github.com/CobyBurah/GroupD-SOEN341/pull/264); #148, #149 |
| Nov 30 | Sprint 4 meeting minutes | Wrote the minutes for the November 19 and November 27 meetings (attendance, discussions, decisions and action items with statuses matching the repository) and opened a pull request. | 1h 30min | [PR #266](https://github.com/CobyBurah/GroupD-SOEN341/pull/266); [#205](https://github.com/CobyBurah/GroupD-SOEN341/issues/205) |
| Nov 30 | Feature 4 acceptance test | Wrote the Sprint 4 acceptance verification record for the recruiter feature: tested revision and environment, observed results and status for all eight acceptance tests, test fixtures, automated regression coverage and CI evidence. | 20 min | `docs/recruiter/acceptance.md`; [#210](https://github.com/CobyBurah/GroupD-SOEN341/issues/210) |
| Nov 30 | Sprint 4 documentation | Prepared this contribution log and the AI usage report. | 30 min | [#219](https://github.com/CobyBurah/GroupD-SOEN341/issues/219) |

**Total estimated time:** 6h40 min

## Issues owned

| Issue | Responsibility | Status |
|---|---|---|
| [#210](https://github.com/CobyBurah/GroupD-SOEN341/issues/210) | Feature 4 verification: recruiter dashboard and posting management | Closed — all 8 acceptance tests PASS |
| [#205](https://github.com/CobyBurah/GroupD-SOEN341/issues/205) | Sprint 4 meeting minutes | In review — PR #266 |
| [#219](https://github.com/CobyBurah/GroupD-SOEN341/issues/219) | Individual contribution and AI usage logs | Pending submission |

## Pull requests authored

| PR | Change | Status |
|---|---|---|
| [#264](https://github.com/CobyBurah/GroupD-SOEN341/pull/264) | Tests for recruiter application filters (AT-US19-01, AT-US19-02) and a fixture helper. | awaiting review |
| [#266](https://github.com/CobyBurah/GroupD-SOEN341/pull/266) | Sprint 4 meeting minutes (November 19 and November 27). | awaiting review |
| Pending | Sprint 4 contribution log and AI usage report. | Pending |

## Validation and AI assistance

I used AI (Claude) during Sprint 4 for step-by-step guidance on the verification process and GitHub workflow, for drafting the E2E test and the issue comments, and for turning my meeting notes into formatted minutes. I reviewed and adjusted everything before committing or posting it.

The Feature 4 acceptance tests were re-run by hand on main (`36e8484`) using Chrome, a local Next.js dev server and the team Supabase project. All eight tests were recorded as PASS on their issues. The AI initially predicted a bug where a status update in a filtered view would hide its confirmation; my live test showed the app works correctly, so no bug was filed and that part of the test was removed.

The new E2E tests were validated by running them locally with Playwright (3 passed) and through the team's CI checks on PR #264.
