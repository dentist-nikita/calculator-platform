# Progress and Next Steps

**Last updated:** 1 December 2026  
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** Local Next.js prototype includes the homepage scientific-style calculator, **16 live calculator routes** (Percentage Calculator + **all 15 Wave 1 calculators**), four category directories (`/financial-calculator.html`, `/fitness-and-health-calculator.html`, `/math`, `/other-calculator.html`), and `noindex` placeholder routes for the remaining `175` planned tools in the `191`-calculator catalog.

## Completed milestones

### 1. Wave 1 complete (15/15 Wave 1 calculators + Percentage Calculator = 16 live routes)
- **Baseline:** Percentage Calculator (`/percent-calculator.html`), homepage bounded scientific calculator, Math right-rail basic calculator.
- **Wave 1 Finance (`8/8`):**
  - Mortgage Calculator (`/mortgage-calculator.html`)
  - Loan Calculator (`/loan-calculator.html`)
  - Auto Loan Calculator (`/auto-loan-calculator.html`)
  - Amortization Calculator (`/amortization-calculator.html`)
  - Compound Interest Calculator (`/compound-interest-calculator.html`)
  - Interest Calculator (`/interest-calculator.html`)
  - Credit Cards Payoff Calculator (`/credit-card-payoff-calculator.html`)
  - Salary Calculator (`/salary-calculator.html`)
- **Wave 1 Health & Fitness (`2/2`):**
  - Calorie Calculator (`/calorie-calculator.html`)
  - BMR Calculator (`/bmr-calculator.html`)
- **Wave 1 Maths (`2/2`):**
  - Scientific Calculator (`/scientific-calculator.html`)
  - Fraction Calculator (`/fraction-calculator.html`)
- **Wave 1 Others (`3/3`):**
  - Age Calculator (`/age-calculator.html`)
  - Date Calculator (`/date-calculator.html`)
  - Tip Calculator (`/tip-calculator.html`)
- **Verification:** `npx vitest run` (`16` test files, `95` tests passing), `npx tsc --noEmit` (`0` errors), and `npm run build` (`201/201` static pages).

### 2. Documentation, PRD & reference data
- Confirmed `en-US` launch locale (`D-01`), documented the [Calculator Development & Monetization Strategy](calculator-development-strategy.md) and [Calculator Build Playbook](calculator-build-playbook.md), and created the reusable `calculator-builder` agent (`.agents/agents/calculator-builder.md`).
- **Per-section, per-subsection, per-calculator PRD tree** under [`docs/01-product/calculators/`](../01-product/calculators/README.md): `4` sections, `21` subsections, `191` calculator specification files (`217` markdown files total).
- **Crawled reference source data** under [`data/reference/calculator-net/`](../../data/reference/calculator-net/README.md): `5` hub JSONs (`hubs/`) and `191` per-calculator JSONs (`calculators/<section>/<subsection>/<slug>.json`) + `index.json`.

## What to pick next (Action queue)

1. **Pick #1 — Wave 2 High-RPM Finance & High-Intent Utilities (20 tools):**
   - Finance: `Refinance`, `House Affordability`, `Debt-to-Income Ratio`, `Rent vs. Buy`, `Payment`, `Investment`, `Savings`, `ROI`, `APR`, `Sales Tax` (manual rate mode), `Margin`, `Discount`.
   - Health & Fitness: `BMI` (requires `Tier D` screening copy/review), `Body Fat`, `TDEE`, `Macro`, `Pace`.
   - Maths & Others: `Standard Deviation`, `GPA`, `Grade`, `Password Generator`, `IP Subnet`, `Concrete`, `Square Footage`, `Fuel Cost`.
2. **Pick #2 — Preview deployment & domain/brand (`CP-000` / `CP-002` / `CP-009`):** Connect hosted preview pipeline (e.g., Vercel/Cloudflare) for `noindex` branch previews, then finalize domain selection before production launch (`CP-010`) and ad experiment (`CP-012`).

## Release status

No domain has been purchased or configured; no hosted preview, production site, advertising, marketplace app, or public API is running. All routes remain `noindex` locally until preview/domain/release gates pass.
