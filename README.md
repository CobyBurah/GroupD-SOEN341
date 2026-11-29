# GroupD-SOEN341-Team Members
<li>Noah Dahan noah11dahan-cpu </li>
<li>Nour Belkacemi NourBelka</li>
<li>Eldar Sadeghi EldarSadeghi</li>
<li>Coby Burah CobyBurah</li>
<li>Parsa Morshedlou bluwine </li>
<li>Sabrina Marsillo sm3339</li>

# Project Description
CareerConnect is a web application designed to make job searching easier for everyone. Users can create and manage their profiles, search and apply for jobs, and track their applications. The goal is to help both job seekers and recruiters stay organized by keeping everything in one place.

# Identified Problem
It is difficult for job seekers to keep track of their job search activities when they apply for a number of positions on various websites. Application deadlines, which resume version was sent, the dates of interviews, and the status of each application can be hard to keep track of. It can also be challenging for applicants to know if their resumes fit a job's requirements. Recruiters have similar problems, and they need a simple or easier way to post job openings and track applications. Given these problems, a platform that can help organize job searches, track applications and improve communication between job seekers and recruiters would make it much more beneficial.

# Proposed Solution
CareerConnect will provide a single online platform where job seekers can create profiles, manage resumes, look for job openings, easily apply for jobs, and keep track of their progress. Recruiters will be able to post job listing and track the job applicants being received. This platform will also be able to have reminders and AI-powered tools to help users stay organized and make their job search much easier.

# Technologies
<li> Programming Language: TypeScript</li>
<li> Framework: Next.js </li>
<li> Database: Supabase</li>
<li> Deployment: Vercel</li>
<li> Location Search: Geoapify</li>
<li> Generative AI: Ollama running <code>llama3.1:8b</code> locally (resume feedback and job matching)</li>
<li> Testing: node:test with PGlite (in-process PostgreSQL) and Playwright</li>
<li> CI and static analysis: GitHub Actions, CodeQL, npm audit, ESLint, TypeScript</li>

# Setup Instructions
## Accessing CareerConnect

CareerConnect will be deployed online using Vercel.

To access the application:
1. Open the CareerConnect website using a modern web browser such as Google Chrome, Safari, Microsoft Edge, or Firefox.
2. Click **Register** to create an account and enter the required information.
3. Log in using the email address and password associated with the account.
4. Once logged in, users can access the available CareerConnect features.

## Running CareerConnect Locally

### Requirements
Before running the project locally, make sure the following are installed:
- Node.js
- npm
- Git
- Access to the Supabase project (see Database Setup)
- A Geoapify API key, used for location suggestions when recruiters post a job

### Installation

1. Clone the GitHub repository:
   ````bash
   git clone https://github.com/CobyBurah/GroupD-SOEN341.git
   ````

2. Navigate into the project folder:
   ````bash
   cd GroupD-SOEN341
   ````

3. Install the project dependencies:
   ````bash
   npm ci
   ````

4. Create a `.env.local` file in the root of the project and use `.env.example` as a template.
5. Fill in the environment variables (see the table below).
6. If you are using a new Supabase project, set up the database (see [Database Setup](#database-setup)).
7. Start the development server:
   ````bash
   npm run dev
   ````
8. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | What it is | Where to find it |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | The URL of the Supabase project | Supabase dashboard → **Connect** or **Settings → API Keys** |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | The public (publishable) key of the Supabase project | Supabase dashboard → **Settings → API Keys** |
| `GEOAPIFY_API_KEY` | Yes, for posting jobs | Key for the city suggestions in the recruiter job form. Without it, recruiters can't choose a location. | Your Geoapify account → **Projects → API keys** |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public base URL used in password-reset links. Defaults to the address you're browsing from. | Your deployed site URL (e.g. the Vercel URL) |
| `OLLAMA_BASE_URL` | Optional, for the AI features | Address of the local Ollama server. Defaults to `http://127.0.0.1:11434`. | See [AI features](#ai-features-local-ollama) |
| `OLLAMA_MODEL` | Optional, for the AI features | Ollama model used for resume feedback and job matching. Defaults to `llama3.1:8b`. | See [AI features](#ai-features-local-ollama) |

After changing `.env.local`, stop the server (**Ctrl + C**) and run `npm run dev` again so the new values are loaded.

## Database Setup

This is only needed if you are using a **new** Supabase project or if new migrations were added since you last set it up.

### 1. Run the migrations (in order)

The database structure lives in `supabase/migrations/`. Open the Supabase dashboard → **SQL Editor**, then copy, paste and run each file **one at a time, in number order**. Each migration builds on the ones before it.

| # | File | What it adds |
|---|---|---|
| 0001 | `0001_profiles.sql` | Profiles table (one per user, with their role: job seeker or recruiter), created automatically on sign up |
| 0002 | `0002_delete_account.sql` | Lets a user permanently delete their own account |
| 0003 | `0003_sync_profile_name.sql` | Keeps the user's display name in sync with their profile |
| 0004 | `0004_professional_profile.sql` | Headline, location and bio fields for job seeker profiles |
| 0005 | `0005_resumes.sql` | Private storage bucket and table for resume files |
| 0006 | `0006_jobs.sql` | Jobs table, each job owned by the recruiter who posted it |
| 0007 | `0007_recruiter_job_management.sql` | Recruiters create, edit and soft-delete their own postings |
| 0008 | `0008_applications.sql` | Job applications (with the selected resume), starting as *Applied* |
| 0009 | `0009_recruiter_application_review.sql` | Recruiters review applications and update their status |
| 0010 | `0010_under_review_status.sql` | Adds the *Under Review* status |
| 0011 | `0011_favourites.sql` | Saved jobs / favourites for job seekers |
| 0012 | `0012_job_location_fields.sql` | City, region and country fields for job locations |
| 0013 | `0013_workplace_type.sql` | Workplace type (on-site, hybrid, remote) for jobs |
| 0014 | `0014_application_history.sql` | Application status history and seeker withdrawal |
| 0015 | `0015_submitted_resume_versions.sql` | Preserves submitted resume versions and restricts access to retained files |
| 0016 | `0016_resume_feedback.sql` | Stores AI-generated resume feedback for job seekers |
| 0017 | `0017_notifications.sql` | Private notifications, application-event alerts and deadline reminders |
| 0018 | `0018_dual_roles.sql` | Multiple roles per account and active-role switching |
| 0019 | `0019_job_archive.sql` | Archive/restore postings and exclude closed postings from new activity |
| 0020 | `0020_security_hardening.sql` | Restricts helper function access and hardens database policies |
| 0021 | `0021_application_deadline.sql` | The database rejects applications to postings whose application deadline has passed |

A migration that ran successfully says **"Success. No rows returned."** If one fails, fix the error before moving on to the next one.

The team Supabase project already has all 21 migrations applied. They were run in the SQL Editor, so Supabase's own migration history only records two of them: do not run `supabase db push` against the team project, because it would try to apply the others again.

### 2. Add the sample jobs

`scripts/sql/seed-jobs.sql` adds 12 sample jobs so the job list, search and filters have data to show. It is kept outside the migrations folder because it is test data, not part of the database structure. Run it **after all the migrations**.

Every job must belong to a recruiter. Jobs posted through the recruiter dashboard are linked to the recruiter automatically, but this file is a SQL script, so it uses the id of the team's test recruiter account.

On a new Supabase project, the database starts empty, so you need to create a recruiter first:

1. Run the app and **sign up as a recruiter**.
2. In Supabase, go to **Table Editor → profiles** and copy the `id` of that recruiter.
3. In `scripts/sql/seed-jobs.sql`, replace the id `b7198249-22d3-4187-8d7b-284476c8a656` with your recruiter's id. Don't commit this change.
4. Paste the file into the **SQL Editor** and run it.

The sample jobs don't include a workplace type. To mark the two remote sample jobs as remote (like migration 0013 does for existing jobs), run:

```sql
update public.jobs
set workplace_type = 'remote', location = null
where lower(location) = 'remote';
```

### AI features (local Ollama)

CareerConnect has two generative AI features, both generated by a model running locally with [Ollama](https://ollama.com), so no API key or paid account is needed and resume text never leaves the machine:

- **AI resume feedback** (US-18): on the Resumes page, a job seeker gets a summary, strengths and improvements for an uploaded resume.
- **AI job matching** (US-21): on the AI matches page, a job seeker picks a resume and gets open postings ranked with a match score, reasons and skills to strengthen.

Without Ollama the rest of the app works normally; the AI buttons just report that the service is unavailable. How each feature was validated is documented in [docs/ai-validation](docs/ai-validation/).

1. Install Ollama from [ollama.com](https://ollama.com/download).
2. Download the model:
   ```bash
   ollama pull llama3.1:8b
   ```
3. Make sure the Ollama server is running at [http://127.0.0.1:11434](http://127.0.0.1:11434) (the desktop app starts it automatically; otherwise run `ollama serve`). Opening that address should show "Ollama is running".
4. In `.env.local`, set (these are also the defaults):
   ```
   OLLAMA_BASE_URL=http://127.0.0.1:11434
   OLLAMA_MODEL=llama3.1:8b
   ```
5. Apply migration `0016_resume_feedback.sql` in the Supabase **SQL Editor** (see [Run the migrations](#1-run-the-migrations-in-order)).
6. Restart `npm run dev`.
7. Before a demo, load the model into memory so the first request is fast:
   ```bash
   ollama run llama3.1:8b "hi" --keepalive 60m
   ```

Only text-based PDF and DOCX resumes can be used; scanned images contain no readable text.

### Checks and Continuous Integration

GitHub Actions runs separate workflows in `.github/workflows/` for lint, typecheck, unit tests, build, browser tests, dependency audit, CodeQL and PR traceability. Migration checks run when migration-related paths change or when manually dispatched. See [CI/CD](docs/quality/ci-cd.md) for details. The local checks below use an in-process database or a synthetic browser fixture; they do not require access to the shared Supabase project:

```bash
npm run lint        # ESLint (Next.js core-web-vitals + TypeScript rules)
npm run typecheck   # tsc --noEmit
npm test            # unit tests (in-process PostgreSQL via PGlite)
npm run build       # production build
npm run build:test    # build against the local fake Supabase used by the browser tests
npm run test:browser  # Playwright browser tests (run `npm run build:test` first; first time: npx playwright install chromium)
```

# Repository structure

| Location | Contents |
|---|---|
| `src/app/` | Next.js pages, layouts and frontend components; colocated server actions handle form submissions |
| `src/app/api/` | Backend HTTP route handlers |
| `src/lib/` | Shared domain logic, validation and Supabase clients (some helpers are also used by the frontend) |
| `supabase/migrations/` | Ordered database schema, functions, storage setup and access policies |
| `tests/` | Unit/database tests; `tests/browser/` holds Playwright tests and `tests/fixtures/` local test services |
| `docs/` | Feature guides, acceptance specifications, evidence and quality documentation; start at the [documentation index](docs/README.md) |
| `Meeting_Minutes/` | Team meeting records |
| `Sprint Deliverables/` | Workplans, contribution logs and sprint reports |
| `AI_Log/` | Each member's AI usage logs and supporting reports |
| `scripts/ci/` | CI helpers, including migration verification |
| `scripts/sql/` | Optional sample-data seed and read-only QA cleanup preview |
| `scripts/github/` | GitHub maintenance workflow documentation |
| `.github/workflows/` | CI and analysis workflows |
| `.github/ISSUE_TEMPLATE/` | User story, task, acceptance-test, bug and enhancement templates |
| Root configuration | Dependency lockfile, Next.js/TypeScript/ESLint/Playwright settings, environment example and Git conventions |

Before opening a PR, follow the [code-review guide](docs/quality/code-review.md). Never commit `.env` files, credentials or local tool state. SQL support scripts are separate from schema migrations; running the seed twice adds duplicate sample jobs. [QA cleanup](scripts/sql/README.md) requires a reviewed list under issue #203.

# Proposed Features
## Job Seeker Features
<li> Profile management </li>
<li> Resume upload and management </li>
<li> Job search and filtering </li>
<li> Job application submission </li>
<li> Applications status tracking </li>
<li> Application history dashboard </li>
<li> Applications deadline notifications and reminders </li>
<li> Saved jobs and favourites </li>
<li> Job search activity metrics: applications submitted over time (US-16) </li>
<li> In-app notifications: status changes, interview invitations and deadline reminders (US-17) </li>
<li> Generative AI feature: AI-powered resume feedback using a local Ollama model (US-18) </li>
<li> Generative AI feature: AI job matching that ranks open postings against a resume and profile, with reasons and skills to strengthen (US-21) </li>
<li> Application deadlines: postings close after their deadline, enforced by the database (migration 0021) </li>

## Recruiter Features
<li> Recruiter profile management </li>
<li> Job posting management: create, edit, archive, restore and delete postings, with application counts (US-05, US-20) </li>
<li> Filter received applications by status and date (US-19) </li>
<li> In-app notifications for new applications (US-17) </li>
<li> Application management </li>
<li> Application status updates </li>

## Shared Features
<li> User registration and authentication </li>
<li> Login and logout </li>
<li> Forgot password and password reset by email </li>
<li> Account deletion </li>
