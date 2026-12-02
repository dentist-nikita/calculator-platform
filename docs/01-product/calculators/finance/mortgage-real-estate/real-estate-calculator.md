# Real Estate Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `real-estate`
- **Display name:** Real Estate Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `review`
- **Risk tier:** B (empirical/financial model — standard US fixed-rate mortgage + ongoing ownership cost estimation)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/real-estate-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/real-estate-calculator.html](https://www.calculator.net/real-estate-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate total monthly and annual cost of homeownership—including mortgage P&I, property taxes, homeowners insurance, HOA dues, and maintenance—plus total cash needed at closing.
- **Primary query intent hypothesis:** `real estate calculator`
- **Related query phrasing / aliases:** `home ownership cost calculator`, `real estate purchase calculator`, `total housing cost calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Real Estate Calculator`
- **Page content that makes this tool distinct:** Separates upfront cash-to-close (down payment + closing costs) from monthly PITI and ongoing maintenance/HOA carrying costs.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Real Estate Calculator; sibling links to Mortgage and House Affordability calculators.
- **Indexation/canonical policy:** Canonical `/real-estate-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `homePrice` | Home Price | Always | Decimal `> 0` to `100,000,000` | USD (`$`) | `450000` | Inline error if `<= 0`, non-finite, or `> 100M` | Local-only |
| `downPaymentPercent` | Down Payment | Always | Decimal `0` to `100` | `%` | `20` | Inline error if `< 0` or `> 100` | Local-only |
| `interestRate` | Interest Rate (APR) | Always | Decimal `0` to `100` | `%` annual | `6.5` | Inline error if `< 0` or `> 100` | Local-only |
| `loanTermYears` | Loan Term | Always | Integer `1` to `50` | Years | `30` | Inline error if not integer in `1..50` | Local-only |
| `propertyTaxRate` | Property Tax Rate | Optional | Decimal `0` to `25` | `%` annual | `1.2` | Inline error if `< 0` or `> 25` | Local-only |
| `homeInsuranceAnnual` | Annual Home Insurance | Optional | Decimal `0` to `100,000,000` | USD (`$`)/yr | `1800` | Inline error if `< 0` | Local-only |
| `hoaMonthly` | Monthly HOA Fee | Optional | Decimal `0` to `100,000,000` | USD (`$`)/mo | `0` | Inline error if `< 0` | Local-only |
| `maintenancePercent` | Annual Maintenance | Optional | Decimal `0` to `25` | `%` of home price/yr | `1` | Inline error if `< 0` or `> 25` | Local-only |
| `closingCostPercent` | Closing Costs | Optional | Decimal `0` to `25` | `%` of home price | `3` | Inline error if `< 0` or `> 25` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Standard US fixed-rate amortization (CFPB) combined with percentage-of-value carrying cost ratios.
- **Derivation/specification:**
  - Down payment: $D = P_{\text{home}} \times \frac{\text{downPaymentPercent}}{100}$; Loan amount: $L = P_{\text{home}} - D$
  - Closing costs: $C = P_{\text{home}} \times \frac{\text{closingCostPercent}}{100}$; Total cash needed: $D + C$
  - Monthly P&I: $M = L \cdot \frac{r(1+r)^n}{(1+r)^n - 1}$ (or $L / n$ if $r = 0$), where $r = \frac{\text{APR}}{1200}$, $n = \text{years} \times 12$
  - Monthly Property Tax: $\frac{P_{\text{home}} \times \text{taxRate}}{1200}$; Monthly Maintenance: $\frac{P_{\text{home}} \times \text{maintRate}}{1200}$
  - Total Monthly Housing Cost: $M + \text{tax}_{\text{mo}} + \frac{\text{insurance}_{\text{yr}}}{12} + \text{HOA}_{\text{mo}} + \text{maint}_{\text{mo}}$
- **Authoritative primary source(s):** [CFPB — Owning a Home](https://www.consumerfinance.gov/owning-a-home/)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. `$450,000` home, `20%` down (`$90,000`), `6.5%` APR, `30` yrs, `1.2%` tax, `$1,800/yr` insurance, `1%` maintenance, `3%` closing → Loan `$360,000`, Monthly P&I `$2,275.44`, Total Monthly Housing `$3,250.44`, Cash Needed `$103,500.00`.
  2. `100%` down (`$0` loan) → Monthly P&I `$0.00`, Total Interest `$0.00`, ongoing costs only.
  3. Invalid: `homePrice <= 0` → inline error `"Home price must be greater than $0."`.

## UX and accessibility

- **UX archetype:** `scenario` (`.calculator-workbench`, collapsible optional carrying-cost fields, `.mortgage-summary-grid` breakdown).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/real-estate-calculator.ts` (`calculateRealEstate`) + `src/lib/calculators/real-estate-calculator.test.ts`
- **Page route:** `src/app/real-estate-calculator.html/page.tsx` + `src/components/real-estate-calculator.tsx`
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
