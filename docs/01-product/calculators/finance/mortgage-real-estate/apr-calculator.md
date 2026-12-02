# APR Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `apr`
- **Display name:** APR Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — Truth in Lending Act / Regulation Z actuarial APR)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/apr-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/apr-calculator.html](https://www.calculator.net/apr-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Find the true Annual Percentage Rate (APR) of a general installment loan or a mortgage loan after accounting for upfront fees, loaned/financed fees, discount points, and PMI.
- **Primary query intent hypothesis:** `apr calculator`
- **Title tag / H1 / summary:** `APR Calculator`
- **Page content that makes this tool distinct:** Dual-mode General APR and Mortgage APR calculators using Regulation Z actuarial root-finding (Newton-Raphson with bisection fallback), fee breakdown, worked examples, and local-only privacy.
- **Internal links:** Home → Financial Calculators → APR Calculator; sibling financial tools in right rail.
- **Structured data:** `WebApplication` (`FinanceApplication`, `operatingSystem: "Any"`, free `Offer`).

## Inputs

### General APR Mode (`mode = "general"`)

| Field ID | Label | Type / Range | Default | Validation / Error |
|---|---|---|---|---|
| `loanAmount` | Loan Amount ($) | Decimal `(0, 100,000,000]` | `"100000"` | Inline error |
| `termYears` | Loan Term (Years) | Integer `[0, 100]` | `"10"` | Total term `1..1,200` months |
| `termMonths` | Additional Months | Integer `[0, 1199]` | `"0"` | Total term `1..1,200` months |
| `interestRate` | Interest Rate (% Nominal) | Decimal `[0, 100]` | `"6"` | Inline error |
| `compounding` | Compounding Frequency | Enum (Annually..Continuously) | `"monthly"` | Enum |
| `payback` | Pay Back Frequency | Enum (Daily..Annually) | `"monthly"` | Enum |
| `loanedFees` | Loaned / Financed Fees ($) | Decimal `[0, 100,000,000]` | `"0"` | Inline error |
| `upfrontFees` | Upfront Fees ($) | Decimal `[0, loanAmount)` | `"2500"` | Must be `< loanAmount` |

### Mortgage APR Mode (`mode = "mortgage"`)

| Field ID | Label | Type / Range | Default | Validation / Error |
|---|---|---|---|---|
| `houseValue` | Home Price ($) | Decimal `(0, 100,000,000]` | `"350000"` | Inline error |
| `downPaymentPercent` | Down Payment (%) | Decimal `[0, 100)` | `"20"` | Must be `< 100%` |
| `mortgageTermYears` | Loan Term (Years) | Integer `[1, 50]` | `"30"` | Inline error |
| `mortgageInterestRate` | Interest Rate (% Note) | Decimal `[0, 100]` | `"6.2"` | Inline error |
| `loanFees` | Loan Origination &amp; Closing Fees ($) | Decimal `[0, 100,000,000]` | `"3500"` | Net proceeds `> 0` |
| `points` | Discount Points (%) | Decimal `[0, 20]` | `"0.5"` | Net proceeds `> 0` |
| `pmiAnnual` | Annual PMI ($/yr) | Decimal `[0, 1,000,000]` | `"0"` | Inline error |

## Formula, data, and results

- **Authoritative primary source(s):** CFPB / Federal Reserve Regulation Z (12 CFR § 1026.22 & Appendix J), actuarial APR method.
- **Equation:** Solve for periodic APR rate $x = \text{APR} / m$ (where $m$ is payments per year) such that the present value of all $N$ scheduled payments $P$ equals the net amount financed $A_{\text{net}}$:
  $$A_{\text{net}} = \sum_{k=1}^{N} \frac{P}{(1 + x)^k} = P \cdot \frac{1 - (1 + x)^{-N}}{x}$$
  - **General APR:** $P$ is amortized on $(L + F_{\text{loaned}})$ using effective periodic rate $i$ (converted from nominal rate $r$ and compounding $c$ to payback $m$); $A_{\text{net}} = L - F_{\text{upfront}}$.
  - **Mortgage APR:** $L = H \cdot (1 - d/100)$; $P = \text{amortize}(L, r/1200, 12T) + \text{PMI}_{\text{annual}}/12$; $A_{\text{net}} = L - F_{\text{loan}} - L \cdot (\text{points}/100)$.
- **Solver:** Newton-Raphson with safeguarded bisection fallback to tolerance $10^{-10}$ (max 100 iterations).

### Worked examples

1. **General APR (default):** $L = \$100{,}000$, $10\text{ yr}$ monthly, $r = 6\%$, $F_{\text{loaned}} = \$0$, $F_{\text{upfront}} = \$2{,}500$ $\Rightarrow P = \$1{,}110.21/\text{mo}$, $A_{\text{net}} = \$97{,}500$, Real APR $= 6.563\%$.
2. **Mortgage APR (default):** $H = \$350{,}000$, $20\%$ down ($L = \$280{,}000$), $30\text{ yr}$, $r = 6.2\%$, fees $= \$3{,}500$, points $= 0.5\%$ ($\text{points cost} = \$1{,}400$), PMI $= \$0$ $\Rightarrow P = \$1{,}714.91/\text{mo}$, $A_{\text{net}} = \$275{,}100$, Real APR $= 6.367\%$.
3. **Boundary (zero fees):** $F_{\text{upfront}} = \$0$, $F_{\text{loaned}} = \$0$, monthly compounding & payback, $r = 6\%$ $\Rightarrow$ Real APR $= 6.000\%$.
4. **Error (upfront fees exceed loan):** $L = \$100{,}000$, $F_{\text{upfront}} = \$100{,}000$ $\Rightarrow$ inline error because net amount financed must be greater than $\$0$.

## UX, accessibility, and privacy

- Uses `.calculator-workbench` split layout, `maxLength={32}`, `<label htmlFor>`, `sr-only` hints, `aria-describedby`, `aria-invalid`, and `aria-live="polite"` on `.answer-panel` only.
- 100% client-side calculation.
