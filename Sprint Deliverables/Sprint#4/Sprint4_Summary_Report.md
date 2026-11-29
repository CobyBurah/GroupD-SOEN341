# Sprint 4 Summary Report

**CareerConnect | GroupD-SOEN341**

**Sprint:** November 17-December 7, 2026 | **Status:** November 29, 2026, review copy

**Prepared by:** Eldar Sadeghi with Codex assistance | **Evidence baseline:** main `7ff5536`

## Sprint objectives

Finalize and integrate CareerConnect, reverify the core workflows, complete two generative-AI features, improve security and maintainability, and prepare the demonstration and individual records.

## Features and functionality implemented

The integrated platform supports secure accounts and professional profiles, private resume management, job search and favourites, application submission and five-status history, recruiter posting/archive and candidate review, notifications, and activity analytics. Sprint 4 added AI job matching, enforced application deadlines at the database boundary, corrected escaped and hyphenated search terms, and added the app icon. All feature-verification issues (#207-213) are closed. Recorded checks include 11 live account/profile/resume scenarios, six live application scenarios, eight recruiter scenarios, and four live notification scenarios, each on its documented revision.

## Quality and maintenance work

Nine CI workflows separate lint, typecheck, unit/database tests, build, browser tests, migrations, dependency audit, CodeQL and PR traceability. The latest recorded main revision has successful build, lint, typecheck, unit, E2E, audit and CodeQL runs. Next.js was upgraded to 16.4.6; fixes and accepted findings are linked to analysis evidence. The repository now has a documentation index, script separation, review templates and a review guide. Coby configured required checks and teammate approval; this does not establish that every earlier Sprint 4 PR had a submitted approval.

## Team innovation and original features

Two local-Ollama features extend the workflow: resume feedback returns concrete strengths and improvements, while job matching combines keyword pre-ranking with model-generated, resume-grounded recommendations. Matching excludes unavailable or already-applied jobs and rejects unsupported job IDs. Validation covers relevance, unreadable resumes, privacy, prompt injection and service failures. These are advisory tools; output quality depends on resume text and the model, and the demo laptop needs a running, warmed model.

## Challenges and resolutions

Live AI testing found recruiter-mode feedback invoked the model before failing at save; the route now refuses it before inference. Resume prompt injection led to stronger data boundaries and output checks. Search escaping and deadline enforcement were repaired with tests and database policy changes. Supabase leaked-password screening requires a paid plan: the team recorded that limitation and raised the server minimum password length to eight; this is a mitigation, not equivalent breach screening.

## Team contributions

| Member | Sprint 4 contribution summary |
|---|---|
| Noah Dahan | AI matching and validation; CI/security maintenance, deadline fix and reviews. |
| Coby Burah | Review protection, Auth configuration and live account/profile/resume verification. |
| Eldar Sadeghi | Live notification verification, repository organization and this summary report. |
| Nour Belkacemi | Search fixes and search/analytics verification. |
| Sabrina Marsillo | Recruiter verification; earlier deadline work and meeting-minutes responsibility. |
| Parsa Morshedlou | App icon, workplan, live application verification, demo materials and personal records. |

## Close-out before submission

As of this snapshot, meeting minutes (#205) and personal records for Nour, Eldar and Sabrina (#216/#217/#219) remain open. Demo materials are merged, but the final team rehearsal on the presentation laptop remains pending. QA cleanup #203 is closed; its issue has no result comment and still has unchecked tasks, so this report does not claim cleanup was verified. Confirm that evidence, finish remaining records and review this report before December 7. Dated acceptance runs are evidence for their recorded revisions; rerun affected cases after subsequent changes.

## Repository reference

[CareerConnect repository](https://github.com/CobyBurah/GroupD-SOEN341). Supporting evidence: [Workplan](Sprint4_Workplan.md) · [Live AI results](../../docs/ai-validation/sprint4-acceptance-results.md) · [Live application results](../../docs/applications/acceptance/2026-11-29/README.md) · [Live notification results](../../docs/notifications/acceptance/2026-11-22/README.md) · [Static analysis](../../docs/quality/static-analysis.md).
