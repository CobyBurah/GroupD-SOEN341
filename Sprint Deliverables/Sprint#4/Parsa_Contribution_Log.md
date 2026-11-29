# Sprint 4 Individual Contribution Log

**Team member** Parsa Morshedlou

**GitHub username** bluwine

**Project** CareerConnect, GroupD-SOEN341

**Sprint** 4, November 17 to December 7, 2026

**Updated** November 29, 2026; publication snapshot

## Contributions and time spent

| Date | Activity | Contribution and actual outcome | Human time reported | Evidence |
|---|---|---|---|---|
| Nov 22 | Browser icon | Directed the assigned favicon work. Codex produced the briefcase SVG and matching ICO, checked metadata/routes and ran validation. Published the change; Noah merged it. | Not itemized | [#200](https://github.com/CobyBurah/GroupD-SOEN341/issues/200), [PR #243](https://github.com/CobyBurah/GroupD-SOEN341/pull/243) |
| Nov 22 and 29 | Planning and board audit | Confirmed scope, authorized project access and published the workplan, user-story follow-ups, summary draft and contribution template. Codex verified all 54 original issues and all 56 current issues have board priority, size and dates. Refreshed the November 29 snapshot. | Not itemized | [#201](https://github.com/CobyBurah/GroupD-SOEN341/issues/201), [PR #244](https://github.com/CobyBurah/GroupD-SOEN341/pull/244), [workplan](Sprint4_Workplan.md) |
| Nov 29 | Application acceptance | Directed live verification after the existing Supabase configuration was located. Codex ran the six scenarios, checked database privacy/constraints and recorded screenshots/fixture IDs. Noah approved and merged the evidence; #209 closed. | Not itemized | [#209](https://github.com/CobyBurah/GroupD-SOEN341/issues/209), [PR #258](https://github.com/CobyBurah/GroupD-SOEN341/pull/258), [live results](../../docs/applications/acceptance/2026-11-29/README.md) |
| Nov 22-29 | Demo preparation | Directed the demo work. Codex built the resettable local seed, fictional PDF, script and browser evidence, and prepared live seeker/recruiter/dual-role accounts with credentials outside Git. Confirmed that the presentation uses another laptop and excluded local inference trials. | Not itemized | [#206](https://github.com/CobyBurah/GroupD-SOEN341/issues/206), [PR #259](https://github.com/CobyBurah/GroupD-SOEN341/pull/259) |
| Nov 29 | Personal records | Supplied four hours total and the scope for these records. Codex drafted the contribution log, team-format AI log and PDF, checked links and inspected the rendered PDF. | Not itemized | [#218](https://github.com/CobyBurah/GroupD-SOEN341/issues/218), [AI report](../../AI_Log/Parsa_AI_Log/Sprint4_AI_Report.pdf) |

**Total human time reported: 4 hours**, supplied by Parsa on November 29 for Sprint 4 work so far, including directing/reviewing the work. No per-activity split was supplied. The rows above describe that total; they are not additional hours. AI execution time is not counted as human time.

## Issues owned

| Issue | Responsibility | State at publication and remaining work |
|---|---|---|
| [#200](https://github.com/CobyBurah/GroupD-SOEN341/issues/200) | Browser icon | Closed; PR #243 merged and board Done. |
| [#201](https://github.com/CobyBurah/GroupD-SOEN341/issues/201) | Workplan and user stories | Planning documents merged in #244; all 56 issue records checked. This PR refreshes the snapshot. Meeting minutes remain with Sabrina's #205 and outside Parsa's requested scope. No submitted approval is recorded for #244. |
| [#206](https://github.com/CobyBurah/GroupD-SOEN341/issues/206) | Demonstration preparation | Materials and accounts prepared in #259; approved and merged by Noah on November 29; each member's final rehearsal on the other laptop remains pending. |
| [#209](https://github.com/CobyBurah/GroupD-SOEN341/issues/209) | Feature 3 acceptance | Closed and board Done after Noah approved and merged #258. Re-run affected checks after relevant application changes. |
| [#218](https://github.com/CobyBurah/GroupD-SOEN341/issues/218) | Personal contribution and AI report PDF | Delivered in this PR; teammate review and merge pending at publication. |

## Pull requests authored

| PR | Change | Review and merge state |
|---|---|---|
| [#243](https://github.com/CobyBurah/GroupD-SOEN341/pull/243) | Browser icon | Merged by Noah on Nov 22; no submitted approval record. |
| [#244](https://github.com/CobyBurah/GroupD-SOEN341/pull/244) | Sprint planning documents | Merged by Noah on Nov 22; no submitted approval record. |
| [#258](https://github.com/CobyBurah/GroupD-SOEN341/pull/258) | Live application acceptance evidence | Approved by Noah at 21:10:00 UTC and merged at 21:10:09 UTC on Nov 29. All triggered CI checks passed before merge. |
| [#259](https://github.com/CobyBurah/GroupD-SOEN341/pull/259) | Demo guide, fixture and evidence | Approved and merged by Noah on Nov 29. The CodeQL finding on the fictional PDF upload was reviewed and dismissed; see the static-analysis record. |
| `docs/parsa-sprint4-logs` (this PR) | Personal records, workplan snapshot and privacy follow-up | Teammate review requested before merge. |

## Pull requests reviewed

No submitted Sprint 4 PR review by Parsa is recorded in the evidence used for this log. Authored PRs, CI inspection and Codex checks are not counted as teammate reviews.

## Meetings

Meeting records are excluded at Parsa's request. No attendance, dates or decisions are claimed, and no meeting-minutes file was edited.

## Validation and AI assistance

Codex generated the implementation and documentation, drove Chromium and authenticated API checks, and ran automated validation. Parsa chose the work and scope, authorized publication and access, supplied the human time and confirmed the presentation machine. This log does not claim Parsa manually executed each browser step or authored teammates' underlying features.

- November 22 icon baseline: lint, typecheck, build, **101 unit/database tests and 36 browser tests** passed.
- November 29 application baseline `ec830461`: production/fixture builds, **147 unit/database tests and 8 targeted browser tests** passed. All six real Supabase scenarios #101-106 passed; the submitted PDF hash, all five statuses, history, withdrawal and ownership boundaries were checked.
- Live dual-role login, unread inbox/mark-all and a populated favourites privacy check passed. The local seed's five statuses, history, two favourites, unread alerts and recruiter view also passed. These checks are distinct from genuine AI inference, which is excluded here because the presentation uses another laptop.
- Initial harness link-text and redirect expectations were corrected, then the affected steps were rerun. The record preserves that distinction rather than describing harness mismatches as product bugs.
- The [AI report PDF](../../AI_Log/Parsa_AI_Log/Sprint4_AI_Report.pdf) and [editable AI log](../../AI_Log/Parsa_AI_Log/Sprint%234.md) use the established ten-field entry format. The PDF was rendered and visually checked; local links and private-credential exclusion were checked before publication.
