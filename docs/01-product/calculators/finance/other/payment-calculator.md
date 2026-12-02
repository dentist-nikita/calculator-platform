# Payment Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `payment`
- **Display name:** Payment Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/payment-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/payment-calculator.html](https://www.calculator.net/payment-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Solve for a fixed-term monthly loan payment or solve for the payoff time required at a chosen fixed monthly payment.
- **Primary query intent hypothesis:** `payment calculator`
- **Title tag / H1 / summary:** `Payment Calculator`
- **Page content that makes this tool distinct:** Dual-mode solver (Fixed Term vs. Fixed Monthly Payment), explicit amortization equations, annual/monthly repayment schedules, worked examples, and local-only calculation.
- **Internal links:** Home → Financial Calculators → Payment Calculator; sibling financial tools in right rail.
- **Structured data:** `WebApplication` (`FinanceApplication`, `operatingSystem: "Any"`, free `Offer`).

## Inputs

| Field ID | Label | Mode | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `mode` | Calculation Mode | All | `"fixed-term" \| "fixed-payment"` | — | `"fixed-term"` | Enum | Local-only |
| `loanAmount` | Loan Amount ($) | All | Decimal `(0, 100,000,000]` | USD (`en-US`) | `"200000"` | Inline error, no silent clamp | Local-only |
| `loanTermYears` | Loan Term (Years) | `fixed-term` | Decimal `[1/12, 100]` (`1..1,200` months) | Years | `"15"` | Inline error, no silent clamp | Local-only |
| `monthlyPayment` | Monthly Payment ($) | `fixed-payment` | Decimal `(0, 100,000,000]` and `> L * i` when `r > 0` | USD (`en-US`) | `"2000"` | Inline error if `<= first-month interest` | Local-only |
| `interestRate` | Interest Rate (% APR) | All | Decimal `[0, 100]` | % APR | `"6"` | Inline error, no silent clamp | Local-only |

- **String length limit:** Every text input is bounded to `maxLength={32}`.

## Formula, data, and results

- **Authoritative primary source(s):** Standard US closed-end fixed-rate amortization (CFPB / Truth in Lending Act Appendix J periodic level-payment formula).
- **Periodic monthly rate:** $i = \frac{r}{100 \times 12}$.
- **Mode 1 — Fixed Term** ($N = \text{round}(\text{loanTermYears} \times 12)$ months):
  - If $i = 0$: $M = \frac{L}{N}$.
  - If $i > 0$: $M = L \cdot \frac{i (1 + i)^N}{(1 + i)^N - 1}$.
- **Mode 2 — Fixed Monthly Payment**:
  - If $i = 0$: $N_{\text{exact}} = \frac{L}{M}$.
  - If $i > 0$: requires $M > L \cdot i$; $N_{\text{exact}} = \frac{\ln\left(\frac{M}{M - L \cdot i}\right)}{\ln(1 + i)}$.
  - Actual schedule runs $\lceil N_{\text{exact}} \rceil$ months (capped at 1,200 months), with the final payment adjusted to pay off the remaining principal plus final month's interest.
- **Intermediate precision:** IEEE-754 double precision throughout; currency rounded to 2 decimal places (`Intl.NumberFormat("en-US")`) for display.

### Worked examples

1. **Ordinary (Fixed Term):** $L = \$200{,}000$, $T = 15\text{ yr}$ ($N = 180$), $r = 6\%\text{ APR}$ ($i = 0.005$) $\Rightarrow M = \$1{,}687.71/\text{mo}$, total paid $= \$303{,}788.46$, total interest $= \$103{,}788.46$.
2. **Ordinary (Fixed Monthly Payment):** $L = \$200{,}000$, $M = \$2{,}000/\text{mo}$, $r = 6\%\text{ APR}$ $\Rightarrow N_{\text{exact}} = 138.98\text{ months}$ ($11\text{ yr } 7\text{ mo}$), 139 scheduled payments, total interest $\approx \$77{,}951.23$.
3. **Boundary (`0%` APR):** $L = \$12{,}000$, $T = 2\text{ yr}$ ($N = 24$), $r = 0\%$ $\Rightarrow M = \$500.00/\text{mo}$, total interest $= \$0.00$.
4. **Error (Negative amortization):** $L = \$200{,}000$, $r = 6\%$ (first-month interest $= \$1{,}000$), $M = \$900$ $\Rightarrow$ inline error on `monthlyPayment` explaining payment must exceed $\$1{,}000.00$.

## UX, accessibility, and privacy

- Uses `.calculator-workbench` split layout (inputs left, sticky `.answer-panel` + `.formula-caption` + `.calculator-workbench__stats` right, amortization schedule below).
- All inputs have `<label htmlFor>`, `<span className="sr-only">` hint, `aria-describedby`, `aria-invalid`, and `maxLength={32}`.
- 100% client-side calculation; no inputs transmitted off-device.
