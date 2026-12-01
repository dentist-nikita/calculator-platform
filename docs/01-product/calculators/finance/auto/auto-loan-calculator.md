# Auto Loan Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Auto](README.md)

## Identity and discovery

- **Calculator ID:** `auto-loan`
- **Display name:** Auto Loan Calculator
- **Primary category / parent navigation:** Finance → Auto
- **Code catalog ID:** `auto`
- **Lifecycle status:** `active`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/auto-loan-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/auto-loan-calculator.html](https://www.calculator.net/auto-loan-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate monthly auto loan payments, upfront cash due at signing, sales tax, total interest, and full amortization schedule while accounting for down payment, cash incentives, trade-in value/payoff, and whether taxes and fees are financed.
- **Primary query intent hypothesis:** `auto loan calculator`
- **Title tag / H1 / summary draft:** `Auto Loan Calculator`
- **Internal links:** Home → Financial Calculators → Auto Loan Calculator.
- **Structured data:** `WebApplication` (`FinanceApplication`, free `USD` offer).

## Inputs

All inputs are `en-US`, validated client-side with inline field errors and no silent clamping. Max input length: 32 characters.

| Field ID | Label | Type / Bounds | Default |
|---|---|---|---|
| `vehiclePrice` | Auto Price ($) | Decimal, `0 < x <= 10,000,000` | `50000` |
| `loanTermMonths` | Loan Term (Months) | Integer, `1 <= x <= 120` | `60` |
| `interestRate` | Interest Rate (% APR) | Decimal, `0 <= x <= 100` | `5` |
| `cashIncentives` | Cash Incentives ($) | Decimal, `0 <= x <= 10,000,000` | `0` |
| `downPayment` | Down Payment ($) | Decimal, `0 <= x <= 10,000,000` | `10000` |
| `tradeInValue` | Trade-in Value ($) | Decimal, `0 <= x <= 10,000,000` | `0` |
| `tradeInOwed` | Amount Owed on Trade-in ($) | Decimal, `0 <= x <= 10,000,000` | `0` |
| `salesTaxRate` | Sales Tax (%) | Decimal, `0 <= x <= 25` | `7` |
| `titleAndFees` | Title, Registration & Other Fees ($) | Decimal, `0 <= x <= 1,000,000` | `2000` |
| `includeTaxesAndFees` | Include taxes and fees in loan | Checkbox (`boolean`) | `false` |

## Formula, data, and results

- **Authoritative primary sources:**
  - Consumer Financial Protection Bureau (CFPB) — Auto Loan Truth in Lending (Regulation Z, 12 CFR Part 1026) monthly simple-interest amortization standard.
  - Standard US state motor-vehicle sales tax trade-in credit convention (taxable base reduced by trade-in allowance and manufacturer cash incentives, floored at $0).

### Equations
- $\text{Taxable Base} = \max(0, \text{vehiclePrice} - \text{tradeInValue} - \text{cashIncentives})$
- $\text{Sales Tax} = \text{Taxable Base} \times (\text{salesTaxRate} / 100)$
- $\text{Net Trade-In Equity} = \text{tradeInValue} - \text{tradeInOwed}$
- $\text{Base Financed} = \text{vehiclePrice} - \text{cashIncentives} - \text{downPayment} - \text{Net Trade-In Equity}$
- If `includeTaxesAndFees` is `true`:
  - $\text{Loan Amount } L = \text{Base Financed} + \text{Sales Tax} + \text{titleAndFees}$
  - $\text{Upfront Cash Due} = \text{downPayment}$
- If `includeTaxesAndFees` is `false`:
  - $\text{Loan Amount } L = \text{Base Financed}$
  - $\text{Upfront Cash Due} = \text{downPayment} + \text{Sales Tax} + \text{titleAndFees}$
- Monthly rate $r = (\text{interestRate} / 100) / 12$, $n = \text{loanTermMonths}$.
- Monthly payment $M = L / n$ if $r = 0$, else $M = L \cdot \frac{r(1+r)^n}{(1+r)^n - 1}$.
- $\text{Total Loan Payments} = M \times n$; $\text{Total Interest} = M \times n - L$; $\text{Total Out-of-Pocket Cost} = \text{Upfront Cash Due} + \text{Total Loan Payments}$.

### Worked Examples
1. **Ordinary (Default, taxes/fees upfront):** Price $\$50{,}000$, $60\text{ mo}$, $5\%$ APR, Down $\$10{,}000$, Tax $7\%$, Fees $\$2{,}000$, `includeTaxesAndFees = false` → $L = \$40{,}000$, Tax $= \$3{,}500$, Upfront $= \$15{,}500$, Monthly Pay $= \$754.85$, Total Interest $= \$5{,}290.96$.
2. **Ordinary (Taxes/fees financed + trade-in):** Price $\$50{,}000$, $60\text{ mo}$, $5\%$ APR, Down $\$5{,}000$, Trade-in $\$10{,}000$ ($0$ owed), Tax $7\%$, Fees $\$2{,}000$, `includeTaxesAndFees = true` → Taxable $= \$40{,}000$, Tax $= \$2{,}800$, $L = \$39{,}800$, Monthly Pay $= \$751.08$.
3. **Boundary (0% APR promotional financing):** Price $\$30{,}000$, $60\text{ mo}$, $0\%$ APR, Down $\$6{,}000$, `includeTaxesAndFees = false` → $L = \$24{,}000$, Monthly Pay $= \$400.00$, Total Interest $= \$0.00$.
4. **Invalid:** `downPayment` exceeds total cost (`loanAmount <= 0`) → Rejected with inline error on `downPayment`.

## UX and accessibility

- **UX archetype:** `scenario` with upfront vs. financed tax/fee toggle, summary cards, and annual/monthly amortization schedule.
- **Accessibility:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby`, `aria-live="polite"` on `.answer-panel` only. 100% client-side.
