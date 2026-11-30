# AI Log #1 - Sprint 4

Sunday November 29th, 2026

**Task ID/Title:**

- Task: Tests for Recruiter Application Filtering (US-19), AT-US19-01 (#148) and AT-US19-02 (#149), PR #264

**Purpose of AI Use:**

- Understand why my US-19 filters only had unit tests and not E2E browser tests
- Learn what E2E tests are 
- Create a Playwright test that uses the real filter form on the recruiter applications page

**AI Tool and conversation:**

- Tool: Claude 

- Found that `tests/application-filters.test.mjs` (my Sprint 3 unit tests) was the only test for US-19, with no browser test for the filter form
- Created `tests/browser/application-filters.spec.mjs` with three tests:
  - filtering by status ("Showing 1 of 3 applications", no-match message, status update still saved)
  - filtering by date range, start date only, combined with status, and "Show all applications" clearing every field
  - job seekers and other recruiters cannot open the applications page
- A `seedApplication` helper in `tests/fixtures/recruiter-preview.mjs` to create test applications with set statuses and dates
- Its first version predicted a bug: that a status update made in a filtered view would hide its confirmation message

**Code snippets used:**

Helper added to `tests/fixtures/recruiter-preview.mjs`:

```js
// Seeds an application with a chosen status and date, for recruiter filter tests (AT-US19).
export function seedApplication({ job_id, user_id = seekerId, status = 'Applied', created_at = new Date().toISOString(), name = 'cv.pdf' }) {
  const path = `${user_id}/${randomUUID()}.pdf`
  storedFiles.set(path, { bytes: Buffer.from(`%PDF-1.4\n% ${name}\n%%EOF\n`), type: 'application/pdf' })
  const row = { id: randomUUID(), job_id, user_id, resume_id: null, submitted_resume_name: name, submitted_resume_path: path,
    resume_snapshot_is_legacy: false, status, created_at, history: [{ status, changed_at: created_at }] }
  applications.push(row)
  return row
}
export const OTHER_SEEKER_ID = otherSeeker.id
```

Three test applications with different statuses and dates:

```js
seedApplication({ job_id: job.id, status: 'Applied', created_at: '2026-11-03T15:00:00Z', name: 'demo-cv.pdf' })
seedApplication({ job_id: job.id, user_id: OTHER_SEEKER_ID, status: 'Interview', created_at: '2026-11-18T15:00:00Z', name: 'other-cv.pdf' })
seedApplication({ job_id: job.id, user_id: UNNAMED_ID, status: 'Under Review', created_at: '2026-11-25T23:30:00Z', name: 'third-cv.pdf' })
```

AT-US19-01, filtering by status:

```js
await filterForm(page).getByLabel('Status').selectOption('Interview')
await page.getByRole('button', { name: 'Apply filters' }).click()
await expect(page).toHaveURL(/[?&]status=Interview/)
await expect(page.getByText('Showing 1 of 3 applications')).toBeVisible()
await expect(applicant(page, 'Other Job Seeker')).toBeVisible()
await expect(applicant(page, 'Demo Job Seeker')).toHaveCount(0)
```

AT-US19-02, filtering by date and returning to all applications:

```js
await page.getByLabel('From date').fill('2026-11-10')
await page.getByLabel('To date').fill('2026-11-25')
await page.getByRole('button', { name: 'Apply filters' }).click()
await expect(page.getByText('Showing 2 of 3 applications')).toBeVisible()
// Inclusive end date, compared by UTC day (23:30 UTC on Nov 25 still counts).
await expect(applicant(page, 'Unnamed applicant')).toBeVisible()

await page.getByRole('link', { name: 'Show all applications' }).first().click()
await expect(page.getByText('3 applications', { exact: true })).toBeVisible()
await expect(filterForm(page).getByLabel('Status')).toHaveValue('')
await expect(page.getByLabel('From date')).toHaveValue('')
await expect(page.getByLabel('To date')).toHaveValue('')
```

Commands I ran:

```
git checkout -b test/us19-application-filters-e2e
npm run build:test
PLAYWRIGHT_CHANNEL=chrome npx playwright test tests/browser/application-filters.spec.mjs
git add tests/browser/application-filters.spec.mjs tests/fixtures/recruiter-preview.mjs
git commit -m "test: add E2E tests for recruiter application filters (AT-US19-01, AT-US19-02)"
git push -u origin test/us19-application-filters-e2e
```

**Validation:**

- Checked the predicted bug live on the real app: "Status updated to Interview." was shown and the card stayed, so the prediction was wrong
- Checked my fixture edits with `git diff`, which caught a closing brace I had deleted by mistake
- Ran the test locally: 3 passed
- All 11 CI checks passed on PR #264

**Decision:**

- Removed the predicted bug from the test, since my live test showed the app works correctly
- Added the test file and fixture edits myself in VS Code, on my own branch `test/us19-application-filters-e2e`

**Reflection:**

- I learned the E2E tests, which use the real page in a browser like a user would.
- The wrong bug prediction showed me that AI output has to be checked against the real app.

**Responsible Person:**

- Sabrina


# AI Log #2 - Sprint 4

Sunday November 29th, 2026

**Task ID/Title:**

- Task: Sprint 4 verification of Feature 4, recruiter dashboard and posting management (#210): re-run AT-US05-01 (#96), AT-US05-02 (#97),
- AT-US05-03 (#98), AT-US19-01 (#148), AT-US19-02 (#149), AT-US20-01 (#161), AT-US20-02 (#162) and AT-US20-03 (#163)

**Purpose of AI Use:**

- Testing each of the eight acceptance tests checks
- Get step-by-step instructions for each test on the real app, with the expected result and potential bugs
- Set up the app locally against the team Supabase project and fix the git errors
- Write the pass/fail comments for each test issue in the same format as my teammates

**AI Tool and conversation:**

- Tool: Claude (claude.ai, SOEN 341 project)

- Read the acceptance tests in the repository and listed which automated tests already covered each one
- An order to run the tests (create and edit, applications, filters, archive and restore, then delete last), the expected result for each step and a sample job posting to use
- A fix for the git error "Your local changes to package-lock.json would be overwritten"
- For the ownership test (#97), explained that Chrome tabs share one sign-in, so I had to test as a signed-in job seeker and as another recruiter
- A possible filter bug for me to check, and draft pass/fail comments rewritten in Nour's format

**Code snippets used:**

Commands to update my local copy and start the app against the team Supabase project:

```
git checkout main
git restore package-lock.json
git pull
git status
git log --oneline -1
npm ci
npm run dev
```

Pass/fail comment template posted on each test issue (example from #161):

```markdown
**Sprint 4 rerun: PASS — November 29, 2026**

Tested on main (`36e848436edee8512f8e58377965054bbe9c48c0`) using Chrome, a local Next.js dev server and the team Supabase project.

- Clicking "Archive posting" on "Senior Sales Associate" showed "Posting archived. It no longer appears in job search or accepts applications."
- The posting moved to the "Archived postings" section and showed "2 applications received".
- The archived posting no longer had an Edit link.

All original acceptance criteria passed.

Verification tracking: #210.
```

**Validation:**

- Ran every step myself on main at `36e8484` in Chrome against the team Supabase project, with a recruiter, a second recruiter and two job seekers
- Checked each expected result on screen before marking it PASS: all eight tests passed
- The predicted filter bug did not occur, so no bug issue was opened
- Confirmed the Unit tests and E2E workflows were green for the same commit, then closed #210

**Decision:**

- Kept "Senior Sales Associate" as evidence and created a separate "Stock Room Assistant" posting for the delete test
- Changed "production build" to "local Next.js dev server" in my comments, because that is what I actually used
- Added the written results in `docs/recruiter/acceptance.md`, like my teammates

**Reflection:**

- Breaking each test into steps with an expected result made the verification organized
  and helped me understand what each acceptance test checks. Running the tests myself mattered,
  because the AI's bug prediction was wrong.

**Responsible Person:**

- Sabrina
