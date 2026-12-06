# Progress and Next Steps

**Last updated:** 6 December 2026
**Repository:** [dentist-nikita/calculator-platform](https://github.com/dentist-nikita/calculator-platform)  
**State:** The local Next.js project includes all 191 catalog calculators and four category directories. The production site is live at [www.calculatorverse.net](https://www.calculatorverse.net) on AWS EC2. Owner reports Google Search Console ownership and sitemap success and that the homepage is indexed. Owner reports Bing ownership and sitemap success, a URL inspection status of discovered/not crawled, a successful live URL eligibility test, and an indexing request. The category-directory noindex correction is deployed on EC2; origin checks show `index, follow` for all four tabs. Public edge reinspection in Google Search Console remains pending because EC2 curl received a Cloudflare managed challenge. AdSense and public privacy-policy publication are not enabled.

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
- Owner-reported: Google ownership and sitemap submission succeeded, homepage is indexed; Bing ownership and sitemap submission succeeded, a URL live test is indexable, and an indexing request was submitted. AdSense is not enabled and the privacy policy remains unpublished pending confirmation.
### Category directory indexability correction (6 December 2026)
- Google Inspection identified `financial-calculator.html` as `noindex`. Source review found hard-coded `noindex` metadata on Financial, Fitness & Health, and Other category pages; Math already inherited the root setting.
- Removed those three page-level overrides. A production-configured build emitted `index, follow` for all four category pages. Deployed on EC2 as `calculator-platform:category-indexable-20261206`; Nginx now serves the loopback canary at port 3002 after `nginx -t` passed. Origin checks returned `index, follow` for Financial, Fitness & Health, Math, and Other. Google live reinspection remains pending; a direct EC2 request through Cloudflare received a managed 403 challenge.
- The `[calculator]` fallback route still applies `noindex` to entries awaiting review; audit that separate route policy before changing it.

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
2. **Production category metadata rollout and search follow-up:** Run Google Search Console live tests on all four category URLs to confirm the deployed metadata through Cloudflare, then monitor Google/Bing crawl and indexing reports. Ads remain a later release after privacy and AdSense gates.
3. **Optional API/MCP Follow-On (`CP-008` / `CP-011`):** Expose versioned REST/MCP endpoints backed by the shared `src/lib/calculators/` TypeScript core after web launch.

## Release status

The production site is live at [www.calculatorverse.net](https://www.calculatorverse.net) on AWS EC2. Google and Bing ownership verification and sitemap submissions are owner-reported complete; Google reports the homepage indexed. The four category-page source metadata correction is build-verified locally and awaits production deployment. Ads, AdSense approval, public privacy-policy publication, marketplace app, and public API are not enabled.
