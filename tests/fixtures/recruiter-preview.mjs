import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { matchesJobSearch, matchesJobSearchFilter, parseJobSearchFilter } from './job-search.mjs'

// Local-only fake HTTP service for UI integration. Actual RLS is tested separately
// against PostgreSQL in recruiter.test.mjs. No shared Supabase project is contacted.
const userId = '00000000-0000-0000-0000-000000000001'
const owner = { id: userId, aud: 'authenticated', role: 'authenticated', email: 'recruiter@example.test', app_metadata: { provider: 'email' }, user_metadata: {}, created_at: '2026-10-18T00:00:00Z' }
let jobs = []
let resumes = [], resumeSeq = 0
let favourites = []
let applications = []
let notifications = []
const storedFiles = new Map()
let server, app, appOutput = ''
let apiPort, appPort
const token = `${Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url')}.${Buffer.from(JSON.stringify({ sub: userId, aud: 'authenticated', role: 'authenticated', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) })).toString('base64url')}.local-test-signature`

const localSession = { access_token: token, refresh_token: 'local-test-refresh', expires_in: 3600, expires_at: Math.floor(Date.now()/1000)+3600, token_type: 'bearer', user: owner }

const seekerId = '00000000-0000-0000-0000-000000000003'
const seeker = { ...owner, id: seekerId, email: 'jobseeker@example.test', user_metadata: { full_name: 'Demo Job Seeker' } }
const otherRecruiter = { ...owner, id: '00000000-0000-0000-0000-000000000002', email: 'other-recruiter@example.test' }
const otherSeeker = { ...seeker, id: '00000000-0000-0000-0000-000000000004', email: 'other-seeker@example.test' }
const previewUsers = [owner, seeker, otherRecruiter, otherSeeker]
function sessionFor(user) {
  const claims = { sub: user.id, email: user.email, aud: 'authenticated', role: 'authenticated', exp: Math.floor(Date.now()/1000)+3600, iat: Math.floor(Date.now()/1000) }
  const access_token = `${Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url')}.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.local-test-signature`
  return { ...localSession, access_token, user }
}
function requestUser(req) {
  try {
    const claims = JSON.parse(Buffer.from((req.headers.authorization ?? '').split('.')[1], 'base64url').toString())
    return previewUsers.find(user => user.id === claims.sub) ?? owner
  } catch { return owner }
}

async function readBody(req) {
  const chunks = []; for await (const chunk of req) chunks.push(chunk)
  return Buffer.concat(chunks)
}
function forbidden(res) { res.statusCode = 403; return res.end(JSON.stringify({ code: '42501', message: 'new row violates row-level security policy for table "resumes"' })) }

// Resumes rows are scoped to the requesting user to mimic RLS; only job seekers may write.
async function handleResumes(req, res, url) {
  const user = requestUser(req)
  const filters = [...url.searchParams].filter(([key, value]) => !['select', 'order', 'limit', 'offset', 'columns'].includes(key) && value.startsWith('eq.'))
  const matches = row => row.user_id === user.id && filters.every(([key, value]) => String(row[key]) === value.slice(3))
  const representation = req.headers.prefer?.includes('return=representation')
  let rows
  if (req.method === 'POST') {
    if (user.id !== seekerId) return forbidden(res)
    const input = JSON.parse((await readBody(req)).toString() || '{}')
    rows = (Array.isArray(input) ? input : [input]).map(fields => {
      const now = new Date(Date.now() + resumeSeq++).toISOString()
      return { id: randomUUID(), created_at: now, updated_at: now, ...fields, user_id: user.id }
    })
    resumes.push(...rows)
  } else if (req.method === 'PATCH') {
    const fields = JSON.parse((await readBody(req)).toString() || '{}')
    rows = user.id === seekerId ? resumes.filter(matches) : []
    rows.forEach(row => Object.assign(row, fields, { id: row.id, user_id: row.user_id }))
  } else if (req.method === 'DELETE') {
    rows = user.id === seekerId ? resumes.filter(matches) : []
    resumes = resumes.filter(row => !rows.includes(row))
    for (const application of applications) {
      if (rows.some(row => row.id === application.resume_id)) application.resume_id = null
    }
  } else {
    rows = resumes.filter(matches)
    const [column, direction] = (url.searchParams.get('order') ?? '').split('.')
    if (column) rows = [...rows].sort((a, b) => (a[column] < b[column] ? -1 : a[column] > b[column] ? 1 : 0) * (direction === 'desc' ? -1 : 1))
  }
  if (req.method !== 'GET' && req.method !== 'HEAD' && !representation) { res.statusCode = req.method === 'POST' ? 201 : 204; return res.end() }
  if (req.headers.accept?.includes('application/vnd.pgrst.object+json')) {
    if (rows.length !== 1) { res.statusCode = 406; return res.end(JSON.stringify({ code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned', details: `The result contains ${rows.length} rows` })) }
    return res.end(JSON.stringify(rows[0]))
  }
  if (req.method === 'POST') res.statusCode = 201
  res.end(JSON.stringify(rows))
}

// Minimal Storage API for the private "resumes" bucket (paths as used by @supabase/storage-js).
async function handleStorage(req, res, url) {
  const path = decodeURIComponent(url.pathname.slice('/storage/v1/object/'.length))
  const user = requestUser(req)
  const retained = key => resumes.some(r => r.storage_path === key) || applications.some(a => a.submitted_resume_path === key)
  if (req.method === 'DELETE' && path === 'resumes') {
    const { prefixes = [] } = JSON.parse((await readBody(req)).toString() || '{}')
    const removed = prefixes.filter(key => key.startsWith(`${user.id}/`) && !retained(key) && storedFiles.delete(key)).map(name => ({ name, bucket_id: 'resumes' }))
    return res.end(JSON.stringify(removed))
  }
  if (req.method === 'POST' && path.startsWith('list/resumes')) return res.end('[]')
  if (path.startsWith('sign/resumes/')) {
    const key = path.slice('sign/resumes/'.length)
    if (!storedFiles.has(key)) { res.statusCode = 400; return res.end(JSON.stringify({ statusCode: '404', error: 'not_found', message: 'Object not found' })) }
    if (req.method === 'POST') {
      const allowed = key.startsWith(`${user.id}/`) || applications.some(a => a.submitted_resume_path === key && jobs.some(j => j.id === a.job_id && j.recruiter_id === user.id))
      if (!allowed) { res.statusCode = 403; return res.end(JSON.stringify({ message: 'Not permitted' })) }
      return res.end(JSON.stringify({ signedURL: `/object/sign/resumes/${key}?token=local-test-token` }))
    }
    const file = storedFiles.get(key)
    res.setHeader('content-type', file.type)
    return res.end(file.bytes)
  }
  if (req.method === 'POST' && path.startsWith('resumes/')) {
    const key = path.slice('resumes/'.length)
    if (requestUser(req).id !== seekerId || !key.startsWith(`${seekerId}/`)) { res.statusCode = 403; return res.end(JSON.stringify({ statusCode: '403', error: 'Unauthorized', message: 'new row violates row-level security policy' })) }
    const body = await readBody(req)
    const contentType = req.headers['content-type'] ?? 'application/octet-stream'
    let file = { bytes: body, type: contentType }
    if (contentType.startsWith('multipart/form-data')) {
      const blob = [...(await new Response(body, { headers: { 'content-type': contentType } }).formData()).values()].find(value => typeof value !== 'string')
      file = { bytes: Buffer.from(await blob.arrayBuffer()), type: blob.type || 'application/octet-stream' }
    }
    if (retained(key)) { res.statusCode = 403; return res.end(JSON.stringify({ message: 'Referenced file is immutable' })) }
    storedFiles.set(key, file)
    return res.end(JSON.stringify({ Key: `resumes/${key}`, Id: randomUUID() }))
  }
  res.statusCode = 404; res.end(JSON.stringify({ statusCode: '404', error: 'not_found', message: 'Object not found' }))
}

// Favourites rows are scoped to the requesting user to mimic RLS; select=job:jobs(*) embeds the active job.
async function handleFavourites(req, res, url) {
  const user = requestUser(req)
  const filters = [...url.searchParams].filter(([key, value]) => ['user_id', 'job_id'].includes(key) && value.startsWith('eq.'))
  const matches = row => row.user_id === user.id && filters.every(([key, value]) => row[key] === value.slice(3))
  if (req.method === 'POST') {
    const fields = JSON.parse((await readBody(req)).toString() || '{}')
    const job = jobs.find(j => j.id === fields.job_id && j.deleted_at === null && !j.archived_at)
    if (user.id !== seekerId || fields.user_id !== user.id || !job) { res.statusCode = 403; return res.end(JSON.stringify({ code: '42501', message: 'new row violates row-level security policy for table "favourites"' })) }
    if (favourites.some(row => row.user_id === user.id && row.job_id === job.id)) { res.statusCode = 409; return res.end(JSON.stringify({ code: '23505', message: 'duplicate key value violates unique constraint "favourites_pkey"' })) }
    favourites.push({ user_id: user.id, job_id: job.id, created_at: new Date(Date.now() + favourites.length).toISOString() })
    res.statusCode = 201; return res.end()
  }
  if (req.method === 'DELETE') { favourites = favourites.filter(row => !matches(row)); res.statusCode = 204; return res.end() }
  const embed = (url.searchParams.get('select') ?? '').includes('jobs(')
  const rows = favourites.filter(matches).sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .map(row => embed ? { created_at: row.created_at, job: jobs.find(j => j.id === row.job_id && j.deleted_at === null) ?? null } : row)
  res.end(JSON.stringify(rows))
}

// In-memory notification fixture. Real trigger/RLS behavior is tested in PostgreSQL.
function addNotification(user_id, kind, message, href, reminder_key = null) {
  if (reminder_key && notifications.some(n => n.user_id === user_id && n.reminder_key === reminder_key)) return
  notifications.push({ id: randomUUID(), user_id, kind, message, href, reminder_key,
    created_at: new Date(Date.now() + notifications.length).toISOString(), read_at: null })
}
function refreshReminders(user) {
  if (![seekerId, otherSeeker.id].includes(user.id)) return
  const today = new Date().toISOString().slice(0, 10)
  const end = new Date(Date.parse(today) + 3 * 86400000).toISOString().slice(0, 10)
  for (const job of jobs) {
    if (job.deleted_at || job.archived_at || !job.application_deadline || job.application_deadline < today || job.application_deadline > end) continue
    if (!favourites.some(f => f.user_id === user.id && f.job_id === job.id) && !applications.some(a => a.user_id === user.id && a.job_id === job.id)) continue
    addNotification(user.id, 'deadline', `Application deadline for ${job.title}: ${job.application_deadline} (UTC).`, `/jobs/${job.id}`, `${job.id}:${job.application_deadline}`)
  }
}
async function handleNotifications(req, res, url) {
  const user = requestUser(req)
  let rows = notifications.filter(n => n.user_id === user.id)
  const idFilter = url.searchParams.get('id')
  if (idFilter?.startsWith('eq.')) rows = rows.filter(n => n.id === idFilter.slice(3))
  if (url.searchParams.get('read_at') === 'is.null') rows = rows.filter(n => n.read_at === null)
  if (req.method === 'PATCH') {
    const { read_at } = JSON.parse((await readBody(req)).toString())
    rows.forEach(n => { n.read_at = read_at })
    res.statusCode = 204; return res.end()
  }
  const count = rows.length
  const limit = Number(url.searchParams.get('limit') ?? count)
  rows.sort((a,b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id))
  res.setHeader('content-range', `${count ? `0-${count-1}` : '*'}/${count}`)
  if (req.method === 'HEAD') return res.end()
  res.end(JSON.stringify(rows.slice(0, limit)))
}

// Applications mimic RLS: seekers see and withdraw their own, recruiters see and update
// status on their jobs' applications. Every status change is appended to the row's history.
async function handleApplications(req, res, url) {
  const user = requestUser(req)
  const filters = [...url.searchParams].filter(([key, value]) => ['id', 'user_id', 'job_id'].includes(key) && value.startsWith('eq.'))
  const visible = row => row.user_id === user.id || jobs.some(j => j.id === row.job_id && j.recruiter_id === user.id)
  const matches = row => visible(row) && filters.every(([key, value]) => row[key] === value.slice(3))
  const deny = () => { res.statusCode = 403; return res.end(JSON.stringify({ code: '42501', message: 'new row violates row-level security policy for table "applications"' })) }
  let rows
  if (req.method === 'POST') {
    const fields = JSON.parse((await readBody(req)).toString() || '{}')
    const job = jobs.find(j => j.id === fields.job_id && j.deleted_at === null && !j.archived_at)
    const resume = resumes.find(r => r.id === fields.resume_id && r.user_id === user.id)
    if (user.id !== seekerId || fields.user_id !== user.id || !job || !resume) return deny()
    if (applications.some(row => row.user_id === user.id && row.job_id === job.id)) { res.statusCode = 409; return res.end(JSON.stringify({ code: '23505', message: 'duplicate key value violates unique constraint "applications_job_id_user_id_key"' })) }
    const created_at = new Date(Date.now() + applications.length).toISOString()
    applications.push({ id: randomUUID(), job_id: job.id, user_id: user.id, resume_id: resume.id,
      submitted_resume_name: resume.file_name, submitted_resume_path: resume.storage_path, resume_snapshot_is_legacy: false,
      status: 'Applied', created_at, history: [{ status: 'Applied', changed_at: created_at }] })
    addNotification(job.recruiter_id, 'new_application', `New application for ${job.title}.`, `/recruiter/jobs/${job.id}/applications`)
    res.statusCode = 201; return res.end()
  }
  if (req.method === 'PATCH') {
    const { status } = JSON.parse((await readBody(req)).toString() || '{}')
    rows = applications.filter(row => matches(row) && jobs.some(j => j.id === row.job_id && j.recruiter_id === user.id))
    for (const row of rows) {
      if (row.status !== status) {
        row.history.push({ status, changed_at: new Date().toISOString() })
        const job = jobs.find(j => j.id === row.job_id)
        addNotification(row.user_id, status === 'Interview' ? 'interview' : 'application_status',
          status === 'Interview' ? `Interview invitation: your application for ${job.title} is now at Interview. Check the posting and contact the recruiter for details.` : `Your application for ${job.title} is now ${status}.`, '/applications')
      }
      row.status = status
    }
  } else if (req.method === 'DELETE') {
    rows = applications.filter(row => matches(row) && row.user_id === user.id)
    applications = applications.filter(row => !rows.includes(row))
  } else {
    rows = applications.filter(matches).sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
  }
  const select = url.searchParams.get('select') ?? ''
  const output = rows.map(({ history, ...row }) => ({
    ...row,
    ...(select.includes('jobs(') && { job: jobs.find(j => j.id === row.job_id && j.deleted_at === null) ?? null }),
    ...(select.includes('resumes(') && { resume: (r => r ? { id: r.id, file_name: r.file_name } : null)(resumes.find(r => r.id === row.resume_id)) }),
    ...(select.includes('application_status_history(') && { history }),
  }))
  if (req.headers.accept?.includes('application/vnd.pgrst.object+json')) {
    if (output.length !== 1) { res.statusCode = 406; return res.end(JSON.stringify({ code: 'PGRST116', message: 'No rows', details: 'The result contains 0 rows' })) }
    return res.end(JSON.stringify(output[0]))
  }
  res.end(JSON.stringify(output))
}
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
export async function startPreview({ paginateJobs = false, notificationSeed = [] } = {}) {
  jobs = []; resumes = []; resumeSeq = 0; favourites = []; applications = []; notifications = structuredClone(notificationSeed); storedFiles.clear()
  server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost')
    res.setHeader('content-type', 'application/json')
    if (url.pathname === '/auth/v1/token') {
      let body = ''; for await (const chunk of req) body += chunk
      const input = JSON.parse(body || '{}')
      if (url.searchParams.get('grant_type') === 'pkce') {
        // Default-template email links: /auth/callback exchanges the code for a session.
        if (input.auth_code === 'expired' || !input.code_verifier) {
          res.statusCode = 400
          return res.end(JSON.stringify({ code: 400, error_code: 'flow_state_not_found', msg: 'invalid flow state' }))
        }
        return res.end(JSON.stringify(sessionFor(seeker)))
      }
      return res.end(JSON.stringify(sessionFor(previewUsers.find(user => user.email === input.email) ?? owner)))
    }
    if (url.pathname === '/auth/v1/logout') { res.statusCode = 204; return res.end() }
    if (url.pathname === '/auth/v1/recover') return res.end('{}')
    if (url.pathname === '/auth/v1/verify') {
      // Recovery email links: any token_hash except "expired" signs in the demo job seeker.
      let body = ''; for await (const chunk of req) body += chunk
      if (JSON.parse(body || '{}').token_hash === 'expired') {
        res.statusCode = 403
        return res.end(JSON.stringify({ code: 403, error_code: 'otp_expired', msg: 'Email link is invalid or has expired' }))
      }
      return res.end(JSON.stringify(sessionFor(seeker)))
    }
    if (url.pathname === '/auth/v1/user') return res.end(JSON.stringify(requestUser(req)))
    if (url.pathname === '/rest/v1/profiles') {
      const user = requestUser(req)
      // Recruiters list applicants with id=in.(...): answer with the seeker's profile.
      if (url.searchParams.get('id')?.startsWith('in.')) {
        const ids = url.searchParams.get('id').slice(4, -1).split(',')
        const named = [{ id: seekerId, full_name: 'Demo Job Seeker', headline: '', location: '' }, { id: otherSeeker.id, full_name: 'Other Job Seeker', headline: 'Data analyst', location: 'Laval, QC' }]
        return res.end(JSON.stringify(named.filter(profile => ids.includes(profile.id)))) 
           }
      const isSeeker = [seekerId, otherSeeker.id].includes(user.id)
      const role = isSeeker ? 'job_seeker' : 'recruiter'
      return res.end(JSON.stringify({ id: user.id, role, roles: [role], full_name: isSeeker ? 'Demo Job Seeker' : 'Demo Recruiter', headline: '', location: '', bio: '' }))
    }
    // Preview accounts hold a single role, so "Log in as" never changes the active role.
    if (url.pathname === '/rest/v1/rpc/set_active_role') {
      const user = requestUser(req)
      return res.end(JSON.stringify([seekerId, otherSeeker.id].includes(user.id) ? 'job_seeker' : 'recruiter'))
    }
    if (url.pathname === '/rest/v1/rpc/refresh_deadline_reminders') {
      refreshReminders(requestUser(req)); return res.end('null')
    }
    if (url.pathname === '/rest/v1/notifications') return handleNotifications(req, res, url)
    if (url.pathname === '/rest/v1/resumes') return handleResumes(req, res, url)
    if (url.pathname.startsWith('/storage/v1/object/')) return handleStorage(req, res, url)
    if (url.pathname === '/rest/v1/applications') return handleApplications(req, res, url)
    if (url.pathname === '/rest/v1/favourites') return handleFavourites(req, res, url)
    // No saved AI feedback; generation is mocked per test at the browser level.
    if (url.pathname === '/rest/v1/resume_feedback') return res.end('[]')
    if (url.pathname !== '/rest/v1/jobs') { res.statusCode = 404; return res.end('{}') }
    const matches = job => ['id', 'recruiter_id'].every(field => !url.searchParams.has(field) || url.searchParams.get(field) === `eq.${job[field]}`)
      && (url.searchParams.get('deleted_at') !== 'is.null' || job.deleted_at === null)
      && (url.searchParams.get('archived_at') !== 'is.null' || !job.archived_at)
    let rows
    if (req.method === 'POST' || req.method === 'PATCH') {
      let body = ''; for await (const chunk of req) body += chunk
      const fields = JSON.parse(body)
      if (req.method === 'POST') {
        const created = { ...fields, id: randomUUID(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), deleted_at: null, archived_at: null }
        jobs.push(created); rows = [created]
      } else {
        rows = jobs.filter(matches)
        rows.forEach(job => Object.assign(job, fields))
      }
    } else rows = jobs.filter(matches)
    if (req.headers.accept?.includes('application/vnd.pgrst.object+json')) {
      if (rows.length !== 1) { res.statusCode = 406; return res.end(JSON.stringify({ code: 'PGRST116', message: 'No rows', details: 'The result contains 0 rows' })) }
      return res.end(JSON.stringify(rows[0]))
    }
    if (paginateJobs && req.method === 'GET') {
      for (const column of ['category', 'employment_type', 'workplace_type']) {
        const filter = url.searchParams.get(column)
        if (filter?.startsWith('in.(')) {
          const values = filter.slice(4, -1).split(',').map(value => value.replace(/^"|"$/g, ''))
          rows = rows.filter(row => values.includes(row[column]))
        }
      }
      const location = url.searchParams.get('location')
      if (location?.startsWith('ilike.') || location?.startsWith('imatch.')) {
        const [operator, ...pattern] = location.split('.')
        rows = rows.filter(row => matchesJobSearch(row.location, { operator, pattern: pattern.join('.') }))
      }
      // PostgREST ANDs repeated or= groups (keyword search and open deadline).
      for (const group of url.searchParams.getAll('or')) {
        try {
          const conditions = parseJobSearchFilter(group)
          rows = rows.filter(row => matchesJobSearchFilter(row, conditions))
        } catch {
          res.statusCode = 400
          return res.end(JSON.stringify({ code: 'PGRST100', message: 'Invalid keyword filter' }))
        }
      }
      const total = rows.length
      const ordering = (url.searchParams.get('order') ?? '').split(',').filter(Boolean).map(value => value.split('.'))
      if (ordering.length) rows = [...rows].sort((a, b) => {
        for (const [column, direction] of ordering) {
          const comparison = (a[column] < b[column] ? -1 : a[column] > b[column] ? 1 : 0) * (direction === 'desc' ? -1 : 1)
          if (comparison) return comparison
        }
        return 0
      })
      const offset = Number(url.searchParams.get('offset') ?? 0)
      const limit = Number(url.searchParams.get('limit') ?? total)
      rows = rows.slice(offset, offset + limit)
      if (req.headers.prefer?.includes('count=exact')) {
        res.setHeader('content-range', `${rows.length ? `${offset}-${offset + rows.length - 1}` : '*'}/${total}`)
      }
    }
    res.end(JSON.stringify(rows))
  })
  apiPort = Number(process.env.E2E_SUPABASE_PORT ?? 54329)
await new Promise((resolve, reject) => {
  server.once('error', reject)
  server.listen(apiPort, '127.0.0.1', () => {
    server.off('error', reject)
    resolve()
  })
})
  const reservation = createServer()
  await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve))
  appPort = reservation.address().port
  await new Promise(resolve => reservation.close(resolve))
  app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(appPort)], {
    env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${apiPort}`, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'local-test-key' },
  })
  app.stdout.on('data', chunk => { appOutput += chunk })
  app.stderr.on('data', chunk => { appOutput += chunk })
  let ready = false
  for (let i = 0; i < 100; i++) {
    try { const response = await fetch(`http://127.0.0.1:${appPort}/login`); if (response.ok) { ready = true; break } } catch {}
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  if (!ready) throw new Error(appOutput)
  return { appPort, apiPort, session: localSession, close: async () => { app?.kill(); await new Promise(resolve => server.close(resolve)) } }
}

if (process.argv.includes('--serve')) {
  const notificationSeed = process.argv.includes('--unread-demo')
    ? (await import('./unread-inbox.mjs')).unreadInboxSeed()
    : []
  const preview = await startPreview({ notificationSeed })
  console.log(`Local fixture preview: http://127.0.0.1:${preview.appPort}`)
  console.log('Sign in with recruiter@example.test or jobseeker@example.test and any password. Uses synthetic local data only.')
  process.on('SIGTERM', async () => { await preview.close(); process.exit(0) })
}


