# Mortgage Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `mortgage`
- **Display name:** Mortgage Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `review`
- **Risk tier:** B (empirical/financial model — standard US fixed-rate amortization + optional ownership cost estimates)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/mortgage-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/mortgage-calculator.html](https://www.calculator.net/mortgage-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate monthly mortgage principal & interest (P&I), total monthly housing cost (with optional property tax, home insurance, PMI, HOA, and other costs), total interest paid, payoff timeline, and an annual/monthly amortization schedule, including extra-payment scenarios.
- **Primary query intent hypothesis:** `mortgage calculator`
- **Related query phrasing / aliases:** `mortgage payment calculator`, `home loan calculator`, `mortgage amortization calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Mortgage Calculator`
- **Page content that makes this tool distinct:** Clear separation of P&I from escrow/ownership costs, explicit fixed-rate amortization formula, worked example ($400,000 home, 20% down, 6% APR, 30 years = $1,918.56/mo P&I), extra-payment savings comparison, and interactive annual/monthly schedule.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Mortgage Calculator; sibling links to Loan, Amortization, Refinance, and House Affordability placeholders.
- **Indexation/canonical policy:** Canonical `/mortgage-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `homePrice` | Home Price | Always | Decimal `1` to `100,000,000` | USD (`$`) | `400000` | Inline error if ≤ 0, non-finite, or > 100M | Local-only |
| `downPayment` | Down Payment | Always | Decimal `>= 0` (`< 100` if `%`, `< homePrice` if `$`) | `%` or `$` | `20` | Inline error if negative or ≥ 100% / ≥ homePrice | Local-only |
| `downPaymentUnit` | Down Payment Unit | Always | Enum: `percent` \| `amount` | `%` \| `$` | `percent` | Allowlisted enum | Local-only |
| `loanTermYears` | Loan Term | Always | Integer `1` to `50` | Years | `30` | Inline error if not integer in `1..50` | Local-only |
| `interestRate` | Interest Rate (APR) | Always | Decimal `0` to `50` | `%` annual | `6` | Inline error if `< 0` or `> 50` | Local-only |
| `includeCosts` | Include Taxes & Costs | Optional | Boolean | — | `true` | Toggle optional escrow/ownership fields | Local-only |
| `propertyTax` | Property Taxes (Annual) | Optional | Decimal `>= 0` | `%` of home price or `$`/yr | `1.2` (`percent`) | Inline error if negative | Local-only |
| `homeInsurance` | Home Insurance (Annual) | Optional | Decimal `>= 0` | `$`/yr or `%` | `1500` (`amount`) | Inline error if negative | Local-only |
| `pmi` | PMI Insurance (Annual) | Optional | Decimal `>= 0` | `$`/yr or `%` of loan | `0` (`amount`) | Inline error if negative; drops at 80% LTV | Local-only |
| `hoaMonthly` | HOA Fee (Monthly) | Optional | Decimal `>= 0` | `$`/mo | `0` | Inline error if negative | Local-only |
| `otherCostsAnnual` | Other Costs (Annual) | Optional | Decimal `>= 0` | `$`/yr | `0` | Inline error if negative | Local-only |
| `extraMonthly` | Extra Monthly Payment | Optional | Decimal `>= 0` | `$`/mo | `0` | Inline error if negative | Local-only |
| `extraYearly` | Extra Yearly Payment | Optional | Decimal `>= 0` | `$`/yr | `0` | Inline error if negative | Local-only |
| `extraOneTime` | One-Time Extra Payment | Optional | Decimal `>= 0` | `$` (Month 1) | `0` | Inline error if negative | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Standard US fixed-rate monthly compounding amortization (CFPB method).
- **Derivation/specification:**
  - Loan Principal: $L = \text{homePrice} - \text{downPaymentAmount}$
  - Monthly Interest Rate: $r = \frac{\text{interestRate}}{100 \times 12}$
  - Number of Monthly Payments: $n = \text{loanTermYears} \times 12$
  - Monthly Principal & Interest ($M$):
    - When $r = 0$: $M = \frac{L}{n}$
    - When $r > 0$: $M = L \cdot \frac{r(1+r)^n}{(1+r)^n - 1}$
  - Monthly Escrow/Costs: $\frac{\text{propertyTaxAnnual} + \text{homeInsuranceAnnual} + \text{otherCostsAnnual}}{12} + \text{hoaMonthly} + \text{pmiMonthly}$ (where PMI applies while remaining principal $> 0.80 \times \text{homePrice}$).
  - Extra Payments: Applied directly to principal each month (`extraMonthly`, `extraYearly` every 12th month, `extraOneTime` in month 1), capped at remaining balance.
- **Authoritative primary source(s):** [CFPB — How do mortgage lenders calculate monthly payments?](https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/)
- **Intermediate precision:** IEEE-754 double precision; display rounded to 2 decimal places (`USD`).
- **Worked examples:**
  1. `$400,000` home, `20%` down (`$80,000`), `30` years, `6%` APR, no extra costs → Loan `$320,000`, Monthly P&I `$1,918.56`, Total Interest `$370,682.19`, Total Paid `$690,682.19`.
  2. `$150,000` home, `$30,000` down, `10` years, `0%` APR → Loan `$120,000`, Monthly P&I `$1,000.00`, Total Interest `$0.00`.
  3. Extra `$200/mo` on Example 1 → Pays off in `293` months (`67` months saved), saving `$79,880+` in interest.

## UX and accessibility

- **UX archetype:** `schedule` (summary cards first, core 4 inputs prominent, progressive disclosure for Taxes/Costs and Extra Payments, interactive Annual/Monthly amortization table).
- **Keyboard & screen reader behavior:** Semantic `<label>` + `aria-describedby` + `aria-invalid`, `role="tablist"` or `aria-pressed` toggles for Annual/Monthly schedule and `%`/`$` unit selectors.
- **Privacy:** 100% client-side calculation; zero network requests or telemetry of entered financial values.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/mortgage.ts` (`calculateMortgage`) + `src/lib/calculators/mortgage.test.ts`
- **Page route:** `src/app/mortgage-calculator.html/page.tsx` + `src/components/mortgage-calculator.tsx`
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
