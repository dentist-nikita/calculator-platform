# Age Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Date and Time](README.md)

## Identity and discovery

- **Calculator ID:** `age`
- **Display name:** Age Calculator
- **Primary category / parent navigation:** Others → Date and Time
- **Code catalog ID:** `date-time`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/age-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/age-calculator.html](https://www.calculator.net/age-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate exact chronological age in years, months, and days between a date of birth and a target date, plus total elapsed months, weeks, days, hours, and countdown to the next birthday.
- **Primary query intent hypothesis:** `age calculator`
- **Title tag / H1 / summary:** `Age Calculator`
- **Page content that makes this tool distinct:** Explicit Gregorian calendar age algorithm, leap-year (Feb 29) and month-end clamping rules, worked examples, and 100% client-side calculation.
- **Internal links:** Home → Other Calculators (`/other-calculator.html`) → Age Calculator (`/age-calculator.html`).
- **Structured data:** `WebApplication` JSON-LD with free `Offer`.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `birthDate` | Date of Birth | Always | `YYYY-MM-DD`, `1800-01-01` to `2200-12-31` | Gregorian `en-US` | `1995-06-15` | Max 32 chars, valid calendar date; must be `<= asOfDate` | Local-only |
| `asOfDate` | Age at the Date of | Always | `YYYY-MM-DD`, `1800-01-01` to `2200-12-31` | Gregorian `en-US` | Today (local) | Max 32 chars, valid calendar date; must be `>= birthDate` | Local-only |

## Formula, data, and results

- **Formula/model family:** Proleptic Gregorian calendar arithmetic using UTC date-only timestamps (`86,400,000 ms/day`) to avoid Daylight Saving Time (DST) drift.
- **Authoritative primary source(s):** ISO 8601 / Proleptic Gregorian calendar rules (NIST / US Naval Observatory calendar standards).
- **Derivation/specification:**
  1. **Leap year rule:** A year $Y$ is a leap year if $(Y \bmod 4 = 0 \land Y \bmod 100 \neq 0) \lor (Y \bmod 400 = 0)$.
  2. **Exact calendar age `(years, months, days)`:**
     - Find the largest non-negative integer $M_{\text{total}}$ such that adding $M_{\text{total}}$ calendar months to `birthDate` (clamping the day of month to $\text{daysInMonth}(Y_{\text{target}}, M_{\text{target}})$) produces a date $\le \text{asOfDate}$.
     - $\text{years} = \lfloor M_{\text{total}} / 12 \rfloor$, $\text{months} = M_{\text{total}} \bmod 12$.
     - $\text{days}$ is the exact UTC day difference between that clamped anniversary date and `asOfDate`.
  3. **Elapsed totals:**
     - `totalDays` = $(\text{UTC}(\text{asOfDate}) - \text{UTC}(\text{birthDate})) / 86{,}400{,}000$.
     - `totalMonths` = $M_{\text{total}}$ (with `days` remainder).
     - `totalWeeks` = $\lfloor \text{totalDays} / 7 \rfloor$ (with $\text{totalDays} \bmod 7$ remaining days).
     - `totalHours` = $\text{totalDays} \times 24$.
  4. **Next birthday countdown:**
     - If `months === 0 && days === 0`, `daysUntilNextBirthday = 0` (birthday is today).
     - Otherwise, find the next occurrence of `(birthMonth, birthDay)` strictly after `asOfDate`, clamping Feb 29 to Feb 28 in non-leap years.
- **Worked examples:**
  1. **Ordinary:** `birthDate = 1995-06-15`, `asOfDate = 2026-12-01` → `31 years, 5 months, 16 days` (`377 months, 16 days`; `11,492 days`; `1,641 weeks, 5 days`; `275,808 hours`; next birthday `2027-06-15` in `196 days`).
  2. **Leap-year (Feb 29) & month-end boundary:** `birthDate = 2000-02-29`, `asOfDate = 2025-02-28` → `25 years, 0 months, 0 days` (observed Feb 28 in non-leap year 2025; `9,131 days`). On `2024-02-29` → `24 years, 0 months, 0 days`.
  3. **Same-day boundary:** `birthDate = 2020-05-10`, `asOfDate = 2020-05-10` → `0 years, 0 months, 0 days`, `0 days`, `daysUntilNextBirthday = 0`.
  4. **Invalid input:** `birthDate = 2026-05-01`, `asOfDate = 2026-04-01` → inline error on `asOfDate`: `"Age-at date must be on or after the date of birth."`

## UX and accessibility

- **UX archetype:** `date-time`
- **Keyboard and screen reader behavior:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Optional data/ads/analytics dependencies:** 100% client-side in browser.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/age.ts`
- **Tests:** `src/lib/calculators/age.test.ts`
- **UI:** `src/components/age-calculator.tsx`
- **Page:** `src/app/age-calculator.html/page.tsx`
