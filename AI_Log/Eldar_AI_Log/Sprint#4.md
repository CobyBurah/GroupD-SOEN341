# Eldar Sadeghi - Sprint 4 AI Usage Report

**Project:** CareerConnect, GroupD-SOEN341

**Sprint:** November 17-December 7, 2026

**Record prepared:** November 29, 2026

**Responsible person:** Eldar Sadeghi (`EldarSadeghi`)

**Tool:** OpenAI Codex desktop. No public conversation URL was supplied; prompt excerpts and repository evidence provide traceability.

**Human time:** 2 hours total reported by Eldar on November 29 for Sprint 4 work so far, not a per-entry allocation. AI execution time is not human time.

Codex generated the code-independent artifacts, ran the recorded tests/browser/API checks, inspected evidence and operated GitHub when authorized. Eldar selected the tasks, supplied constraints, authorized QA account creation/publication/merges and reported the human time. This report does not imply Eldar manually authored every line or personally performed every automated step. It records work performed during this chat, not teammates' underlying feature authorship.

## AI Log #1 - Sprint 4

November 22, 2026

**Task ID/Title:**

#211 - Sprint 4 notifications and reminders verification

**Purpose of AI Use:**

Rerun #152-155 on the recorded main build, distinguish local support checks from live Supabase acceptance, and preserve actual results and evidence.

**AI Tool and Link to conversation:**

OpenAI Codex desktop, this chat. No public conversation link supplied.

**Prompt excerpts:**

> start working on the issue #211

> I confirm

> merge it


**AI-Suggested Content:**

Codex ran the two PostgreSQL/helper tests and three synthetic browser scenarios, created four dedicated QA accounts after explicit approval, and exercised real recruiter/seeker workflows in separate Chrome contexts. It generated a result record, fixture IDs, logs and screenshots, then published the evidence in PR #241.

**Validation:**

Local checks passed (2 database/helper tests and 3 browser scenarios). On main eac5a1c, all four live acceptance scenarios passed: all four status changes/interview alerts, two independent submissions, rejected duplicate without another alert, deadline boundaries/deduplication, persisted reads, RLS/privacy, 32-row paging, unread filtering, mobile and simulated outage/retry. The older-than-200 unread case was covered locally, not by the 32-row live run. PR #241 CI passed.

**Decision:**

Eldar explicitly approved the QA accounts and requested the merge. Credentials stayed in a private temporary file outside Git; no service-role key or shared migration was used. Codex recorded PASS on the linked issues. PR #241 merged on November 22 and #211 closed. The original PR #240 was superseded because its branch name failed the repository metadata rule.

**Reflection / review notes:**

Test harness assertions were corrected for required-label and confirmation-link text without changing the application. A screenshot that captured transient loading was replaced with loaded data. Normal user tokens and a real database exercise privacy boundaries that the synthetic fixture alone cannot prove.

**Evidence:**

[Issue #211](https://github.com/CobyBurah/GroupD-SOEN341/issues/211) · [PR #241](https://github.com/CobyBurah/GroupD-SOEN341/pull/241) · [Live and local result record](https://github.com/CobyBurah/GroupD-SOEN341/blob/79288b6432a3dafec9451fc80e886e7bbccbb21f/docs/notifications/acceptance/2026-11-22/README.md)

**Responsible Person:**

Eldar Sadeghi (`EldarSadeghi`) directed and authorized this work; Codex generated artifacts and performed the described execution.

## AI Log #2 - Sprint 4

November 22, 2026

**Task ID/Title:**

#202 - Repository organization, documentation and review templates

**Purpose of AI Use:**

Inspect the assigned organization work, add missing navigation/templates and move supporting seed SQL without changing application behavior.

**AI Tool and Link to conversation:**

OpenAI Codex desktop, this chat. No public conversation link supplied.

**Prompt excerpts:**

> start working on #202

> I merged it, check to verify it


**AI-Suggested Content:**

Codex added the repository map, documentation index, code-review guide, bug/task/acceptance and PR templates, scripts guides, local-tool ignore rules and line-ending conventions. It moved the seed unchanged to scripts/sql/seed-jobs.sql and added a read-only QA candidate preview for #203.

**Validation:**

All 20 then-current migrations applied in isolated PGlite with RLS enabled on public tables. The moved seed produced exactly 12 jobs after those migrations; preview SQL executed without changing the job count. All 53 relative link targets resolved, seed bytes matched, diff/ignore checks passed, and all triggered PR #242 CI checks passed.

**Decision:**

Publish only #202 files and leave unrelated local acceptance drafts out. The historical scripts/github/sprint4-github.mjs was absent from fetched history; document that gap and the manual workflow instead of inventing issue-generation/protection automation. QA deletion was not performed as part of #202. Eldar reported merging #242; Codex verified main ce9a5b1 and closed #202.

**Reflection / review notes:**

The SQL preview identifies candidates, not approved deletion targets. The move was recognized by Git as a 100% rename. PR #242 has no submitted approval record, so this log does not infer teammate review from its merge.

**Evidence:**

[Issue #202](https://github.com/CobyBurah/GroupD-SOEN341/issues/202) · [PR #242](https://github.com/CobyBurah/GroupD-SOEN341/pull/242) · [Verification record](https://github.com/CobyBurah/GroupD-SOEN341/blob/80b02da29b1c129e6e6abd507e979300e68e4283/docs/quality/repository-organization.md)

**Responsible Person:**

Eldar Sadeghi (`EldarSadeghi`) directed and authorized this work; Codex generated artifacts and performed the described execution.

## AI Log #3 - Sprint 4

November 29, 2026

**Task ID/Title:**

#204 - Sprint 4 summary report and PDF

**Purpose of AI Use:**

Replace the stale November 22 draft with a concise, evidence-based November 29 summary covering all guideline 7.1 sections.

**AI Tool and Link to conversation:**

OpenAI Codex desktop, this chat. No public conversation link supplied.

**Prompt excerpts:**

> do sprint 4 summary report

> push it to pr I meant sorry


**AI-Suggested Content:**

Codex read the supplied Sprint 4 guideline, current main, team contribution logs, issue states, dated acceptance records, CI/security reports and demo evidence. It generated editable Markdown and a matching one-page PDF, crediting all six teammates and identifying remaining close-out work.

**Validation:**

Checked main 7ff5536 and GitHub states instead of relying on the old workplan snapshot. Rendered the PDF with Poppler and inspected its page for clipping/overlap; extracted its text to verify one page and required sections, checked relative evidence links and git diff --check. A local font-cache rendering problem was resolved with a temporary font configuration. No product tests were rerun for report generation.

**Decision:**

Keep the report a dated review copy rather than claim every final submission artifact is done. #203 was closed without a result comment or completed checklist, so cleanup was not independently claimed. Publish in PR #261; Eldar clarified that it should remain a PR, not be merged in that step. At the checked snapshot Noah approved #261 on November 29, but it remained open.

**Reflection / review notes:**

Closed issues can have stale checklists and incomplete evidence. The report separates historical tests on named revisions from final readiness, and distinguishes the password-length mitigation from paid leaked-password screening.

**Evidence:**

[Issue #204](https://github.com/CobyBurah/GroupD-SOEN341/issues/204) · [PR #261](https://github.com/CobyBurah/GroupD-SOEN341/pull/261) · [Report and PDF](https://github.com/CobyBurah/GroupD-SOEN341/tree/050326a0cdc7191ff441f88a55e93bbf64356fac/Sprint%20Deliverables/Sprint%234)

**Responsible Person:**

Eldar Sadeghi (`EldarSadeghi`) directed and authorized this work; Codex generated artifacts and performed the described execution.

## AI Log #4 - Sprint 4

November 29, 2026

**Task ID/Title:**

#217 - Personal contribution log and AI usage PDF

**Purpose of AI Use:**

Document Eldar's verified Sprint 4 contribution and AI-assisted process in the repository's established format.

**AI Tool and Link to conversation:**

OpenAI Codex desktop, this chat. No public conversation link supplied.

**Prompt excerpts:**

> do that as well

> 2


**AI-Suggested Content:**

Codex used the contribution template and teammates' established ten-field AI entries to prepare Eldar's contribution log, editable AI log and this PDF. It added the Sprint 4 links to Eldar's log index.

**Validation:**

Verified the states, commits and submitted reviews of #241, #242 and #261. No submitted Sprint 4 review by Eldar was found in the repository search. Checked relative links, PDF text/pages/rendering, diff hygiene and absence of credentials. Teammate approval and merge of this personal-records PR remain pending at preparation.

**Decision:**

Record Eldar's supplied estimate as 2 hours total for Sprint 4 work so far, with no invented per-task split. Do not reuse Sprint 3's 3 hours or count AI execution as human time. No meeting attendance or hours were supplied, so none are asserted. Do not claim #203 cleanup as Eldar's executed work without supporting evidence.

**Reflection / review notes:**

Prompt excerpts are taken from this chat; no public conversation URL was supplied. These review notes describe technical observations, not unreported personal learning. The log credits Codex for generated artifacts and execution, and Eldar for scope, approvals and reported human time.

**Evidence:**

[Issue #217](https://github.com/CobyBurah/GroupD-SOEN341/issues/217) · [Contribution template](https://github.com/CobyBurah/GroupD-SOEN341/blob/7ff5536abdec3a4956e383f3ff754c2c6b4ddd1c/Sprint%20Deliverables/Sprint%234/CONTRIBUTION_LOG_TEMPLATE.md)

**Responsible Person:**

Eldar Sadeghi (`EldarSadeghi`) directed and authorized this work; Codex generated artifacts and performed the described execution.
