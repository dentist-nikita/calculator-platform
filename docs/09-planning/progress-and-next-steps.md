# Progress and Next Steps

**Last updated:** 6 December 2026
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** The local Next.js project includes all 191 catalog calculators and four category directories. The public production site is live at [www.calculatorverse.net](https://www.calculatorverse.net) on AWS EC2; search indexability is enabled as of 6 December 2026. Google/Bing webmaster verification remains pending; AdSense and public privacy-policy publication are not enabled.

## Completed milestones

### Docker packaging
- Added a multi-stage Next.js standalone production image, non-root runtime, Docker Compose health check and local run workflow.
- Added a Docker image build step to the GitHub Actions CI workflow.
- Documented build-time SEO environment variables and production hosting requirements in [`Docker Deployment`](../13-release/docker-deployment.md).
- `npm run build` generated the standalone server and returned HTTP 200 locally. On 6 December 2026, an indexable Docker image was built and smoke-checked on EC2; production uses a direct Docker container behind Nginx rather than Docker Compose.

### Production search indexability (6 December 2026)
- Built and deployed `calculator-platform:indexable-20261206` with the canonical `www` URL and explicit `NEXT_PUBLIC_SITE_INDEXABLE=true` build argument.
- Verified the live homepage and a calculator route return HTTP 200 with `index, follow` and absolute canonical URLs. `robots.txt` allows crawling and the sitemap contains 196 canonical `www` URLs.
- Nginx serves the tested canary image and redirects HTTPS apex requests to `www`; previous container/config are retained for rollback.
- Search Console and Bing Webmaster Tools verification and sitemap submission remain account-owner follow-up. AdSense is not enabled and the privacy policy remains unpublished pending confirmation.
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
2. **Search Console and indexing follow-up:** Verify the production domain in Google Search Console and Bing Webmaster Tools, submit the sitemap, inspect URL indexing/canonical reports, and address crawl or content issues. Ads remain a later, separate release after privacy and AdSense gates.
3. **Optional API/MCP Follow-On (`CP-008` / `CP-011`):** Expose versioned REST/MCP endpoints backed by the shared `src/lib/calculators/` TypeScript core after web launch.

## Release status

The production site is live at [www.calculatorverse.net](https://www.calculatorverse.net) on AWS EC2 and is configured to allow search crawling. Search Console verification/submission and actual indexing remain unverified. Ads, AdSense approval, public privacy-policy publication, marketplace app, and public API are not enabled.
