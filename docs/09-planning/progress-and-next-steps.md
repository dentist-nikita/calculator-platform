# Progress and Next Steps

**Last updated:** 2 December 2026  
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** Local Next.js prototype includes the homepage scientific-style calculator, **61 live calculator routes** (Percentage Calculator + **all 15 Wave 1** + **all 25 Wave 2** + **all 20 Wave 3** calculators), four category directories (`/financial-calculator.html`, `/fitness-and-health-calculator.html`, `/math`, `/other-calculator.html`), and `noindex` placeholder routes for the remaining `130` planned tools in the `191`-calculator catalog.

## Completed milestones

### 1. Wave 1 complete (15/15 + Percentage Calculator = 16 live routes)
- **Baseline:** Percentage Calculator (`/percent-calculator.html`), homepage bounded scientific calculator, Math right-rail basic calculator.
- **Wave 1 Finance (`8/8`):** Mortgage, Loan, Auto Loan, Amortization, Compound Interest, Interest, Credit Cards Payoff, Salary.
- **Wave 1 Health & Fitness (`2/2`):** Calorie, BMR.
- **Wave 1 Maths (`2/2`):** Scientific, Fraction.
- **Wave 1 Others (`3/3`):** Age, Date, Tip.

### 2. Wave 2 complete (25/25 = 41 live routes total)
- **Wave 2 Finance (`12/12`):** Refinance, House Affordability, Debt-to-Income Ratio, Rent vs. Buy, Payment, APR, ROI, Investment, Savings, Sales Tax, Margin, Discount.
- **Wave 2 Health & Fitness (`5/5`):** BMI, Body Fat, Pace, TDEE, Macro.
- **Wave 2 Maths & Others (`8/8`):** Standard Deviation, GPA, Grade, Password Generator, IP Subnet, Concrete, Square Footage, Fuel Cost.

### 3. Wave 3 complete (20/20 = 61 live routes total)
- **Wave 3 Finance (`11/11`):** Income Tax (`/tax-calculator.html`), Take-Home-Paycheck (`/take-home-pay-calculator.html`), Inflation (`/inflation-calculator.html`), Currency (`/currency-calculator.html`), FHA Loan (`/fha-loan-calculator.html`), VA Mortgage (`/va-mortgage-calculator.html`), 401(k) (`/401k-calculator.html`), Roth IRA (`/roth-ira-calculator.html`), IRA (`/ira-calculator.html`), Retirement (`/retirement-calculator.html`), Social Security (`/social-security-calculator.html`).
- **Wave 3 Health & Fitness (`6/6`):** Pregnancy (`/pregnancy-calculator.html`), Due Date (`/due-date-calculator.html`), Ovulation (`/ovulation-calculator.html`), Pregnancy Weight Gain (`/pregnancy-weight-gain-calculator.html`), GFR (`/gfr-calculator.html`), BAC (`/bac-calculator.html`).
- **Wave 3 Others (`3/3`):** Time Zone (`/time-zone-calculator.html`), Stair (`/stair-calculator.html`), Voltage Drop (`/voltage-drop-calculator.html`).
- **Verification:** `npx vitest run` (**61 test files, 316 tests passing**), `npx tsc --noEmit` (`0` errors), and `npm run build` (`201/201` static pages).

### 4. Documentation, PRD, UX & Reference Data
- Confirmed `en-US` launch locale (`D-01`), documented the [Calculator Development & Monetization Strategy](calculator-development-strategy.md) and [Calculator Build Playbook](calculator-build-playbook.md), and created `.agents/agents/calculator-builder.md`.
- Implemented compact site/page headers, tooltip + `sr-only` hints, `.calculator-workbench` above-the-fold split UI, consistent right-rail ad placeholder + section links (`PageAdRailLayout`), and original `.seo-guide` + `.faq-list` blocks across all live pages.
- **Per-section, per-subsection, per-calculator PRD tree** under [`docs/01-product/calculators/`](../01-product/calculators/README.md) (`4` sections, `21` subsections, `191` calculator specs) and **crawled reference data** under [`data/reference/calculator-net/`](../../data/reference/calculator-net/README.md).

## What to pick next (Action queue)

1. **Pick #1 — Wave 4 Long-Tail Catalog Completion (`130` remaining tools):** Complete the remaining `Maths` (algebra, geometry, statistics), `Others` (unit conversions, weather, chemistry, transportation, entertainment), and remaining `Finance`/`Health` tools using `calculator-builder`.
2. **Pick #2 — Qualified Reviewer Sign-Off (`D-04` / `D-11`) & Preview Deployment (`CP-000` / `CP-009`):** Complete specialist sign-offs for `Tier C/D` tools (`Tax`, `Retirement`, `Pregnancy`, `GFR`, `BAC`, `Stair`, `Voltage Drop`), connect hosted preview pipeline, and finalize domain selection (`CP-002` / `CP-010`) before public indexing and ad experiments (`CP-012`).

## Release status

No domain has been purchased or configured; no hosted preview, production site, advertising, marketplace app, or public API is running. All routes remain `noindex` locally until preview/domain/release gates pass.
