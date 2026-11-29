# Sprint 4 Acceptance Verification — Analytics Dashboard

- **Tester:** Nour Belkacemi (NourBelka)
- **Date:** November 29, 2026
- **Tracking issue:** #212
- **Tested revision:** `36e8484`
- **Environment:** Chromium, production Next.js build, team Supabase project

## Acceptance test results

### #141 — Application activity summary

**Result: PASS**

- Total, weekly and monthly application counts were displayed correctly.
- Applying application status filters did not affect the overall activity counts.
- An account without applications displayed zero for all three counts.
- The activity chart was hidden when no applications existed.

All original acceptance criteria passed.

### #142 — Application activity chart

**Result: PASS**

- The chart updated correctly when switching between the 7-day,
  30-day, 3-month and 12-month ranges.
- Application activity was grouped by day, week or month
  according to the selected range.
- Periods without applications displayed zero activity.
- Non-zero bars displayed the correct date and application count
  on hover and keyboard focus.
- The chart remained readable and usable at different screen sizes.

All original acceptance criteria passed.

## Automated regression coverage

- `tests/application-activity.test.mjs`

## CI evidence

The following workflows were recorded as successful for the
tested main revision:

- [Unit tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494854)
- [E2E tests](https://github.com/CobyBurah/GroupD-SOEN341/actions/runs/46288494784)

## Manual verification evidence

- [#141 — Application activity summary](https://github.com/CobyBurah/GroupD-SOEN341/issues/141#issuecomment-7261438549)
- [#142 — Application activity chart](https://github.com/CobyBurah/GroupD-SOEN341/issues/142#issuecomment-7261477846)

## Conclusion

Both acceptance tests passed. No additional defects were identified
during the analytics dashboard verification.

Verification tracking issue #212 is closed.

Evidence consists of written acceptance-test results and linked
workflow records.