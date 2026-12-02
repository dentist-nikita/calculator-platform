# Mortgage Payoff Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `mortgage-payoff`
- **Display name:** Mortgage Payoff Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `review`
- **Risk tier:** A (deterministic definition — standard US fixed-rate amortization & extra-payment simulation)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/mortgage-payoff-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/mortgage-payoff-calculator.html](https://www.calculator.net/mortgage-payoff-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Model how extra monthly, annual, one-time lump-sum, or biweekly payments accelerate US fixed-rate mortgage payoff and reduce total interest paid.
- **Primary query intent hypothesis:** `mortgage payoff calculator`
- **Related query phrasing / aliases:** `early mortgage payoff calculator`, `extra mortgage payment calculator`, `biweekly mortgage calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Mortgage Payoff Calculator`
- **Page content that makes this tool distinct:** Two input modes (`known` remaining term vs. `unknown` unpaid principal & P&I payment), four payoff strategies (`extra`, `biweekly`, `together`, `original`), worked example, and annual payoff schedule.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Mortgage Payoff Calculator; sibling links to Refinance and HELOC calculators.
- **Indexation/canonical policy:** Canonical `/mortgage-payoff-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `inputMode` | Remaining Term Mode | Always | Enum: `known` \| `unknown` | — | `known` | Allowlisted enum | Local-only |
| `payoffStrategy` | Payoff Strategy | Always | Enum: `extra` \| `biweekly` \| `together` \| `original` | — | `extra` | Allowlisted enum | Local-only |
| `originalLoanAmount` | Original Loan Amount | If `known` | Decimal `> 0` to `100,000,000` | USD (`$`) | `400000` | Inline error if `<= 0`, non-finite, or `> 100M` | Local-only |
| `originalTermYears` | Original Term | If `known` | Integer `1` to `50` | Years | `30` | Inline error if not integer in `1..50` | Local-only |
| `remainingYears` | Remaining Years | If `known` | Integer `0` to `50` | Years | `25` | Remaining months must be `1..originalTerm*12` | Local-only |
| `remainingMonths` | Remaining Months | If `known` | Integer `0` to `11` | Months | `0` | Inline error if not integer in `0..11` | Local-only |
| `unpaidPrincipal` | Unpaid Principal Balance | If `unknown` | Decimal `> 0` to `100,000,000` | USD (`$`) | `230000` | Inline error if `<= 0` or `> 100M` | Local-only |
| `monthlyPayment` | Monthly P&I Payment | If `unknown` | Decimal `> 0` to `100,000,000` | USD (`$`) | `1500` | Must exceed first month's interest | Local-only |
| `interestRate` | Interest Rate (APR) | Always | Decimal `0` to `100` | `%` annual | `6` | Inline error if `< 0` or `> 100` | Local-only |
| `extraMonthly` | Extra Monthly | If `extra` | Decimal `0` to `100,000,000` | USD (`$`)/mo | `500` | Inline error if `< 0` | Local-only |
| `extraAnnual` | Extra Yearly | If `extra` | Decimal `0` to `100,000,000` | USD (`$`)/yr | `0` | Inline error if `< 0` | Local-only |
| `extraOneTime` | One-Time Extra | If `extra` | Decimal `0` to `100,000,000` | USD (`$`) | `0` | Inline error if `< 0` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Standard US fixed-rate monthly compounding amortization with principal-only extra-payment simulation (CFPB method).
- **Derivation/specification:**
  - Monthly rate: $r = \frac{\text{APR}}{100 \times 12}$
  - In `known` mode: $M = L_0 \cdot \frac{r(1+r)^N}{(1+r)^N - 1}$ (or $L_0 / N$ if $r = 0$), and remaining principal $B_0 = M \cdot \frac{1 - (1+r)^{-n_{\text{rem}}}}{r}$.
  - Month-by-month simulation: $I_k = B_{k-1} \cdot r$, principal payment $P_k = \min(B_{k-1}, M - I_k + \text{Extra}_k)$, $B_k = B_{k-1} - P_k$.
  - In `biweekly` mode: biweekly payment is $M / 2$ applied 26 times per year (equivalent to 13 monthly payments per year, simulated at 26 periods/year with rate $\text{APR} / (100 \times 26)$).
- **Authoritative primary source(s):** [CFPB — How do mortgage lenders calculate monthly payments?](https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. `$400,000` original loan, `30` yr term, `6%` APR, `25` yrs remaining, `+$500/mo` extra → New payoff `17 yrs 3 mos` (`207` months vs `300`), saving `93` months and `~$117,000+` interest.
  2. `0%` APR, `$120,000` unpaid principal, `$1,000/mo` P&I, `$0` extra → `120` months (`10 yrs`), `$0.00` interest.
  3. Invalid: `monthlyPayment` less than first month's interest in `unknown` mode → inline error rejecting negative amortization.

## UX and accessibility

- **UX archetype:** `scenario` (`.calculator-workbench` split inputs/sticky result, `.mortgage-summary-grid` stats, collapsible `.mortgage-disclosure` annual schedule).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/mortgage-payoff-calculator.ts` (`calculateMortgagePayoff`) + `src/lib/calculators/mortgage-payoff-calculator.test.ts`
- **Page route:** `src/app/mortgage-payoff-calculator.html/page.tsx` + `src/components/mortgage-payoff-calculator.tsx`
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
