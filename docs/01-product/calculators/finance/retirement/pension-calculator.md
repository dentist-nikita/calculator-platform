# Pension Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `pension`
- **Display name:** Pension Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `review`
- **Risk tier:** D (consequential retirement election — present value comparison, longevity/COLA sensitivity, non-advisory disclosure)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/pension-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/pension-calculator.html](https://www.calculator.net/pension-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compare defined-benefit pension elections across three decisions: lump sum vs. monthly pension, single-life vs. joint-and-survivor annuity, and retiring early vs. working longer.
- **Primary query intent hypothesis:** `pension calculator`
- **Related query phrasing / aliases:** `lump sum vs pension calculator`, `single life vs joint survivor pension`, `pension break even calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Pension Calculator`
- **Page content that makes this tool distinct:** Three dedicated comparison modes with COLA-adjusted discounted present value, break-even age estimation, and clear educational disclaimers.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Pension Calculator; sibling links to Annuity, Annuity Payout, and Retirement calculators.
- **Indexation/canonical policy:** Canonical `/pension-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Comparison Mode | Always | Enum: `lump-sum` \| `joint-survivor` \| `work-longer` | — | `lump-sum` | Allowlisted enum | Local-only |
| `investmentReturn` | Investment Return / Discount Rate | Always | Decimal `0` to `25` | `%` annual | `5` | Inline error if `< 0` or `> 25` | Local-only |
| `colaRate` | Cost-of-Living Adjustment (COLA) | Always | Decimal `0` to `15` | `%` annual | `3.5` | Inline error if `< 0` or `> 15` | Local-only |
| `lifeExpectancy` | Your Life Expectancy | Always | Integer `50` to `115` | Age (yr) | `85` | Must exceed retirement age | Local-only |
| `retirementAge` | Retirement Age | `lump-sum` / `joint-survivor` | Integer `40` to `90` | Age (yr) | `65` | Inline error if out of `40..90` | Local-only |
| `lumpSumAmount` | Lump Sum Payout | `lump-sum` | Decimal `> 1` to `100,000,000` | USD (`$`) | `800000` | Inline error if `<= 1` or `> 100M` | Local-only |
| `monthlyPension` | Monthly Pension Income | `lump-sum` | Decimal `> 1` to `1,000,000` | USD (`$`)/mo | `5000` | Inline error if `<= 1` or `> 1M` | Local-only |
| `spouseAgeAtRetirement` | Spouse Age at Retirement | `joint-survivor` | Integer `25` to `95` | Age (yr) | `62` | Must be `< spouseLifeExpectancy` | Local-only |
| `spouseLifeExpectancy` | Spouse Life Expectancy | `joint-survivor` | Integer `40` to `115` | Age (yr) | `82` | Must exceed `spouseAgeAtRetirement` | Local-only |
| `singleLifePension` | Single-Life Monthly Pension | `joint-survivor` | Decimal `0` to `1,000,000` | USD (`$`)/mo | `5000` | Inline error if `< 0` | Local-only |
| `jointSurvivorPension` | Joint & Survivor Monthly Pension | `joint-survivor` | Decimal `0` to `1,000,000` | USD (`$`)/mo | `3000` | Inline error if `< 0` | Local-only |
| `survivorBenefitPercent` | Survivor Benefit % | `joint-survivor` | Decimal `0` to `100` | `%` | `100` | Inline error if `< 0` or `> 100` | Local-only |
| `earlyRetirementAge` | Early Retirement Age | `work-longer` | Integer `40` to `85` | Age (yr) | `60` | Must be `< laterRetirementAge` | Local-only |
| `earlyMonthlyPension` | Early Monthly Pension | `work-longer` | Decimal `0` to `1,000,000` | USD (`$`)/mo | `2500` | Inline error if `< 0` | Local-only |
| `laterRetirementAge` | Later Retirement Age | `work-longer` | Integer `41` to `90` | Age (yr) | `65` | Must be `< lifeExpectancy` | Local-only |
| `laterMonthlyPension` | Later Monthly Pension | `work-longer` | Decimal `0` to `1,000,000` | USD (`$`)/mo | `3800` | Inline error if `< 0` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Discounted cash-flow present value (DCF) with annual COLA escalation and monthly discounting.
- **Derivation/specification:**
  - Monthly discount rate: $r_m = \frac{\text{investmentReturn}}{100 \times 12}$
  - Present value of monthly cash flows: $\text{PV} = \sum_{m=0}^{N-1} \frac{P_m}{(1 + r_m)^{m+1}}$, where $P_m = P_0 \cdot (1 + \text{COLA})^{\lfloor m/12 \rfloor}$.
  - `lump-sum`: Compares $\text{PV}_{\text{pension}}$ against `lumpSumAmount` and simulates monthly drawdown of the lump sum to find depletion/break-even age.
  - `joint-survivor`: Pays `singleLifePension` while primary is alive vs. `jointSurvivorPension` while primary is alive and `jointSurvivorPension * survivorRatio` while spouse survives.
  - `work-longer`: Compares discounted PV of retiring early vs. delaying to `laterRetirementAge` and computes PV and nominal break-even ages.
- **Authoritative primary source(s):** [IRS / PBGC — Defined Benefit Pension Plans & Joint/Survivor Annuities](https://www.pbgc.gov/prac/other-guidance/pension-benefit-guaranty-corporation)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to nearest dollar (`USD`).
- **Worked examples:**
  1. `lump-sum`: `$800,000` lump sum vs `$5,000/mo`, `5%` return, `3.5%` COLA, age `65` to `85` → Monthly Pension PV `> $800,000`, lump sum depletes around age `80`.
  2. `0%` return, `0%` COLA, `$600,000` lump sum, `$5,000/mo`, age `65` to `75` → PV `= $600,000` (`Equivalent`), break-even age `75`.
  3. Invalid: `lifeExpectancy <= retirementAge` → inline error `"Life expectancy must be greater than retirement age."`.

## UX and accessibility

- **UX archetype:** `scenario` (`.calculator-workbench`, 3-tab `.mode-picker`, `.mortgage-summary-grid` comparison cards).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/pension-calculator.ts` (`calculatePension`) + `src/lib/calculators/pension-calculator.test.ts`
- **Page route:** `src/app/pension-calculator.html/page.tsx` + `src/components/pension-calculator.tsx`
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
