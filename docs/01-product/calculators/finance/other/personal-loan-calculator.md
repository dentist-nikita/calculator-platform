# Personal Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `personal-loan`
- **Display name:** Personal Loan Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic Truth in Lending Act / Regulation Z APR and amortization)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/personal-loan-calculator.html`

## Inputs

- `loanAmount`: Requested loan amount (`$1`–`$10,000,000`, default `15000`)
- `interestRate`: Stated annual interest rate (`0`–`100%`, default `9.5`)
- `loanTermYears`: Term years (`0`–`30`, default `3`)
- `loanTermMonths`: Term additional months (`0`–`11`, default `0`; total term `>= 1` month)
- `includeFeesAndInsurance`: Boolean toggle (`false` default)
- `originationFee`: Fee value (`0`–`50%` or `$`, default `3`)
- `originationFeeType`: `"percent"` | `"dollar"` (default `"percent"`)
- `originationFeeHandling`: `"deduct"` (deducted from proceeds) | `"add"` (financed into loan)
- `monthlyInsurance`: Optional monthly credit insurance (`>= $0`, default `0`)

## Formula, data, and results

- Monthly rate `r = interestRate / 1200`.
- Financed principal `P_fin = loanAmount + (originationFeeHandling === "add" ? fee : 0)`.
- Net proceeds `= loanAmount - (originationFeeHandling === "deduct" ? fee : 0)`.
- Monthly P&I `= P_fin * r * (1 + r)^n / ((1 + r)^n - 1)` (or `P_fin / n` if `r = 0`).
- Effective APR solved via bisection equating `netProceeds` to the present value of `totalMonthlyPayment` over `n` months.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (No fees):** `$15,000` loan, `9.5%`, `3` years → Monthly payment `$480.49`, total interest `$2,297.78`, effective APR `9.50%`.
2. **Ordinary (3% deducted origination fee):** `$15,000` loan, `9.5%`, `3` years, `3%` deducted fee (`$450`) → Net proceeds `$14,550`, monthly payment `$480.49`, effective APR `≈ 11.72%`.
3. **Invalid:** `loanAmount = "0"` or deducted fee `>= loanAmount` → Inline validation error without silent clamping.
