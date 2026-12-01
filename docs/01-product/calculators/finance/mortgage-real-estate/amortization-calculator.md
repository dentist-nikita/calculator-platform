# Amortization Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `amortization`
- **Display name:** Amortization Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `active`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/amortization-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/amortization-calculator.html](https://www.calculator.net/amortization-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate fixed monthly loan payments, total interest, payoff timeline, interest savings from optional extra payments, and a full annual and monthly amortization schedule.
- **Primary query intent hypothesis:** `amortization calculator`
- **Title tag / H1 / summary draft:** `Amortization Calculator`
- **Internal links:** Home → Financial Calculators → Amortization Calculator.
- **Structured data:** `WebApplication` (`FinanceApplication`, free `USD` offer).

## Inputs

All inputs are `en-US`, validated client-side with inline field errors and no silent clamping. Max input length: 32 characters.

| Field ID | Label | Type / Bounds | Default |
|---|---|---|---|
| `loanAmount` | Loan Amount ($) | Decimal, `0 < x <= 100,000,000` | `200000` |
| `loanTermYears` | Loan Term (Years) | Integer, `0 <= x <= 50` | `15` |
| `loanTermMonths` | Loan Term (Months) | Integer, `0 <= x <= 599` (total term `1..600` months) | `0` |
| `interestRate` | Interest Rate (% APR) | Decimal, `0 <= x <= 100` | `6` |
| `extraMonthly` | Extra Monthly Payment ($) | Decimal, `0 <= x <= 100,000,000` | `0` |
| `extraYearly` | Extra Yearly Payment ($) | Decimal, `0 <= x <= 100,000,000` | `0` |
| `extraOneTime` | One-Time Extra Payment ($ in Month 1) | Decimal, `0 <= x <= 100,000,000` | `0` |

## Formula, data, and results

- **Authoritative primary sources:**
  - Consumer Financial Protection Bureau (CFPB), Regulation Z (12 CFR Part 1026) — standard monthly fixed-rate amortization.
  - Fannie Mae / Freddie Mac conventional monthly compounding convention ($r = \text{APR} / 12$).

### Equations
- Total months $n = \text{loanTermYears} \times 12 + \text{loanTermMonths}$.
- Monthly rate $r = (\text{interestRate} / 100) / 12$.
- Scheduled monthly payment: $M = L / n$ if $r = 0$, else $M = L \cdot \frac{r(1+r)^n}{(1+r)^n - 1}$.
- Month-by-month simulation ($m = 1, 2, \dots, n$ while balance $> 0$):
  - $\text{Interest}_m = \text{Balance}_{m-1} \times r$
  - $\text{Scheduled Principal}_m = \min(\text{Balance}_{m-1}, M - \text{Interest}_m)$
  - $\text{Extra}_m = \min(\text{Balance}_{m-1} - \text{Scheduled Principal}_m, \text{extraMonthly} + (\text{extraYearly if } m \bmod 12 = 0) + (\text{extraOneTime if } m = 1))$
  - $\text{Balance}_m = \text{Balance}_{m-1} - \text{Scheduled Principal}_m - \text{Extra}_m$

### Worked Examples
1. **Ordinary (Default 15-year):** $L = \$200{,}000$, $15\text{ yr } 0\text{ mo}$ ($180\text{ mo}$), $6\%$ APR, no extra → Monthly Payment $= \$1{,}687.71$, Total Interest $= \$103{,}788.46$, Total Paid $= \$303{,}788.46$.
2. **Ordinary (With extra payments):** Same loan with `extraMonthly = $200` → Payoff drops from $180$ months to $150$ months ($30$ months saved), saving over $\$18{,}000$ in interest.
3. **Boundary (0% APR):** $L = \$60{,}000$, $5\text{ yr}$ ($60\text{ mo}$), $0\%$ APR → Monthly Payment $= \$1{,}000.00$, Total Interest $= \$0.00$.
4. **Invalid:** `loanAmount = "0"` or `loanTermYears = "0", loanTermMonths = "0"` → Rejected with field-specific inline error.

## UX and accessibility

- **UX archetype:** `schedule` with collapsible extra-payment section (`.mortgage-disclosure`), summary stats, and Annual/Monthly schedule toggle.
- **Accessibility:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby`, `aria-live="polite"` on `.answer-panel` only. 100% client-side.
