# Static analysis

Sprint 4 adds static analysis to CI so security and quality problems are found on every pull request, not by hand. This page lists the tools, where to see their reports, and every finding with the commit that fixed it.

## Tools

| Tool | What it checks | Workflow | Runs on | Where to see results |
|---|---|---|---|---|
| **CodeQL** (`security-and-quality` queries) | Security vulnerabilities (injection, XSS, unsafe redirects, secrets) and code quality in TypeScript/JavaScript and in the GitHub Actions workflows | [`codeql.yml`](../../.github/workflows/codeql.yml) | PRs, pushes to `main`, weekly | **Security > Code scanning** on GitHub, and inline on the PR diff |
| **npm audit** | Known vulnerabilities (CVEs) in production dependencies, high severity and above fail the job | [`dependency-audit.yml`](../../.github/workflows/dependency-audit.yml) | PRs, pushes to `main`, weekly | Job log; `npm audit --omit=dev` locally |
| **Dependency review** | Blocks PRs that add a dependency with a known high-severity vulnerability (skipped with a notice until the repository owner enables the Dependency graph in Settings > Code security) | `dependency-audit.yml` | PRs | PR checks |
| **ESLint** (`eslint-config-next`, core web vitals + TypeScript rules) | Code style, React hooks rules, Next.js rules; warnings fail CI (`--max-warnings=0`) | [`lint.yml`](../../.github/workflows/lint.yml) | PRs, pushes to `main` | Job log and the `eslint-report` artifact |
| **TypeScript** (`tsc --noEmit`, strict mode) | Type errors | [`typecheck.yml`](../../.github/workflows/typecheck.yml) | PRs, pushes to `main` | Job log |

## Findings and fixes

Severity is the tool's own rating. Every fix is linked to its commit, issue and PR. Fill in the commit and PR links once each branch is merged.

| # | Finding | Tool | Severity | Fix | Issue / PR / commit | Status |
|---|---|---|---|---|---|---|
| 1 | `next` 16.3.6: remote code execution in Image Optimization and `use cache`, SSRF, cache poisoning and DoS advisories | npm audit | Critical | Upgrade to `next@16.4.6` and `eslint-config-next@16.4.6` | Issue: Maintenance upgrade Next.js / PR: `chore/upgrade-nextjs-security` / commit: _link_ | Fixed |
| 2 | `sharp` < 0.35.5 (CVE in bundled librsvg), pulled in by `next` | npm audit | High | `npm audit fix` after the Next.js upgrade | Same PR as #1 | Fixed |
| 3 | `source-map-js` 1.0.0 - 1.2.1, event-loop DoS | npm audit | High | `npm audit fix` | Same PR as #1 | Fixed |
| 4 | Workflows used `actions/checkout@v4`, `setup-node@v4`, `upload-artifact@v4`, which run on the deprecated Node 20 runtime | GitHub Actions warnings | Warning | Move to `@v5` actions | PR: `ci/split-workflows` / commit: _link_ | Fixed |
| 5 | Job search passed `%`, `_` and `\` to SQL `ILIKE` unescaped, and unquoted values into PostgREST `or()` filters (filter-syntax injection: a keyword with `,` or `)` could change the filter) | Manual review / testing | Medium | `escapeLikePattern()` and quoting of PostgREST values in `src/lib/jobs.ts` | Issue: Bug job search / PR: `fix/job-search-escaping` / commit: _link_ | Fixed |
| 6 | Application deadline not enforced by the database: any signed-in seeker could insert an application to an expired posting through the API | Manual review / testing | Medium | Migration `0021_application_deadline.sql` adds the check to the RLS insert policy | Issue: Bug deadline / PR: `fix/job-deadline-enforcement` / commit: _link_ | Fixed (migration must be applied in Supabase) |
| 6b | Prompt injection: instructions written inside a resume made the AI resume feedback return the attacker's summary with no improvements | AI validation (real model run) | Medium | System prompt treats the resume as data; feedback without improvements is rejected | Issue: Bug instructions in a resume / PR: `fix/ai-prompt-injection` / commit: _link_ | Fixed |
| 7 | Supabase Auth leaked-password protection disabled | Supabase security advisor | Warning | Cannot be enabled: the dashboard rejects it with "available on Pro Plans and up" and the project is on the Free plan. As a substitute, the Supabase Auth minimum password length was raised from 6 to 8 (Authentication > Email), so the server enforces the same rule as the app (`PASSWORD_MIN_LENGTH` in `src/lib/passwords.ts`) and a direct call to the Auth API can no longer set a shorter password | Issue: [#194](https://github.com/CobyBurah/GroupD-SOEN341/issues/194) | Accepted (needs Pro plan; mitigated) |
| 8 | `SECURITY DEFINER` functions callable by `authenticated`: `add_role`, `set_active_role`, `delete_own_account`, `refresh_deadline_reminders`, `owns_job`, `applied_to_my_jobs`, `resume_in_my_applications`, `resume_file_in_my_applications`, `resume_file_is_referenced` | Supabase security advisor | Warning | Intended. The first four are RPCs the app calls and they only act on the caller's own rows (`auth.uid()`). The other five are helpers used inside RLS and Storage policies, so signed-in users must be able to execute them; they only return a boolean. `owns_job` and the three that call it are limited to the caller's own job postings. `resume_file_is_referenced` is not limited to the caller, but resume paths are `<user id>/<random UUID>.<ext>`, so another user's path cannot be guessed. `0020_security_hardening.sql` pins `search_path` and revokes access from `anon`. Re-checked 2026-11-29 | Issue: [#194](https://github.com/CobyBurah/GroupD-SOEN341/issues/194) | Accepted (by design) |
| 9 | `js/user-controlled-bypass` ([alert #2](https://github.com/CobyBurah/GroupD-SOEN341/security/code-scanning/2), [alert #3](https://github.com/CobyBurah/GroupD-SOEN341/security/code-scanning/3)): in `src/app/auth/confirm/route.ts` the `?type=` value from the email link decides whether `verifyOtp` runs, and was cast to `EmailOtpType` without validation | CodeQL | High | `parseEmailOtpType()` in `src/lib/passwords.ts` only accepts the six types Supabase defines, with a unit test. The condition itself is not a security check: `verifyOtp` validates the one-time token hash on Supabase's side, so a crafted link without a valid hash never gets a session | Issue: [#191](https://github.com/CobyBurah/GroupD-SOEN341/issues/191) / PR: `fix/static-analysis-findings` | Fixed (input validated); remaining alert dismissed as a false positive with this reason |

### How to add a finding

1. Open the alert in **Security > Code scanning**.
2. Fix it on a branch, with the alert URL in the commit message, for example `fix: escape user input in X (CodeQL js/xss, alert #3)`.
3. Add a row above with the commit link. False positives: dismiss them in the tool with a reason and add a row with status "Dismissed" and the reason.
