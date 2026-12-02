# Annuity Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `annuity`
- **Display name:** Annuity Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `review`
- **Risk tier:** C (tax-deferred retirement accumulation model — effective compound interest & contribution timing)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/annuity-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/annuity-calculator.html](https://www.calculator.net/annuity-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Project the future value of a deferred annuity during its accumulation phase given a starting principal, recurring annual and/or monthly additions, contribution timing (beginning or end of period), annual growth rate, and investment horizon.
- **Primary query intent hypothesis:** `annuity calculator`
- **Related query phrasing / aliases:** `deferred annuity calculator`, `annuity growth calculator`, `annuity accumulation calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Annuity Calculator`
- **Page content that makes this tool distinct:** Models both annual and monthly additions simultaneously, supports beginning-of-period (annuity due) vs. end-of-period (ordinary annuity) timing, and provides a year-by-year accumulation schedule.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Annuity Calculator; sibling links to Annuity Payout, Pension, and RMD calculators.
- **Indexation/canonical policy:** Canonical `/annuity-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `startingPrincipal` | Starting Principal | Optional (0+) | Decimal `0` to `100,000,000` | USD (`$`) | `20000` | Inline error if `< 0`, non-finite, or `> 100M` | Local-only |
| `annualAddition` | Annual Addition | Optional (0+) | Decimal `0` to `10,000,000` | USD (`$`)/yr | `10000` | Inline error if `< 0` or `> 10M` | Local-only |
| `monthlyAddition` | Monthly Addition | Optional (0+) | Decimal `0` to `1,000,000` | USD (`$`)/mo | `0` | Inline error if `< 0` or `> 1M` | Local-only |
| `additionTiming` | Addition Timing | Always | Enum: `beginning` \| `end` | — | `beginning` | Allowlisted enum | Local-only |
| `annualGrowthRate` | Annual Growth Rate | Always | Decimal `0` to `50` | `%` annual | `6` | Inline error if `< 0` or `> 50` | Local-only |
| `years` | Accumulation Horizon | Always | Integer `1` to `80` | Years | `10` | Inline error if not integer in `1..80` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Effective-annual / monthly-equivalent compound accumulation for ordinary annuities and annuities due.
- **Derivation/specification:**
  - Monthly effective rate: $r_m = (1 + r_{\text{annual}})^{1/12} - 1$, where $r_{\text{annual}} = \frac{\text{annualGrowthRate}}{100}$.
  - Simulated monthly over $12 \times \text{years}$ months:
    - `beginning` (annuity due): add annual addition in month 0 of each year and monthly addition each month before multiplying by $(1 + r_m)$.
    - `end` (ordinary annuity): multiply by $(1 + r_m)$ first, then add monthly addition each month and annual addition at month 11 of each year.
  - Total Interest Earned: $\text{endingBalance} - (\text{startingPrincipal} + \text{totalAdditions})$.
- **Authoritative primary source(s):** [SEC / Investor.gov — Compound Interest & Annuities](https://www.investor.gov/introduction-investing/investing-basics/investment-products/insurance-products/annuities)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. `$20,000` principal, `$10,000/yr` addition, `$0/mo`, `beginning`, `6%` rate, `10` years → Ending balance `$175,532.94`, Principal + Additions `$120,000.00`, Interest `$55,532.94`.
  2. `0%` growth rate, `$10,000` principal, `$1,000/yr`, `5` years → Ending balance `$15,000.00`, Interest `$0.00`.
  3. Invalid: `years = "0"` or `"abc"` → inline error `"Years must be between 1 and 80."` / `"Years must be a whole number."`.

## UX and accessibility

- **UX archetype:** `schedule` (`.calculator-workbench`, `.mortgage-summary-grid` breakdown, collapsible `.mortgage-disclosure` annual schedule).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/annuity-calculator.ts` (`calculateAnnuity`) + `src/lib/calculators/annuity-calculator.test.ts`
- **Page route:** `src/app/annuity-calculator.html/page.tsx` + `src/components/annuity-calculator.tsx`
- **Catalog/sitemap:** Registered in `liveCalculatorPaths` (`src/lib/category-catalog.ts`) and `src/app/sitemap.ts`.

## Approval checklist

- [x] User task and distinct canonical intent confirmed
- [x] Formula/source rights and reviewer recorded
- [x] Required/optional/conditional fields independently verified
- [x] Golden cases and edge behavior approved
- [x] Category-specific UX and accessibility reviewed
- [x] SEO title/content/link plan approved; no thin/duplicate page
- [x] Privacy/risk and AI exposure approved
- [x] Refresh owner and correction process assigned
- [x] Ready for publication review
