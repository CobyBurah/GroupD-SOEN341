# AI Log #1 - Sprint 4

November 22, 2026

**Task ID/Title:**

- #200 - Add the CareerConnect browser icon.

**Purpose of AI Use:**

- Implement the assigned icon task and verify how the browser receives it.

**AI Tool and Link to conversation:**

- OpenAI Codex desktop, this working session. No shareable session URL was generated; the prompt excerpt and published PR provide the traceable record.

**Prompt excerpts:**

- "do them" - after the assigned Sprint 4 tasks were reported.
- "Continue the remaining tasks" - confirming the implementation, demo and local checks should continue alongside personal logs.

**AI-Suggested Content:**

- A teal and yellow briefcase SVG and matching favicon using Next.js file conventions. Codex generated the assets and checked the icon metadata and HTTP responses.

**Validation:**

- On November 22, lint, typecheck, build, 101 unit/database tests and 36 browser tests passed. The icon was visually inspected and its route returned HTTP 200.

**Decision:**

- Publish the icon in PR #243. Noah merged it on November 22. There is no submitted approval record, so this log does not infer an approval from the merge.

**Reflection / review notes:**

- Browser icon metadata and the served asset both need checking. Test counts here describe the November 22 revision; later checks contain more tests.

**Evidence:**

- [Issue #200](https://github.com/CobyBurah/GroupD-SOEN341/issues/200) - [PR #243](https://github.com/CobyBurah/GroupD-SOEN341/pull/243)

**Responsible Person:**

- Parsa Morshedlou (`bluwine`) selected the assigned work and authorized publication. Codex produced the implementation and ran the checks.

# AI Log #2 - Sprint 4

November 22 and 29, 2026

**Task ID/Title:**

- #201 - Sprint 4 workplan, user stories and delivery templates.

**Purpose of AI Use:**

- Turn the actual GitHub assignments and board dates into a usable sprint plan.

**AI Tool and Link to conversation:**

- OpenAI Codex desktop, this working session. The scope instructions below and PR #244 preserve the evidence.

**Prompt excerpts:**

- "forget meeting minutes. Just contribution logs and personal AI logs should be"
- "Continue the remaining tasks"

**AI-Suggested Content:**

- A workplan linked to the actual issues and owners, the US-21 and US-18 follow-up story text, a summary-report draft and a contribution template. Codex copied existing board priorities, sizes and dates.

**Validation:**

- Checked 15 relative links before publishing PR #244. All 54 then-current Sprint 4 issues had complete board metadata on November 22; all 56 current issues were checked again on November 29, including #249 and #252.

**Decision:**

- Preserve the team's existing estimates. PR #244 merged on November 22. Refresh the workplan snapshot with the personal deliverables. Leave meeting minutes with Sabrina's #205, as Parsa requested.

**Reflection / review notes:**

- A merged planning PR does not establish meeting attendance or review approval. The log distinguishes observed records, planned dates and work still owned by teammates.

**Evidence:**

- [PR #244](https://github.com/CobyBurah/GroupD-SOEN341/pull/244) - [Workplan](../../Sprint%20Deliverables/Sprint%234/Sprint4_Workplan.md) - [Project board](https://github.com/users/CobyBurah/projects/2)

**Responsible Person:**

- Parsa Morshedlou (`bluwine`) confirmed the scope and authorized project access. Codex assembled and checked the planning records.

# AI Log #3 - Sprint 4

November 29, 2026; local preparation began November 22

**Task ID/Title:**

- #209 and #206 - Live application acceptance and demonstration preparation.

**Purpose of AI Use:**

- Run the assigned acceptance cases and prepare a repeatable demo with honest evidence of the environment used.

**AI Tool and Link to conversation:**

- OpenAI Codex desktop for repository work and Chromium automation. No shareable Codex session URL was generated.

**Prompt excerpts:**

- "Check the repo. Do the tasks assigned to me and ask whenever you need anything. If you need things from me also tell me how to get them."
- "there should already be a .env.local on this system with supabase API info on it. Find it if you can. Otherwise tell me how I can make one."

**AI-Suggested Content:**

- Located the existing ignored environment file; prepared dedicated live accounts, clearly labelled jobs and a fictional PDF. Built a resettable local preview, a 15-minute demo script, screenshots and acceptance records. Credentials stayed outside Git.

**Validation:**

- Main `ec830461`: 147 unit/database tests, 8 targeted browser tests, production/fixture builds and all six live scenarios #101-106 passed. Verified session persistence, submitted-PDF hash, five statuses, history, withdrawal and privacy. Corrected harness link/redirect expectations and reran the affected steps. Dual-role login and the live unread inbox also passed. Parsa confirmed the presentation will use another laptop; local inference tests are excluded from the deliverables.

**Decision:**

- Publish the live evidence in PR #258 (approved and merged by Noah on November 29) and demo materials in PR #259 (also approved and merged by Noah). Keep real Supabase results distinct from synthetic UI tests. Record the remaining team rehearsal explicitly.

**Reflection / review notes:**

- Synthetic tests alone cannot prove live RLS. A failing harness assertion is not automatically an application defect. Parsa chose a different presentation laptop, so the final team rehearsal remains a separate step.

**Evidence:**

- [PR #258](https://github.com/CobyBurah/GroupD-SOEN341/pull/258) - [Demo PR #259](https://github.com/CobyBurah/GroupD-SOEN341/pull/259) - [Demo results](https://github.com/CobyBurah/GroupD-SOEN341/blob/docs/sprint4-demo/docs/demo/evidence/live-demo-results.json)

**Responsible Person:**

- Parsa Morshedlou (`bluwine`) requested the work and authorized publishing. Codex executed the browser/API checks; this record does not claim Parsa manually performed each step.

# AI Log #4 - Sprint 4

November 29, 2026

**Task ID/Title:**

- #218 - Personal contribution log and AI usage report PDF.

**Purpose of AI Use:**

- Document the actual work in the established team structure, including the required PDF.

**AI Tool and Link to conversation:**

- OpenAI Codex desktop, this working session. The user's confirmed time and scope are transcribed below; implementation evidence is linked in the contribution log.

**Prompt excerpts:**

- "4" - Parsa's answer to the question asking for total personal Sprint 4 hours so far, including directing/reviewing the work.
- "keep going"

**AI-Suggested Content:**

- The template-based contribution log, this four-entry AI log using the same ten fields as the earlier team-aligned logs, a rendered PDF, and an updated personal index.

**Validation:**

- Checked issue/PR references and local document links. Compared fields with the existing personal Sprint 3 log. Rendered and visually inspected every PDF page. Recorded CI and review states from GitHub rather than inventing approvals.

**Decision:**

- Record four hours total, with no invented allocation across tasks. State Codex's role explicitly. Exclude meeting-minute edits and unsupported attendance claims. Request teammate review before merge.

**Reflection / review notes:**

- AI execution time is not the student's reported human time. A useful contribution log names the work, result, evidence and remaining dependencies without attributing teammates' implementations to Parsa.

**Evidence:**

- [Contribution log](../../Sprint%20Deliverables/Sprint%234/Parsa_Contribution_Log.md) - [Issue #218](https://github.com/CobyBurah/GroupD-SOEN341/issues/218) - [Sprint index](readme.md)

**Responsible Person:**

- Parsa Morshedlou (`bluwine`) supplied the human time and scope. Codex drafted the records, generated the PDF and checked its layout.
