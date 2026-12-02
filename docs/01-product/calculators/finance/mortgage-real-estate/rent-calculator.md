# Rent Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `rent`
- **Display name:** Rent Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `review`
- **Risk tier:** B (empirical/budgeting model — HUD 30% housing cost benchmark and 36% total DTI constraint)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/rent-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/rent-calculator.html](https://www.calculator.net/rent-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Determine how much monthly rent is affordable based on pre-tax annual or monthly income and existing monthly debt obligations.
- **Primary query intent hypothesis:** `rent calculator`
- **Related query phrasing / aliases:** `how much rent can i afford`, `rent affordability calculator`, `30 percent rule rent calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Rent Calculator`
- **Page content that makes this tool distinct:** Compares the HUD 30% gross-income benchmark against the 36% total debt-to-income (DTI) cap, plus comfortable (25%–28%) and stretch (40%) tiers.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Rent Calculator; sibling links to Rent vs. Buy and House Affordability calculators.
- **Indexation/canonical policy:** Canonical `/rent-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `income` | Pre-tax Income | Always | Decimal `> 0` to `100,000,000` | USD (`$`) | `80000` | Inline error if `<= 0`, non-finite, or `> 100M` | Local-only |
| `incomeUnit` | Income Period | Always | Enum: `year` \| `month` | `/yr` \| `/mo` | `year` | Allowlisted enum | Local-only |
| `monthlyDebt` | Monthly Debt Payments | Optional | Decimal `0` to `100,000,000` | USD (`$`)/mo | `0` | Inline error if `< 0` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** HUD 30% gross-income housing cost standard combined with 36% back-end debt-to-income (DTI) constraint.
- **Derivation/specification:**
  - Gross Monthly Income: $Y_m = \text{income} / 12$ (if `year`) or $\text{income}$ (if `month`)
  - HUD 30% Benchmark: $R_{30} = 0.30 \times Y_m$
  - 36% DTI Cap: $R_{36} = \max(0, 0.36 \times Y_m - \text{monthlyDebt})$
  - Recommended Max Rent: $R_{\text{rec}} = \min(R_{30}, R_{36})$
  - Comfortable Range: $[\min(0.25 Y_m, R_{36}), \min(0.28 Y_m, R_{36})]$
  - Stretch Limit: $\max(0, \min(0.40 Y_m, 0.43 Y_m - \text{monthlyDebt}))$
- **Authoritative primary source(s):** [HUD — Rental Burdens / 30% Income Standard](https://www.huduser.gov/portal/pdredge/pdr-edge-featd-081417.html)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. `$80,000/yr`, `$0` monthly debt → Gross monthly `$6,666.67`, Recommended Max Rent `$2,000.00/mo` (30% HUD), Comfortable `$1,666.67–$1,866.67/mo`.
  2. `$6,000/mo`, `$1,000/mo` debt → HUD 30% `$1,800.00`, 36% DTI cap `$1,160.00` → Debt-constrained Recommended Max Rent `$1,160.00/mo`.
  3. Invalid: `income = 0` → inline error `"Pre-tax income must be greater than $0."`.

## UX and accessibility

- **UX archetype:** `scenario` (`.calculator-workbench`, income period toggle, `.mortgage-summary-grid` affordability tiers).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/rent-calculator.ts` (`calculateRentAffordability`) + `src/lib/calculators/rent-calculator.test.ts`
- **Page route:** `src/app/rent-calculator.html/page.tsx` + `src/components/rent-calculator.tsx`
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
