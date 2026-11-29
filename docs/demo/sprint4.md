# Sprint 4 demonstration

Prepared by Parsa for [#206](https://github.com/CobyBurah/GroupD-SOEN341/issues/206). Allow about 15 minutes plus questions. Use the latest reviewed main build and record its commit before the final rehearsal.

## Local rehearsal

Run from the repository root after installing dependencies.

```sh
npm run build:test
node tests/fixtures/sprint4-preview.mjs
```

Open the printed local URL. Use separate browser profiles for the two accounts.

| Account | Purpose | Password |
|---|---|---|
| jobseeker@example.test | Jobs, favourites, resumes, application statuses and alerts | Any text |
| recruiter@example.test | Posting review and status updates | Any text |
| other-seeker@example.test | Empty independent seeker view | Any text |
| other-recruiter@example.test | Empty independent recruiter view | Any text |

This preview runs the existing synthetic Supabase fixture. Its data resets on restart. It contains seven clearly named DEMO jobs, one [readable synthetic résumé](assets/demo-resume.pdf), five applications spanning Applied, Under Review, Interview, Offered and Rejected, and two saved jobs. The Accessibility Developer posting has a deadline two days ahead. The fixture generates the existing status and deadline notifications.

Genuine model output, account registration and dual-role switching belong to the live rehearsal below. The local fixture supplies single-role accounts and the automated AI browser tests use controlled responses to check the UI.

## Live setup

On November 29, Parsa's existing Supabase environment was found in another local checkout and copied into the ignored `.env.local`. Five dedicated live accounts were created: two seekers, two recruiters and one dual-role user. Twelve clearly labelled postings were prepared; two disposable postings were removed during acceptance testing. The fictional PDF was uploaded through the app. The private account handoff remains outside the repository with Parsa.

The live run used main `ec830461`, the team Supabase project and Chromium `156.0.8078.4`. All six application cases passed in [PR #258](https://github.com/CobyBurah/GroupD-SOEN341/pull/258). Dual-role login and six unread status notifications with mark-all also passed. Two saved live jobs are ready for the demo. The live seeker has additional removed-posting and withdrawal history from acceptance testing; the resettable local preview starts with exactly five applications.

Before presenting:

1. Use the environment described in the project README. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`; obtain them from the team Supabase project -> Connect or Settings -> API Keys. Keep the file out of Git. The current remote-only fixtures do not require Geoapify; onsite-location editing needs the team's Geoapify key.
2. Get the demo account handoff from Parsa privately. Select Job Seeker or Recruiter when signing in with the dual-role account. Coordinate with Eldar's QA cleanup #203 and preserve the fixture IDs listed in PR #258 until the demo is finished.
3. Search for `DEMO Parsa S4`. Before the final rehearsal, update the Open Match posting's deadline to two UTC days ahead and save it as a favourite. Its November 29 deadline was December 1. Change the Submission application from Under Review to Interview to create a fresh unread alert if the inbox has already been cleared.
4. Run Ollama on the application server's machine and pull the required model. See [official installation instructions](https://docs.ollama.com/linux) and the [model page](https://ollama.com/library/llama3.1).

```sh
ollama pull llama3.1:8b
ollama run llama3.1:8b "hi" --keepalive 60m
```

5. Build with `npm run build`, run `npm start`, and rehearse both AI actions with the fictional PDF on the actual presentation machine. The app has a 120-second model timeout. [Noah's November 21 results](../ai-validation/sprint4-acceptance-results.md) record genuine default-model success on his setup.

### Presentation machine

Parsa confirmed on November 29 that the demo will run on another laptop. Local model execution and inference measurements from this workstation are outside this deliverable. Install and warm the required model on the presentation laptop, then perform the final team rehearsal there. The existing [team AI validation record](../ai-validation/sprint4-acceptance-results.md) remains the referenced evidence for both AI features.

## Presentation script

| Time | Feature and suggested presenter | Actions and visible result |
|---|---|---|
| 0–2 min | Accounts, profiles and resumes — Coby | Sign in, show profile editing, upload the synthetic résumé and open its download. On the live dual-role account, log out and select recruiter mode at login. Explain that the selected role controls available actions. |
| 2–4 min | Job search and listings — Nour | Search for Developer, apply a workplace/category filter, open details and return to the same list. Save the Accessibility Developer posting and show it in Favourites. |
| 4–6 min | Applications — Parsa | Open My applications and show the five status filters. Expand status history. Apply to an available demo posting with the résumé and show the confirmation and Applied indicator. Explain that the submitted résumé snapshot survives later changes to the current résumé. |
| 6–8 min | Recruiter dashboard — Sabrina | Open received applications, filter candidates, view the submitted résumé, change one application to Interview and show archive/restore on a designated posting. |
| 8–10 min | Notifications and analytics — Eldar and Nour, with Parsa for Unread | Reload the seeker inbox to see the interview alert and deadline reminder. Select Unread, mark one read and show the bell decrease. Open the application activity totals and change the chart period. |
| 10–13 min | AI resume feedback — Coby and Noah | Request feedback from the synthetic résumé. Show the summary, strengths, improvements, model and timestamp. Explain the ownership check and how instructions in a résumé are treated as input data. |
| 13–15 min | AI job matching — Noah | Pick the résumé, request matches, inspect the reasons and skill gaps, then open a suggested posting. Explain that the server only accepts eligible job IDs and that a model failure produces an error message. |

The seed data supports the application, recruiter, notification and analytics steps immediately. Use the live setup for the full account and AI flow. One presenter can rehearse both sides locally by logging out and switching accounts.

## Parsa's explanation

“I prepared the Sprint 4 plan and demo, added the browser icon, and reran the application checks. My earlier Unread filter searches unread notifications before applying the page limit, so an older invitation remains reachable even when the main inbox has 200 newer messages. I used Codex for implementation, tests and documentation, and recorded the exact environments and results.”

## Backup and rehearsal record

- [Application, status and notification screenshots](evidence/) were captured from the seeded local rehearsal.
- Download the `playwright-report` artifact from the [passing main E2E run](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46306411944). The November 29 local application-focused run passed all 8 selected browser tests; the unit/database suite passed all 147 tests. [Live application evidence](https://github.com/CobyBurah/GroupD-SOEN341/pull/258) records the separate Supabase checks.
- [Noah's November 21 live AI results](../ai-validation/sprint4-acceptance-results.md) document genuine model execution. [Eldar's November 22 notification results](../notifications/acceptance/2026-11-22/README.md) document the shared database.
- [Live unread inbox](evidence/live-notifications.png) and [live demo checks](evidence/live-demo-results.json) supplement the local screenshots.
- If live access or model inference fails, identify the date, model and environment of the saved evidence before showing it.

| Rehearsal item | Recorded state |
|---|---|
| Seeded local preview and application/status flow | Passed November 29; seven jobs, five statuses, two favourites and five unread alerts |
| Live Supabase accounts, dual-role flow and data | Prepared and verified November 29; credentials held privately |
| AI setup | Demo uses another laptop; its operator runs the setup and warm-up above before the final rehearsal |
| Each member explains their own contribution and AI decisions | Team rehearsal pending |
| Final demo run on the submission build | Pending on the confirmed presentation machine, after remaining feature fixes |
