import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { startPreview } from './recruiter-preview.mjs'

export async function startSprint4Preview() {
  const preview = await startPreview()
  const api = `http://127.0.0.1:${preview.apiPort}`
  async function request(path, { token, method = 'GET', body, contentType = 'application/json' } = {}) {
    const response = await fetch(api + path, {
      method,
      headers: {
        'Content-Type': contentType,
        Prefer: 'return=representation',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : contentType === 'application/json' ? JSON.stringify(body) : body,
    })
    if (!response.ok) throw new Error(`Demo setup failed at ${path} (HTTP ${response.status})`)
    const text = await response.text()
    return text ? JSON.parse(text) : null
  }
  try {
    const recruiter = await request('/auth/v1/token', { method: 'POST', body: { email: 'recruiter@example.test' } })
    const seeker = await request('/auth/v1/token', { method: 'POST', body: { email: 'jobseeker@example.test' } })
    const pdf = await readFile(new URL('../../docs/demo/assets/demo-resume.pdf', import.meta.url))
    const storagePath = `${seeker.user.id}/sprint4-demo.pdf`
    await request('/storage/v1/object/resumes/' + storagePath, {
      method: 'POST', token: seeker.access_token, body: pdf, contentType: 'application/pdf',
    })
    const [resume] = await request('/rest/v1/resumes', {
      method: 'POST', token: seeker.access_token,
      body: { file_name: 'demo-resume.pdf', storage_path: storagePath, mime_type: 'application/pdf', size_bytes: pdf.length },
    })
    const deadline = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10)
    const titles = ['Frontend Developer', 'Data Analyst', 'QA Engineer', 'Backend Developer', 'Developer Intern', 'Accessibility Developer', 'Marketing Assistant']
    const statuses = ['Interview', 'Offered', 'Rejected', 'Under Review', 'Applied']
    const jobs = []
    for (const [index, title] of titles.entries()) {
      const [job] = await request('/rest/v1/jobs', {
        method: 'POST', token: recruiter.access_token,
        body: {
          recruiter_id: recruiter.user.id,
          title: 'DEMO ' + title,
          company: 'CareerConnect Demo',
          description: 'Synthetic demonstration posting. Work with TypeScript, React, SQL and accessible web interfaces.',
          category: 'Software Development',
          employment_type: index === 4 ? 'internship' : 'full_time',
          workplace_type: 'remote',
          location: null,
          application_deadline: index === 5 ? deadline : null,
        },
      })
      jobs.push(job)
      if (index < statuses.length) {
        await request('/rest/v1/applications', {
          method: 'POST', token: seeker.access_token,
          body: { user_id: seeker.user.id, job_id: job.id, resume_id: resume.id },
        })
        if (statuses[index] !== 'Applied') {
          await request('/rest/v1/applications?job_id=eq.' + job.id, {
            method: 'PATCH', token: recruiter.access_token, body: { status: statuses[index] },
          })
        }
      }
    }
    for (const job of [jobs[0], jobs[5]]) {
      await request('/rest/v1/favourites', {
        method: 'POST', token: seeker.access_token, body: { user_id: seeker.user.id, job_id: job.id },
      })
    }
    return { ...preview, jobs, resumeId: resume.id }
  } catch (error) {
    await preview.close()
    throw error
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const preview = await startSprint4Preview()
  console.log(`Sprint 4 local preview: http://127.0.0.1:${preview.appPort}`)
  console.log('Use jobseeker@example.test or recruiter@example.test with any password.')
  console.log('Seven synthetic jobs, one readable resume, five application statuses and two saved jobs. Restart to reset.')
  console.log('This fixture simulates Supabase. Dual-role switching and genuine AI generation need the live demo setup in docs/demo/sprint4.md.')
  const close = async () => { await preview.close(); process.exit(0) }
  process.once('SIGINT', close)
  process.once('SIGTERM', close)
}
