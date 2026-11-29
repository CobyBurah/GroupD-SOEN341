# Sprint 4 AI Log - Responsible Person: Nour

## 1. 2026-11-22: Job Search Normalization and Escaping

**Task Title:** Job Search Normalization and Partial Keyword Matching

**Purpose of AI Use:** I used AI to improve the job search functionality by handling unnecessary spaces, special characters, partial keywords and location searches without affecting existing filters and pagination.

**Prompt 1:** fix the search so surrounding and repeated spaces are ignored and special characters like %, _ and backslash are treated as literal characters instead of wildcards. keep the existing filtering and pagination behavior.

**Relevant AI Response:**

```ts
export function normalizeSearchText(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

export function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&')
}

export function escapeRegexPattern(value: string): string {
  return value.replace(/[$.*+?^{}()|[\]\\]/g, '\\$&')
}
```

**Prompt 2:** i also want partial multi-word searches to work regardless of the order of the words. for example, jun dev and dev jun should both return Junior Software Developer. the same should apply to location searches such as can mont for Montreal, Quebec, Canada.

**Relevant AI Response:**

```ts
const searchTerms = normalizeSearchText(keyword)
  .split(' ')
  .filter(Boolean)
```

```ts
export function locationWordPatterns(value: string): string[] {
  const terms = normalizeSearchText(value)
    .split(' ')
    .filter(Boolean)

  return terms.length > 1
    ? terms.map(term =>
        '(^|[\\s,;:/().-])' + escapeRegexPattern(term))
    : []
}
```

```ts
if (searchFilters.length === 1)
  query = query.or(searchFilters[0].slice(3, -1))
else if (searchFilters.length > 1)
  query = query.or('and(' + searchFilters.join(',') + ')')
```

**AI-Suggested Content:** AI helped implement shared search helpers, special-character escaping, independent keyword matching and partial location matching.

**Validation:** I manually verified acceptance test #199. Searching with surrounding and repeated spaces returned the expected developer posting, and searching for % returned only the posting containing that character. The changes were merged through PR #245.

**Decision:** Modified during use. I kept special characters literal, supported partial searches in different word orders and reused the search helpers for location suggestions and submitted searches.

**Reflection:** AI helped identify edge cases in the existing search functionality and improve search flexibility without affecting existing filters and pagination.

---

## 2. 2026-11-22: Job Search Regression Testing

**Task Title:** Search Edge Cases and Regression Coverage

**Purpose of AI Use:** I used AI to extend the automated tests for the updated search functionality and make sure the changes did not break existing filtering, pagination or navigation behavior.

**Prompt 1:** add unit and browser tests for the updated search behavior. test surrounding spaces, special characters, partial keywords and different word orders. also include cases that should not return any matching jobs.

**Relevant AI Response:**

```js
for (const keyword of [
  'jun dev',
  'dev jun',
  'script north',
  'queb dev',
  'dev full time',
  'dev on site',
  'dev onsite'
]) {
  await search(page, keyword, [developer.title])
}
```

```js
for (const keyword of [
  'jun absent',
  'jun remote',
  'jun _',
  'jun %',
  'jun \\',
  'jun *'
]) {
  await search(page, keyword, [])
}
```

**Prompt 2:** also make sure the updated search works with existing filters and pagination. test that the results and selected filters are preserved when changing pages, refreshing and returning from job details.

**Relevant AI Response:**

```js
for (const [number, start, end] of [
  ['2', 10, 20],
  ['3', 20, 25]
]) {
  await nav.getByRole('link', {
    name: number,
    exact: true
  }).click()

  await expect(titles(page)).toHaveText(
    expected.slice(start, end).map(job => job.title)
  )

  await page.reload()

  await expect(titles(page)).toHaveText(
    expected.slice(start, end).map(job => job.title)
  )
}
```

**AI-Suggested Content:** AI helped create unit and browser regression tests covering valid and invalid keyword matches, literal punctuation, combined filters, pagination, page refresh and return navigation.

**Validation:** The search improvements were validated using unit tests, Playwright browser tests and manual acceptance testing. The completed changes and regression coverage were merged through PR #245.

**Decision:** Kept the tests covering both expected matches and incorrect results, along with regression coverage for existing functionality.

**Reflection:** AI helped identify additional edge cases beyond the original bug report. Testing search in combination with filters and pagination was important to ensure that the existing job listing functionality remained unaffected.

---

## 3. 2026-11-29: Employment-Type Search Bug Investigation

**Task Title:** Hyphenated Employment-Type Search

**Purpose of AI Use:** During Sprint 4 verification, I discovered that searching for full time returned matching jobs, while full-time did not. I used AI to investigate the cause and identify a possible solution.

**Prompt 1:** check why full time works but full-time does not. i want full-time and part-time to work without allowing full_time to match the internal database identifier. keep the existing literal punctuation behavior.

**Relevant AI Response:**

```ts
const employmentAlias = labelSearch.replaceAll('-', ' ')

const matchingEmploymentTypes = Object.entries(EMPLOYMENT_TYPES)
  .filter(([, label]) =>
    label.toLowerCase().includes(employmentAlias)
  )
  .map(([value]) => value)
```

**AI-Suggested Content:** AI identified that employment-type labels were matched without hyphen normalization, unlike workplace-type labels. It suggested normalizing hyphens specifically for employment-type matching and adding unit and browser regression tests.

**Validation:** I reproduced the issue during Sprint 4 acceptance testing and documented it as an issue. The issue was subsequently resolved by another team member, which included unit and browser regression tests.

**Decision:** I documented the root cause, reproduction steps, expected behavior and acceptance criteria. The proposed solution focused on employment-type matching without changing the existing literal punctuation behavior.

**Reflection:** AI helped identify the inconsistency between employment-type and workplace-type matching. This investigation demonstrated the importance of testing different variations of searchable labels while preserving existing search behavior.
