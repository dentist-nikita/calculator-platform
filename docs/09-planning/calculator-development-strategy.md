# Calculator Development & Monetization Strategy

**Last updated:** 1 December 2026  
**Scope:** Prioritization roadmap for the `191` calculators in [`src/lib/category-catalog.ts`](../../src/lib/category-catalog.ts) and [`docs/01-product/calculators/`](../01-product/calculators/README.md).

## 1. Strategic objective

Sequence calculator development to maximize **repeat user traffic (frequency)** and **ad monetization potential (RPM/CPC)** while respecting **formula/compliance risk tiers (`A`–`D`)** and **shared-engine engineering leverage**.

- **Do not ship thin or unreviewed calculators just for page count.** Every tool must complete its specification under `docs/01-product/calculators/` and pass formula fixtures, accessibility, and SEO checks before public indexing.
- **Privacy & ad-safety invariant:** Per [PRD-05: Monetization and Privacy](../01-product/PRD-05-monetization-and-privacy.md), display ads (when approved) use contextual/page-level placement only. User-entered financial or health values stay local in the browser and are never sent to analytics or ad networks.

## 2. Prioritization framework

Every candidate calculator is scored on three dimensions:

| Dimension | High (3) | Medium (2) | Low (1) |
|---|---|---|---|
| **Usage Frequency & Search Demand** | Everyday/recurring consumer tasks (percentage, mortgage, loan, age, calorie, scientific, tip, GPA) | Periodic life/project tasks (refinance, concrete, subnet, macro, pace) | Niche/occasional tasks (roman numerals, love calculator, boat loan) |
| **Ad Revenue Potential (RPM/CPC)** | High commercial intent: **Finance** (mortgages, loans, credit cards, investing, tax) | Moderate commercial intent: **Health/Fitness** (nutrition, fitness), **Auto**, **Home/Construction**, **Tech/Security** | Lower CPC, high-volume utility: **Maths**, **Dates & Time**, **Conversions**, **Education**, **Fun** |
| **Delivery & Review Speed** | **Tier A** (deterministic formulas, no external data/specialist gate) | **Tier B** (empirical models needing primary source & range notes) | **Tier C/D** (dated tax/benefit rules or clinical/code specialist sign-off) |

### Key strategic insight

- **Finance (`Tier A`/`B` subset)** gives the **highest ad RPM** *and* high search demand without waiting on annual tax tables (`Tier C`) or clinical sign-off (`Tier D`).
- **Maths & Dates/Time (`Tier A`)** have **lower per-page RPM** but **very high frequency, low bounce, and zero regulatory blockers**, building domain authority and internal link equity quickly.
- **Shared calculation engines** let us ship clusters rapidly: one TVM/amortization core powers 10+ top Finance tools; one BMR/TDEE core powers 5+ Health/Nutrition tools; one calendar core powers 5+ Date/Time tools.

## 3. Phased development waves

### Current baseline (Implemented locally)

- Homepage bounded scientific/advanced calculator ([`src/components/advanced-calculator.tsx`](../../src/components/advanced-calculator.tsx))
- Math category right-rail basic arithmetic calculator ([`src/components/basic-calculator.tsx`](../../src/components/basic-calculator.tsx))
- [Percentage Calculator](../../docs/01-product/calculators/maths/basic-math/percent-calculator.md) (`/percent-calculator.html`, `Tier A`)

---

### Wave 1: High-RPM Finance Core + High-Frequency Daily Anchors (15 tools)

*Goal: Capture our highest ad-RPM financial pages alongside top-frequency everyday tools using deterministic `Tier A`/`B` formulas and shared engines.*

| Priority | Calculator | Section / Subsection | Risk Tier | Why Wave 1 | Shared Engine |
|---:|---|---|---:|---|---|
| 1 | [Mortgage Calculator](../01-product/calculators/finance/mortgage-real-estate/mortgage-calculator.md) | Finance / Mortgage & Real Estate | B | #1 Finance RPM + flagship traffic driver | TVM / Amortization |
| 2 | [Loan Calculator](../01-product/calculators/finance/other/loan-calculator.md) | Finance / Other | A | High frequency + broad loan intent | TVM / Amortization |
| 3 | [Auto Loan Calculator](../01-product/calculators/finance/auto/auto-loan-calculator.md) | Finance / Auto | A | High commercial auto-lending RPM | TVM / Amortization |
| 4 | [Amortization Calculator](../01-product/calculators/finance/mortgage-real-estate/amortization-calculator.md) | Finance / Mortgage & Real Estate | A | High repeat usage; reuses Mortgage schedule | TVM / Amortization |
| 5 | [Compound Interest Calculator](../01-product/calculators/finance/investment/compound-interest-calculator.md) | Finance / Investment | A | High frequency + wealth/savings RPM | Compound Growth |
| 6 | [Interest Calculator](../01-product/calculators/finance/investment/interest-calculator.md) | Finance / Investment | A | High volume; shares Compound Growth core | Compound Growth |
| 7 | [Credit Card Payoff Calculator](../01-product/calculators/finance/other/credit-card-payoff-calculator.md) | Finance / Other | A | Very high credit/debt-relief ad RPM | Debt Payoff |
| 8 | [Salary Calculator](../01-product/calculators/finance/tax-salary/salary-calculator.md) | Finance / Tax & Salary | A | High frequency; gross conversion avoids `Tier C` tax tables | Pay Period |
| 9 | [Calorie Calculator](../01-product/calculators/health-and-fitness/fitness/calorie-calculator.md) | Health / Fitness | B | Top health traffic + wellness RPM + Meal Planner cross-link | Metabolic (BMR/TDEE) |
| 10 | [BMR Calculator](../01-product/calculators/health-and-fitness/fitness/bmr-calculator.md) | Health / Fitness | B | Shares exact Metabolic core with Calorie | Metabolic (BMR/TDEE) |
| 11 | [Scientific Calculator](../01-product/calculators/maths/basic-math/scientific-calculator.md) | Maths / Basic Math | A | Highest Math frequency; parser already exists (`scientific-expression.ts`) | Expression Parser |
| 12 | [Fraction Calculator](../01-product/calculators/maths/basic-math/fraction-calculator.md) | Maths / Basic Math | A | Top evergreen Math/education traffic | Rational Arithmetic |
| 13 | [Age Calculator](../01-product/calculators/others/date-time/age-calculator.md) | Others / Date and Time | A | Very high everyday search volume | Calendar Arithmetic |
| 14 | [Date Calculator](../01-product/calculators/others/date-time/date-calculator.md) | Others / Date and Time | A | High everyday/business utility; shares Calendar core | Calendar Arithmetic |
| 15 | [Tip Calculator](../01-product/calculators/others/everyday-utility/tip-calculator.md) | Others / Everyday Utility | A | High mobile repeat usage; trivial `Tier A` build | Quick Arithmetic |

---

### Wave 2: Commercial Finance Expansion & High-Intent Utilities (20 tools)

*Goal: Expand high-RPM Finance clusters (refinance, affordability, debt, investing, business margins) and high-frequency Health, Education, Home, and Tech tools.*

- **Finance (High RPM):** `Refinance Calculator`, `House Affordability Calculator`, `Debt-to-Income Ratio Calculator`, `Rent vs. Buy Calculator`, `Payment Calculator`, `Investment Calculator`, `Savings Calculator`, `ROI Calculator`, `APR Calculator`, `Sales Tax Calculator` (manual rate mode first), `Margin Calculator`, `Discount Calculator`.
- **Health & Fitness:** `BMI Calculator` (requires `Tier D` screening copy & safety review), `Body Fat Calculator`, `TDEE Calculator`, `Macro Calculator`, `Pace Calculator`.
- **Maths & Others:** `Standard Deviation Calculator`, `GPA Calculator`, `Grade Calculator`, `Password Generator`, `IP Subnet Calculator`, `Concrete Calculator`, `Square Footage Calculator`, `Fuel Cost Calculator`.

---

### Wave 3: Rule-Updated (`Tier C`) & Specialist-Reviewed (`Tier D`) High-RPM Tools

*Goal: Unlock high-RPM tax, retirement, currency, pregnancy, and clinical/engineering tools once annual refresh ownership, live data feeds, and qualified reviewers (`D-04`, `D-11`) are in place.*

- **Finance (`Tier C`/`D`):** `Income Tax Calculator`, `Take-Home-Paycheck Calculator`, `401(k) Calculator`, `Roth IRA Calculator`, `IRA Calculator`, `Retirement Calculator`, `Social Security Calculator`, `Inflation Calculator` (CPI dataset), `Currency Calculator` (rate feed), `FHA Loan Calculator`, `VA Mortgage Calculator`.
- **Health & Fitness (`Tier D`):** `Pregnancy Calculator`, `Due Date Calculator`, `Ovulation Calculator`, `Pregnancy Weight Gain Calculator`, `GFR Calculator`, `BAC Calculator`.
- **Others (`Tier C`/`D`):** `Time Zone Calculator` (IANA tzdb), `Stair Calculator`, `Voltage Drop Calculator`.

---

### Wave 4: Long-Tail Catalog Completion (~135+ remaining tools)

*Goal: Complete the remaining `Maths` (algebra, geometry, statistics), `Others` (unit conversions, weather, chemistry, transportation, entertainment), and niche `Finance` tools, prioritized by Google Search Console impressions and user requests.*

## 4. Immediate next pick (Execution checklist)

1. **Confirm Wave 1 scope & locale (`D-01`):** Confirm `en-US` as initial launch locale so Wave 1 Finance/Health units and defaults can be locked.
2. **Build shared TVM/Amortization engine (`CP-004`):** Implement pure TypeScript module + Vitest golden fixtures for Wave 1 #1–#6 (`Mortgage`, `Loan`, `Auto Loan`, `Amortization`, `Compound Interest`, `Interest`).
3. **Complete Wave 1 specs before coding each page:** Finalize exact field bounds, formulas, primary sources, and worked examples in the corresponding `docs/01-product/calculators/` files (starting with `mortgage-calculator.md`).
4. **Ship Wave 1 in vertical slices:** Implement 2–3 calculators per PR with unit tests, accessibility checks, and `noindex` preview validation (`CP-009`) before enabling production indexation (`CP-010`) and ad experiments (`CP-012`).
