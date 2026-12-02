# Marriage Tax Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `marriage`
- **Display name:** Marriage Tax Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `review`
- **Risk tier:** C (annual US federal tax brackets & standard deductions — 2025 & 2026 IRS parameters)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/marriage-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/marriage-calculator.html](https://www.calculator.net/marriage-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compare combined federal and state income taxes when filing separately as Single or Head of Household vs. Married Filing Jointly (MFJ) to quantify any marriage bonus or marriage penalty.
- **Primary query intent hypothesis:** `marriage tax calculator`
- **Related query phrasing / aliases:** `marriage penalty calculator`, `marriage bonus calculator`, `married filing jointly vs single tax`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Marriage Tax Calculator`
- **Page content that makes this tool distinct:** Models 2025 and 2026 IRS ordinary income brackets, stacked qualified dividend / LTCG brackets, 3.8% NIIT, 0.9% Additional Medicare Tax, Child Tax Credit phaseout, and flat state/local tax rate.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Marriage Tax Calculator; sibling links to Income Tax and Salary calculators.
- **Indexation/canonical policy:** Canonical `/marriage-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `taxYear` | Tax Year | Always | Enum: `2025` \| `2026` | Year | `2026` | Allowlisted enum | Local-only |
| `stateTaxRate` | State & Local Tax Rate | Optional | Decimal `0` to `20` | `%` | `5` | Inline error if `< 0` or `> 20` | Local-only |
| `spouse1/2.salaryIncome` | Salary & Business Income | Optional (0+) | Decimal `0` to `10,000,000` | USD (`$`)/yr | `85000` / `65000` | Inline error if `< 0` or `> 10M` | Local-only |
| `spouse1/2.interestDividends` | Ordinary Interest & Dividends | Optional (0+) | Decimal `0` to `10,000,000` | USD (`$`)/yr | `0` | Inline error if `< 0` | Local-only |
| `spouse1/2.qualifiedDividends` | Qualified Dividends & LTCG | Optional (0+) | Decimal `0` to `10,000,000` | USD (`$`)/yr | `0` | Inline error if `< 0` | Local-only |
| `spouse1/2.preTaxSavings` | Pre-Tax 401(k)/IRA Savings | Optional (0+) | Decimal `0` to `100,000` | USD (`$`)/yr | `6000` / `4000` | Inline error if `< 0` or `> 100k` | Local-only |
| `spouse1/2.filingStatus` | Pre-Marriage Filing Status | Always | Enum: `single` \| `hoh` | — | `single` | Allowlisted enum | Local-only |
| `spouse1/2.deductionMode` | Deduction Mode | Always | Enum: `standard` \| `itemized` | — | `standard` | Allowlisted enum | Local-only |
| `spouse1/2.itemizedDeduction` | Itemized Deductions | If `itemized` | Decimal `0` to `2,000,000` | USD (`$`)/yr | `0` | Inline error if `< 0` or `> 2M` | Local-only |
| `spouse1/2.dependents` | Qualifying Dependents | Optional | Integer `0` to `15` | Count | `0` | Inline error if not integer in `0..15` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** US Federal progressive income tax brackets (IRS Rev. Proc. 2024-40 / 2025-2026 inflation-adjusted parameters) + stacked LTCG + NIIT + Additional Medicare + CTC.
- **Derivation/specification:**
  - $\text{AGI} = \max(0, \text{grossIncome} - \text{preTaxSavings})$
  - $\text{TaxableIncome} = \max(0, \text{AGI} - \text{deductionUsed})$
  - Progressive tax applied to ordinary taxable income, then LTCG stacked on top of ordinary taxable income.
  - Add 3.8% NIIT on $\min(\text{investmentIncome}, \max(0, \text{AGI} - \text{threshold}))$ and 0.9% Additional Medicare on $\max(0, \text{salary} - \text{threshold})$, minus phased-out Child Tax Credit (`$2,000/dependent`).
  - $\text{TaxDifference} = \text{TotalTax}_{\text{MFJ}} - (\text{TotalTax}_1 + \text{TotalTax}_2)$ (`< 0` = marriage bonus, `> 0` = marriage penalty).
- **Authoritative primary source(s):** [IRS — Federal Income Tax Rates and Brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)
- **Intermediate precision:** IEEE-754 double precision; summary currency rounded to nearest dollar (`USD`).
- **Worked examples:**
  1. Single-earner (`$150,000` + `$0`, 2026, 0% state) → Substantial marriage bonus due to doubled MFJ standard deduction (`$32,200`) and wider 10%/12%/22% brackets.
  2. Two high earners (`$400,000` + `$400,000`, 2026, 0% state) → Marriage penalty due to compressed 35%/37% MFJ top brackets and `$250,000` NIIT/Additional Medicare thresholds.
  3. Invalid: `stateTaxRate = "25"` → inline error `"State & local tax rate must be between 0 and 20."`.

## UX and accessibility

- **UX archetype:** `scenario` (`.calculator-workbench`, side-by-side Spouse 1 / Spouse 2 inputs, sticky `.answer-panel` showing Bonus/Penalty, comparison table).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/marriage-calculator.ts` (`calculateMarriageTax`) + `src/lib/calculators/marriage-calculator.test.ts`
- **Page route:** `src/app/marriage-calculator.html/page.tsx` + `src/components/marriage-calculator.tsx`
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
