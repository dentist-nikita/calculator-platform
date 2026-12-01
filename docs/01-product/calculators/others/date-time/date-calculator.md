# Date Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Date and Time](README.md)

## Identity and discovery

- **Calculator ID:** `date`
- **Display name:** Date Calculator
- **Primary category / parent navigation:** Others → Date and Time
- **Code catalog ID:** `date-time`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/date-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/date-calculator.html](https://www.calculator.net/date-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compute the exact calendar duration and business days between two dates, or add/subtract years, months, weeks, and days from a starting date.
- **Primary query intent hypothesis:** `date calculator`
- **Title tag / H1 / summary:** `Date Calculator`
- **Page content that makes this tool distinct:** Explicit mode separation (duration between dates vs. date offset arithmetic), O(1) weekday/business-day counting, inclusive end-day toggle, and month-end clamping rules.
- **Internal links:** Home → Other Calculators (`/other-calculator.html`) → Date Calculator (`/date-calculator.html`).
- **Structured data:** `WebApplication` JSON-LD with free `Offer`.

## Inputs

### Mode 1: `between` (Days Between Two Dates)
| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `startDate` | Start Date | Always | `YYYY-MM-DD`, `1800-01-01` to `2200-12-31` | Gregorian `en-US` | `2026-01-01` | Max 32 chars, valid calendar date | Local-only |
| `endDate` | End Date | Always | `YYYY-MM-DD`, `1800-01-01` to `2200-12-31` | Gregorian `en-US` | `2026-12-31` | Max 32 chars, valid calendar date | Local-only |
| `includeEndDay` | Include end day (+1 day) | Optional | `boolean` | Toggle | `false` | Boolean | Local-only |

### Mode 2: `add-subtract` (Add or Subtract from a Date)
| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `baseDate` | Start Date | Always | `YYYY-MM-DD`, `1800-01-01` to `2200-12-31` | Gregorian `en-US` | `2026-01-01` | Max 32 chars, valid calendar date | Local-only |
| `operation` | Operation | Always | `"add" \| "subtract"` | Mode toggle | `"add"` | Enum | Local-only |
| `years` | Years | Optional (empty = 0) | Integer `0..1000` | Years | `"0"` | Non-negative integer, max 32 chars | Local-only |
| `months` | Months | Optional (empty = 0) | Integer `0..12000` | Months | `"1"` | Non-negative integer, max 32 chars | Local-only |
| `weeks` | Weeks | Optional (empty = 0) | Integer `0..52000` | Weeks | `"0"` | Non-negative integer, max 32 chars | Local-only |
| `days` | Days | Optional (empty = 0) | Integer `0..365000` | Days | `"0"` | Non-negative integer, max 32 chars | Local-only |

## Formula, data, and results

- **Formula/model family:** Proleptic Gregorian calendar arithmetic using UTC date-only timestamps (`86,400,000 ms/day`).
- **Authoritative primary source(s):** ISO 8601 / Proleptic Gregorian calendar rules.
- **Derivation/specification:**
  1. **Between two dates (`between`):**
     - `rawDays = |UTC(endDate) - UTC(startDate)| / 86,400,000`.
     - `totalDays = rawDays + (includeEndDay ? 1 : 0)`.
     - `weeks = Math.floor(totalDays / 7)`, `remainingDays = totalDays % 7`.
     - `businessDays` (Monday–Friday): $\lfloor \text{totalDays} / 7 \rfloor \times 5$ plus the count of Mon–Fri days in the remaining $\text{totalDays} \bmod 7$ days starting from the earlier date's day of week.
     - `weekendDays = totalDays - businessDays`.
  2. **Add/subtract (`add-subtract`):**
     - Apply signed years and months first (`years * 12 + months`), clamping the day of month to `daysInMonth(targetYear, targetMonth)` (e.g., `2026-01-31` + 1 month = `2026-02-28`).
     - Then add/subtract `(weeks * 7 + days) * 86,400,000 ms` in UTC.
- **Worked examples:**
  1. **Between (ordinary):** `2026-01-01` to `2026-12-31`, `includeEndDay = false` → `364 days` (`52 weeks, 0 days`), `260` weekdays (excluding end day), `104` weekend days. With `includeEndDay = true` → `365 days`, `261` weekdays.
  2. **Add/subtract (month-end boundary):** `2024-01-31` + `1 month` → `2024-02-29` (Thursday, leap year). `2026-01-31` + `1 month` → `2026-02-28` (Saturday, non-leap year).
  3. **Same-day boundary:** `2026-06-15` to `2026-06-15`, `includeEndDay = false` → `0 days`, `0` business days.
  4. **Invalid input:** `startDate = 2025-02-29` → inline error `"Enter a valid calendar date in YYYY-MM-DD format."`

## UX and accessibility

- **UX archetype:** `date-time`
- **Keyboard and screen reader behavior:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Optional data/ads/analytics dependencies:** 100% client-side in browser.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/date.ts`
- **Tests:** `src/lib/calculators/date.test.ts`
- **UI:** `src/components/date-calculator.tsx`
- **Page:** `src/app/date-calculator.html/page.tsx`
