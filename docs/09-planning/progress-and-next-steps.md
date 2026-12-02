# Progress and Next Steps

**Last updated:** 2 December 2026  
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** Local Next.js prototype includes the homepage scientific-style calculator, **41 live calculator routes** (Percentage Calculator + **all 15 Wave 1** + **all 25 Wave 2** calculators), four category directories (`/financial-calculator.html`, `/fitness-and-health-calculator.html`, `/math`, `/other-calculator.html`), and `noindex` placeholder routes for the remaining `150` planned tools in the `191`-calculator catalog.

## Completed milestones

### 1. Wave 1 complete (15/15 + Percentage Calculator = 16 live routes)
- **Baseline:** Percentage Calculator (`/percent-calculator.html`), homepage bounded scientific calculator, Math right-rail basic calculator.
- **Wave 1 Finance (`8/8`):** Mortgage, Loan, Auto Loan, Amortization, Compound Interest, Interest, Credit Cards Payoff, Salary.
- **Wave 1 Health & Fitness (`2/2`):** Calorie, BMR.
- **Wave 1 Maths (`2/2`):** Scientific, Fraction.
- **Wave 1 Others (`3/3`):** Age, Date, Tip.

### 2. Wave 2 complete (25/25 = 41 live routes total)
- **Wave 2 Finance (`12/12`):**
  - Refinance (`/refinance-calculator.html`), House Affordability (`/house-affordability-calculator.html`), Debt-to-Income Ratio (`/debt-ratio-calculator.html`), Rent vs. Buy (`/rent-vs-buy-calculator.html`), Payment (`/payment-calculator.html`), APR (`/apr-calculator.html`), ROI (`/roi-calculator.html`), Investment (`/investment-calculator.html`), Savings (`/savings-calculator.html`), Sales Tax (`/sales-tax-calculator.html`), Margin (`/margin-calculator.html`), Discount (`/discount-calculator.html`).
- **Wave 2 Health & Fitness (`5/5`):**
  - BMI (`/bmi-calculator.html` with CDC screening/non-diagnosis copy), Body Fat (`/body-fat-calculator.html`), Pace (`/pace-calculator.html`), TDEE (`/tdee-calculator.html`), Macro (`/macro-calculator.html`).
- **Wave 2 Maths & Others (`8/8`):**
  - Standard Deviation (`/standard-deviation-calculator.html`), GPA (`/gpa-calculator.html`), Grade (`/grade-calculator.html`), Password Generator (`/password-generator.html`), IP Subnet (`/ip-subnet-calculator.html`), Concrete (`/concrete-calculator.html`), Square Footage (`/square-footage-calculator.html`), Fuel Cost (`/fuel-cost-calculator.html`).
- **Verification:** `npx vitest run` (`41` test files, `227` tests passing), `npx tsc --noEmit` (`0` errors), and `npm run build` (`201/201` static pages).

### 3. Documentation, PRD, UX & Reference Data
- Confirmed `en-US` launch locale (`D-01`), documented the [Calculator Development & Monetization Strategy](calculator-development-strategy.md) and [Calculator Build Playbook](calculator-build-playbook.md), and created `.agents/agents/calculator-builder.md`.
- Implemented compact site/page headers, tooltip + `sr-only` hints, `.calculator-workbench` above-the-fold split UI, consistent right-rail ad placeholder + section links (`PageAdRailLayout`), and original `.seo-guide` + `.faq-list` blocks across all live pages.
- **Per-section, per-subsection, per-calculator PRD tree** under [`docs/01-product/calculators/`](../01-product/calculators/README.md) (`4` sections, `21` subsections, `191` calculator specs) and **crawled reference data** under [`data/reference/calculator-net/`](../../data/reference/calculator-net/README.md).

## What to pick next (Action queue)

1. **Pick #1 — Wave 3 Rule-Updated (`Tier C`) & Specialist-Reviewed (`Tier D`) High-RPM Tools:**
   - Finance: `Income Tax`, `Take-Home-Paycheck`, `401(k)`, `Roth IRA`, `IRA`, `Retirement`, `Social Security`, `Inflation` (CPI dataset), `Currency` (rate feed), `FHA Loan`, `VA Mortgage` (requires annual refresh owners and specialist review `D-04`/`D-11`).
   - Health & Fitness: `Pregnancy`, `Due Date`, `Ovulation`, `Pregnancy Weight Gain`, `GFR`, `BAC`.
   - Others: `Time Zone` (IANA tzdb), `Stair`, `Voltage Drop`.
2. **Pick #2 — Preview deployment & domain/brand (`CP-000` / `CP-002` / `CP-009`):** Connect hosted preview pipeline (e.g., Vercel/Cloudflare) for `noindex` branch previews, then finalize domain selection before production launch (`CP-010`) and ad experiment (`CP-012`).

## Release status

No domain has been purchased or configured; no hosted preview, production site, advertising, marketplace app, or public API is running. All routes remain `noindex` locally until preview/domain/release gates pass.
