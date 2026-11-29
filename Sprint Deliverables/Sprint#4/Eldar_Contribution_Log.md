# Sprint 4 Individual Contribution Log

**Team member** Eldar Sadeghi

**GitHub username** EldarSadeghi

**Project** CareerConnect, GroupD-SOEN341

**Sprint** 4, November 17-December 7, 2026

**Updated** November 29, 2026; publication snapshot

## Contributions and time spent

| Date | Activity | Contribution and actual outcome | Human time reported | Evidence |
|---|---|---|---|---|
| Nov 22 | Notifications acceptance | Directed #211, confirmed creation of dedicated QA accounts and requested publication/merge. Codex performed local and live verification, recorded actual PASS outcomes and published the evidence. | Not itemized | [#211](https://github.com/CobyBurah/GroupD-SOEN341/issues/211), [PR #241](https://github.com/CobyBurah/GroupD-SOEN341/pull/241), [results](../../docs/notifications/acceptance/2026-11-22/README.md) |
| Nov 22 | Repository organization | Requested #202. Codex moved the seed unchanged, added documentation/review templates and SQL preview, and ran validation. Eldar reported merging the PR; Codex verified main and issue closure. | Not itemized | [#202](https://github.com/CobyBurah/GroupD-SOEN341/issues/202), [PR #242](https://github.com/CobyBurah/GroupD-SOEN341/pull/242), [verification](../../docs/quality/repository-organization.md) |
| Nov 29 | Team summary report | Requested the Sprint 4 summary. Codex reconciled the guideline and repository evidence, produced editable Markdown and a one-page PDF, and published the review PR. Eldar clarified publication as an open PR. | Not itemized | [#204](https://github.com/CobyBurah/GroupD-SOEN341/issues/204), [PR #261](https://github.com/CobyBurah/GroupD-SOEN341/pull/261) |
| Nov 29 | Personal records | Requested this contribution log and AI report, and supplied 2 hours total. Codex prepared the documents, evidence links and rendered PDF. | Not itemized | [#217](https://github.com/CobyBurah/GroupD-SOEN341/issues/217), [editable AI log](../../AI_Log/Eldar_AI_Log/Sprint%234.md), [AI PDF](../../AI_Log/Eldar_AI_Log/Sprint4_AI_Report.pdf) |

**Total human time reported: 2 hours**, supplied by Eldar on November 29 for Sprint 4 work so far, including directing/reviewing the work. No per-activity breakdown was supplied. Rows describe that total, not additional hours. Sprint 3's separate estimate is not reused; AI execution time is excluded.

## Issues owned

| Issue | Responsibility | State and remaining work at this snapshot |
|---|---|---|
| [#211](https://github.com/CobyBurah/GroupD-SOEN341/issues/211) | Notifications/reminders verification | Closed after #241 merged Nov 22. Rerun affected checks if behavior or database policies change. |
| [#202](https://github.com/CobyBurah/GroupD-SOEN341/issues/202) | Repository organization | Closed after #242 merged Nov 22. Historical GitHub automation source was not present and its absence was documented. |
| [#203](https://github.com/CobyBurah/GroupD-SOEN341/issues/203) | Shared QA cleanup | Assigned and closed, but no result comment/completed checklist was found during the summary review. No executed cleanup or cleanup hours are claimed in this log; the read-only preview belongs to #202. |
| [#204](https://github.com/CobyBurah/GroupD-SOEN341/issues/204) | Team summary | #261 open; Noah submitted approval Nov 29. Merge and course submission are not claimed. |
| [#217](https://github.com/CobyBurah/GroupD-SOEN341/issues/217) | Personal contribution and AI report | Prepared in this branch; teammate review and merge pending. |

## Pull requests authored

| PR | Change | Review and merge state |
|---|---|---|
| [#241](https://github.com/CobyBurah/GroupD-SOEN341/pull/241) | Live notification acceptance evidence | Merged Nov 22 through Eldar's GitHub account after his merge instruction. No submitted teammate review was recorded. Earlier #240 was superseded for branch naming. |
| [#242](https://github.com/CobyBurah/GroupD-SOEN341/pull/242) | Repository organization and templates | Merged Nov 22 by Eldar. No submitted approval was recorded. |
| [#261](https://github.com/CobyBurah/GroupD-SOEN341/pull/261) | Team summary and PDF | Open at verification; Noah approved on Nov 29 at 21:45:17 UTC. |
| `docs/eldar-sprint4-logs` (this PR) | Contribution log, editable AI log and personal PDF | Prepared for teammate review; no approval or merge claimed. |

## Pull requests reviewed

No submitted Sprint 4 PR review by Eldar was found in the GitHub search used for this log. Authoring a PR, inspecting CI, directing Codex or merging a PR is not counted as a submitted teammate review.

## Meetings

No confirmed Sprint 4 meeting attendance, dates, contributions or meeting-time estimate were supplied for this log. No attendance or minutes authorship is asserted. Add confirmed details if available; the team meeting-minutes issue is #205.

## Validation and AI assistance

- Notifications: 2 database/helper and 3 synthetic browser scenarios passed; four live scenarios #152-155 passed on main `eac5a1c` using the team Supabase project and four approved dedicated QA accounts. No service-role key or shared migration was used. Live pagination used 32 records; older-than-200 unread coverage was local. Outage/retry was browser-simulated. Harness label/text assertions and a transient-loading screenshot were corrected, not reported as product bugs. PR #241 CI passed.
- Organization: all 20 then-current migrations applied with public-table RLS, the unchanged seed produced 12 jobs, SQL preview was read-only, 53 local links resolved and all #242 CI checks passed. No shared cleanup was performed by that task.
- Summary: verified main `7ff5536`, issue states, contribution/evidence records and the Sprint 4 guideline. PDF rendered as one page and was visually inspected; text/links/diff checks passed. No new product-test execution is attributed to this documentation task.
- Personal records: evidence, submitted reviews and local links checked; AI report PDF rendered and visually verified before publication. Credentials, passwords, session tokens and personal test files are excluded.

Codex generated documentation, operated tests/browser/API tools, gathered evidence and performed authorized Git/GitHub actions. Eldar supplied scope, approvals and human time. This log does not claim Eldar personally executed every recorded step, implemented teammates' features or approved his own PR as a teammate reviewer. See the [AI report PDF](../../AI_Log/Eldar_AI_Log/Sprint4_AI_Report.pdf) and [editable AI log](../../AI_Log/Eldar_AI_Log/Sprint%234.md) for prompt excerpts, generated output, validation, decisions and technical review notes.
