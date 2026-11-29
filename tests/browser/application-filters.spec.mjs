import { test, expect } from '@playwright/test'
import { startPreview, seedApplication, OTHER_SEEKER_ID } from '../fixtures/recruiter-preview.mjs'

// Feature 4 (#210): AT-US19-01 (#148) and AT-US19-02 (#149), recruiter filters on
// /recruiter/jobs/[id]/applications. The filter logic itself is unit tested in
// tests/application-filters.test.mjs; 
let preview, base, job
const UNNAMED_ID = '00000000-0000-0000-0000-000000000009'

test.beforeAll(async () => {
  preview = await startPreview()
  base = `http://127.0.0.1:${preview.appPort}`
  // Requests without a token act as the demo recruiter, who owns this posting.
  const response = await fetch(`http://127.0.0.1:${preview.apiPort}/rest/v1/jobs`, { method: 'POST',
    body: JSON.stringify({ recruiter_id: '00000000-0000-0000-0000-000000000001', title: 'QA Analyst', company: 'Acme', description: 'Synthetic posting.' }) })
  job = (await response.json())[0]
  seedApplication({ job_id: job.id, status: 'Applied', created_at: '2026-11-03T15:00:00Z', name: 'demo-cv.pdf' })
  seedApplication({ job_id: job.id, user_id: OTHER_SEEKER_ID, status: 'Interview', created_at: '2026-11-18T15:00:00Z', name: 'other-cv.pdf' })
  seedApplication({ job_id: job.id, user_id: UNNAMED_ID, status: 'Under Review', created_at: '2026-11-25T23:30:00Z', name: 'third-cv.pdf' })
})
test.afterAll(async () => { await preview?.close() })

async function openApplications(page) {
  await page.goto(base + '/login')
  await page.getByLabel('Email').fill('recruiter@example.test')
  await page.getByLabel('Password').fill('any-password')
  await page.getByRole('button', { name: 'Log in' }).click()
  await expect(page).toHaveURL(base + '/recruiter')
  await page.goto(`${base}/recruiter/jobs/${job.id}/applications`)
  await expect(page.getByRole('heading', { name: 'Applications for QA Analyst', level: 1 })).toBeVisible()
}

const applicant = (page, name) => page.getByRole('heading', { name, level: 2, exact: true })
const filterForm = page => page.getByRole('form', { name: 'Filter applications' })

test('AT-US19-01: recruiter filters applications by status and still reviews candidates', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await openApplications(page)
  await expect(page.getByText('3 applications', { exact: true })).toBeVisible()
  for (const name of ['Demo Job Seeker', 'Other Job Seeker', 'Unnamed applicant']) await expect(applicant(page, name)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Show all applications' })).toHaveCount(0)

  await filterForm(page).getByLabel('Status').selectOption('Interview')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page).toHaveURL(/[?&]status=Interview/)
  await expect(page.getByText('Showing 1 of 3 applications')).toBeVisible()
  await expect(applicant(page, 'Other Job Seeker')).toBeVisible()
  await expect(applicant(page, 'Demo Job Seeker')).toHaveCount(0)
  await expect(filterForm(page).getByLabel('Status')).toHaveValue('Interview')

  // A status nobody has shows the no-match message and a way back.
  await filterForm(page).getByLabel('Status').selectOption('Rejected')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page.getByRole('heading', { name: 'No applications match these filters' })).toBeVisible()
  await page.getByRole('status').getByRole('link', { name: 'show all applications' }).click()
  await expect(page.getByText('3 applications', { exact: true })).toBeVisible()

  // Candidate review keeps working: update a status, then the filter finds it.
  await expect(page.getByRole('link', { name: 'View submitted resume: other-cv.pdf' })).toBeVisible()
  const card = page.getByRole('listitem').filter({ has: applicant(page, 'Other Job Seeker') })
  await card.getByLabel('Status for Other Job Seeker').selectOption('Offered')
  await card.getByRole('button', { name: 'Update status' }).click()
  await expect(card.getByText('Status updated to Offered.')).toBeVisible()
  await filterForm(page).getByLabel('Status').selectOption('Offered')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page.getByText('Showing 1 of 3 applications')).toBeVisible()
  await expect(applicant(page, 'Other Job Seeker')).toBeVisible()
  expect(errors).toEqual([])
})

test('AT-US19-02: recruiter filters by date and returns to all applications', async ({ page }) => {
  await openApplications(page)

  await page.getByLabel('From date').fill('2026-11-10')
  await page.getByLabel('To date').fill('2026-11-25')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page).toHaveURL(/from=2026-11-10/)
  await expect(page.getByText('Showing 2 of 3 applications')).toBeVisible()
  await expect(applicant(page, 'Demo Job Seeker')).toHaveCount(0)
  // Inclusive end date, compared by UTC day (23:30 UTC on Nov 25 still counts).
  await expect(applicant(page, 'Unnamed applicant')).toBeVisible()

  // Only a start date.
  await page.getByLabel('From date').fill('2026-11-20')
  await page.getByLabel('To date').fill('')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page.getByText('Showing 1 of 3 applications')).toBeVisible()
  await expect(applicant(page, 'Unnamed applicant')).toBeVisible()

  // Status and date combine.
  await page.getByLabel('From date').fill('2026-11-01')
  await page.getByLabel('To date').fill('2026-11-30')
  await filterForm(page).getByLabel('Status').selectOption('Applied')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page.getByText('Showing 1 of 3 applications')).toBeVisible()
  await expect(applicant(page, 'Demo Job Seeker')).toBeVisible()

  // A range with no applications.
  await filterForm(page).getByLabel('Status').selectOption('')
  await page.getByLabel('From date').fill('2026-10-01')
  await page.getByLabel('To date').fill('2026-10-31')
  await page.getByRole('button', { name: 'Apply filters' }).click()
  await expect(page.getByRole('heading', { name: 'No applications match these filters' })).toBeVisible()

  // Show all applications clears every filter, including the form fields.
  await page.getByRole('link', { name: 'Show all applications' }).first().click()
  await expect(page).toHaveURL(`${base}/recruiter/jobs/${job.id}/applications`)
  await expect(page.getByText('3 applications', { exact: true })).toBeVisible()
  await expect(filterForm(page).getByLabel('Status')).toHaveValue('')
  await expect(page.getByLabel('From date')).toHaveValue('')
  await expect(page.getByLabel('To date')).toHaveValue('')

  // A reversed range is swapped, and an invalid date in the URL is ignored.
  await page.goto(`${base}/recruiter/jobs/${job.id}/applications?from=2026-11-25&to=2026-11-10`)
  await expect(page.getByText('Showing 2 of 3 applications')).toBeVisible()
  await page.goto(`${base}/recruiter/jobs/${job.id}/applications?from=2026-02-31`)
  await expect(page.getByText('3 applications', { exact: true })).toBeVisible()
})

test('job seekers and other recruiters cannot open the applications page', async ({ browser }) => {
  for (const email of ['jobseeker@example.test', 'other-recruiter@example.test']) {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto(base + '/login')
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Password').fill('any-password')
    await page.getByRole('button', { name: 'Log in' }).click()
    await page.waitForURL(url => url.pathname !== '/login')
    await page.goto(`${base}/recruiter/jobs/${job.id}/applications`)
    await expect(page.getByText('Demo Job Seeker')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Applications for QA Analyst' })).toHaveCount(0)
    await context.close()
  }
})