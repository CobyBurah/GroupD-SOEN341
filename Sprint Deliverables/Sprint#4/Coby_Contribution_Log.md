# Sprint 4 Individual Contribution Log

**Team member:** Coby Burah

**GitHub username:** CobyBurah

**Project:** CareerConnect — GroupD-SOEN341

**Sprint:** 4

## Contributions and time spent

| Activity | Contribution | Estimated time spent | Evidence |
|---|---|---|---|
| Code review on `main` | Turned on branch protection for `main` as the repository owner. Every PR now needs one approving review from someone else, stale approvals are dismissed when new commits are pushed, all review conversations have to be resolved, and 8 CI checks must pass before merging (ESLint, TypeScript, unit tests, build, Playwright, `npm audit`, CodeQL and the PR check). The planned setup script wasn't in the repo, so I applied the rule directly through the GitHub API. Also added the user story and enhancement issue templates to complete the team's template set. | ~30 mins | [Issue #193](https://github.com/CobyBurah/GroupD-SOEN341/issues/193); [Branch protection comment](https://github.com/CobyBurah/GroupD-SOEN341/issues/193#issuecomment-7258842920); [PR #247](https://github.com/CobyBurah/GroupD-SOEN341/pull/247); [Commit 07146aa](https://github.com/CobyBurah/GroupD-SOEN341/commit/07146aaab109ecebd4211aeec78e51d68f4f94b7) |
| Leaked password protection | Tried to enable Supabase's leaked password protection, but it's only available on the Pro plan and our project is on the Free plan. As a fix, I raised Supabase Auth's minimum password length from 6 to 8 to match the app. Before this, someone could set a 6-character password by calling the Auth API directly. Re-ran the security advisor and documented the result in `docs/quality/static-analysis.md`, including why each of the 9 `SECURITY DEFINER` functions is safe for signed-in users to call. | ~30 mins | [Issue #194](https://github.com/CobyBurah/GroupD-SOEN341/issues/194); [PR #248](https://github.com/CobyBurah/GroupD-SOEN341/pull/248); [Commit 23208cd](https://github.com/CobyBurah/GroupD-SOEN341/commit/23208cd2c3f3d8bb243ff7530938ae783f8eec47) |
| Feature 1 verification (authentication, profiles and resumes) | Re-ran all 11 Feature 1 acceptance tests (#85 to #95) on the final `main` build in Chromium, against the team Supabase project. All 11 passed and no bugs were found. Recorded the results, logs and redacted screenshots, and wrote up 4 observations that don't fail any test for the team to decide on. | ~2 hours | [Issue #207](https://github.com/CobyBurah/GroupD-SOEN341/issues/207); [PR #251](https://github.com/CobyBurah/GroupD-SOEN341/pull/251); [Commit ca9bed2](https://github.com/CobyBurah/GroupD-SOEN341/commit/ca9bed247433e8bf53c8d12f2394603f35343ab8) |
| Contribution log | Wrote this Sprint 4 contribution log. | ~30 min | [Issue #215](https://github.com/CobyBurah/GroupD-SOEN341/issues/215) |

**Total estimated time: around 3.5 hours**, across 3 PRs (#247, #248, #251).

PRs #247 and #248 were reviewed and approved by Noah before merging. PR #251 is waiting for a review.

For the Feature 1 verification I ran:

- `npm test` (all 147 unit tests passed)
- `npx playwright test` for the password reset and resume specs (5 of 5 passed)
- The 11 acceptance tests by hand on the live app, including a real password reset email

## Validation and AI assistance

I used Claude Code to help with the security write-up and the acceptance test run. I reviewed what it produced, checked the results myself, and made the decisions below.

- **Branch protection:** I applied the rule through the GitHub API instead of waiting for the missing script, and required all 8 CI checks so nothing gets merged with a failing build.
- **Leaked password protection:** Since we can't upgrade to the Pro plan, I accepted the advisor warning and raised the minimum password length on the server instead, so it matches what the app already requires.
- **Feature 1 verification:** I didn't open bug issues for the 4 observations, since none of them fail an acceptance test. I left them for the team to decide on. I kept passwords, recovery links and personal email addresses out of the evidence.

Each AI interaction is documented in my Sprint 4 AI usage report.
