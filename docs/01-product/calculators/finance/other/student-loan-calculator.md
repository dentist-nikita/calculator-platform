# Student Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `student-loan`
- **Display name:** Student Loan Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — standard amortization and interest capitalization)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/student-loan-calculator.html`

## Inputs

Three explicit modes:
1. **Simple (`simple`)**:
   - `simpleBalance`: Loan balance (`$1`–`$10,000,000`, default `35000`)
   - `simpleTermYears`: Loan term in years (`1`–`40`, default `10`)
   - `simpleRate`: Annual interest rate APR (`0`–`50%`, default `5.5`)
2. **Repayment (`repayment`)**:
   - `repayBalance`: Remaining balance (`$1`–`$10,000,000`, default `35000`)
   - `repayMonthlyPayment`: Regular monthly payment (`> $0`, default `400`)
   - `repayRate`: Annual interest rate APR (`0`–`50%`, default `5.5`)
   - `extraMonthly`: Optional extra monthly payment (`>= $0`, default `0`)
   - `extraYearly`: Optional extra annual payment (`>= $0`, default `0`)
   - `extraOneTime`: Optional one-time payment at month 1 (`>= $0`, default `0`)
3. **Projection (`projection`)**:
   - `projCurrentBalance`: Existing balance (`>= $0`, default `10000`)
   - `projAnnualNewLoan`: New borrowing per school year (`>= $0`, default `8000`)
   - `projYearsToGraduate`: Years remaining in school (`0`–`10`, default `2`)
   - `projGraceMonths`: Grace period after graduation (`0`–`24`, default `6`)
   - `projTermYears`: Repayment term after grace (`1`–`40`, default `10`)
   - `projRate`: Annual interest rate APR (`0`–`50%`, default `5.5`)
   - `projPayInterestInSchool`: Boolean toggle (`false` default — unpaid interest capitalizes at repayment)

## Formula, data, and results

- Monthly rate `r = APR / 1200`.
- Standard amortized payment: `M = P * r * (1 + r)^n / ((1 + r)^n - 1)` (or `P / n` when `r = 0`).
- **Repayment mode**: Validates that `repayMonthlyPayment` exceeds the first month's interest `P * r` so principal amortizes; simulates month-by-month with extra payments and compares against baseline payoff without extra payments.
- **Projection mode**: Simulates annual loan disbursements, in-school monthly simple interest accrual (capitalized if `projPayInterestInSchool` is `false`), grace-period interest accrual, and standard amortization over `projTermYears`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (Simple):** `$35,000` balance, `10` years, `5.5%` APR → Monthly payment `$379.84`, total payments `$45,580.93`, total interest `$10,580.93`.
2. **Boundary (0% APR):** `$12,000` balance, `10` years (`120` months), `0%` APR → Monthly payment `$100.00`, total interest `$0.00`.
3. **Invalid (Negative amortization in Repayment mode):** `$35,000` balance, `6%` APR (`$175/mo` interest), `$150/mo` payment → Inline error requiring payment above `$175.00`.
