# Progress and Next Steps

**Last updated:** 2 December 2026  
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** Local Next.js prototype includes the homepage scientific-style calculator, **all 191/191 catalog calculators live**, and four category directories (`/financial-calculator.html`, `/fitness-and-health-calculator.html`, `/math`, `/other-calculator.html`). Every calculator has its PRD spec, pure TypeScript engine, Vitest unit tests, compact above-the-fold `.calculator-workbench` UI, right-rail `<PageAdRailLayout>`, and original `.seo-guide` + `.faq-list` content.

## Completed milestones

### 1. Full 191-Calculator Catalog Complete (`191/191` live routes)
- **Baseline (`1`):** Percentage Calculator (`/percent-calculator.html`), homepage bounded scientific calculator, Math right-rail basic calculator.
- **Wave 1 (`15`):** Mortgage, Loan, Auto Loan, Amortization, Compound Interest, Interest, Credit Cards Payoff, Salary, Calorie, BMR, Scientific, Fraction, Age, Date, Tip.
- **Wave 2 (`25`):** Refinance, House Affordability, Debt-to-Income Ratio, Rent vs. Buy, Payment, APR, ROI, Investment, Savings, Sales Tax, Margin, Discount, BMI, Body Fat, Pace, TDEE, Macro, Standard Deviation, GPA, Grade, Password Generator, IP Subnet, Concrete, Square Footage, Fuel Cost.
- **Wave 3 (`20`):** Income Tax, Take-Home-Paycheck, Inflation, Currency, FHA Loan, VA Mortgage, 401(k), Roth IRA, IRA, Retirement, Social Security, Pregnancy, Due Date, Ovulation, Pregnancy Weight Gain, GFR, BAC, Time Zone, Stair, Voltage Drop.
- **Wave 4 (`130` — 100% catalog completion):**
  - **Maths (`34`):** All remaining Basic Math, Statistics, and Geometry calculators (`38/38` total).
  - **Finance (`40`):** All remaining Mortgage/Real Estate, Auto, Investment/TVM, Retirement, Tax, Debt, and Business calculators (`71/71` total).
  - **Health & Fitness (`15`):** All remaining Fitness, Pregnancy, and Nutrition/Body calculators (`28/28` total).
  - **Others (`41`):** All remaining Date/Time, Housing/Building, Measurements/Science, Electronics, Internet, Utility, Weather, Transportation, and Entertainment calculators (`54/54` total).
- **Verification:** `npx vitest run` (**191 test files, 850 tests passing**), `npx tsc --noEmit` (`0` errors), and `npm run build` (all static routes compiled cleanly).

### 2. Documentation, PRD, UX & Reference Data
- Confirmed `en-US` launch locale (`D-01`), documented [Calculator Development & Monetization Strategy](calculator-development-strategy.md) and [Calculator Build Playbook](calculator-build-playbook.md), and created `.agents/agents/calculator-builder.md`.
- **Per-section, per-subsection, per-calculator PRD tree** under [`docs/01-product/calculators/`](../01-product/calculators/README.md) (`4` sections, `21` subsections, `191` calculator specs) and **crawled reference data** under [`data/reference/calculator-net/`](../../data/reference/calculator-net/README.md).

## What to pick next (Release & Deployment gates)

1. **Qualified Reviewer Sign-Off (`D-04` / `D-11`):** Complete specialist/domain sign-offs for `Tier C/D` tools (`Tax`, `Retirement`, `Pregnancy`, `GFR`, `BAC`, `Stair`, `Voltage Drop`).
2. **Preview Deployment & Domain/Brand (`CP-000` / `CP-002` / `CP-009`):** Connect hosted preview pipeline (e.g., Vercel/Cloudflare) for `noindex` branch previews, finalize domain selection (`CP-002`), and run production launch (`CP-010`) + Search Console & ad experiment (`CP-012`).
3. **Optional API/MCP Follow-On (`CP-008` / `CP-011`):** Expose versioned REST/MCP endpoints backed by the shared `src/lib/calculators/` TypeScript core after web launch.

## Release status

No domain has been purchased or configured; no hosted preview, production site, advertising, marketplace app, or public API is running. All routes remain `noindex` locally until preview/domain/release gates pass.
