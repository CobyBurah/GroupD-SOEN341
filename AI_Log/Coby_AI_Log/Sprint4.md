# AI Log #1 - Sprint 4
Sunday November 29th, 2026

**Task ID/Title:**
- Task: Leaked password protection and `SECURITY DEFINER` review (#194)

**Purpose of AI Use:**
- Help me understand the two Supabase security advisor warnings
- Help me find an alternative since leaked password protection needs the Pro plan

**Claude Link to conversation:**
https://claude.ai/code/cshk_018uTSg3hESpjW9hYG5wNyimPTnshT5pLyxnQAYWZNMFWc

**AI-Suggested Content:**
- Claude suggested raising the Supabase Auth minimum password length from 6 to 8 to match the app, so the Auth API can't be used to set a shorter password
- Claude reviewed the 9 flagged `SECURITY DEFINER` functions and documented why each is safe in `docs/quality/static-analysis.md`

**Validation:**
- Confirmed in the Supabase dashboard that leaked password protection requires the Pro plan, and re-ran the security advisor after the change

**Decision:**
- I accepted the leaked password warning since we're on the Free plan, and changed the password length in the dashboard myself
- I kept all 9 functions as they are since they only act on the caller's own data

**Reflection:**
- This showed me that rules enforced only in the app aren't enough when users can call the Supabase API directly.

**Responsible Person:**
- Coby, who conducted the interaction and completed the security advisor review

# AI Log #2 - Sprint 4
Sunday November 29th, 2026

**Task ID/Title:**
- Task: Sprint 4 verification of Feature 1: authentication, profiles and resumes (#207)

**Purpose of AI Use:**
- Help me re-run the 11 Feature 1 acceptance tests (#85 to #95) on the final `main` build and record the evidence

**Claude Link to conversation:**
https://claude.ai/code/cshk_018uTSg3hESpjW9hYG5wNyimPTnshT5pLyxnQAYWZNMFWc

**AI-Suggested Content:**
- Claude ran the acceptance tests in Chromium against the team Supabase project and wrote up the results, logs and redacted screenshots in `docs/auth-profiles-resumes/acceptance/2026-11-29/`
- Claude noted 4 observations that don't fail any test

**Validation:**
- Ran `npm test` and all 147 unit tests passed, and all 11 acceptance tests passed
- Did the password reset test (#85) myself with a real recovery email

**Decision:**
- I didn't open bug issues for the 4 observations and left them for the team to decide on
- I kept passwords, recovery links and my personal email out of the evidence

**Reflection:**
- This showed me that testing against the real Supabase project catches things our automated tests can't, like my mail app's link preview using up the one-time reset link.

**Responsible Person:**
- Coby, who conducted the interaction and completed the Feature 1 verification
