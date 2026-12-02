# Business Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `business-loan`
- **Display name:** Business Loan Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic compounding conversion, amortization, and IRR-based effective APR)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/business-loan-calculator.html`

## Inputs

- `loanAmount`: Loan principal (`$1`–`$100,000,000`, default `100000`)
- `interestRate`: Stated annual interest rate (`0`–`100%`, default `8.5`)
- `compounding`: `"annually"` | `"semiannually"` | `"quarterly"` | `"monthly"` | `"daily"` (default `"monthly"`)
- `loanTermYears`: Term years (`0`–`40`, default `5`)
- `loanTermMonths`: Term additional months (`0`–`11`, default `0`; total term `>= 1` month)
- `paybackFrequency`: `"annually"` | `"semiannually"` | `"quarterly"` | `"monthly"` | `"biweekly"` | `"weekly"` (default `"monthly"`)
- `originationFeePct`: Origination fee percentage (`0`–`50%`, default `2`)
- `documentationFee`: Documentation fee (`>= $0`, default `500`)
- `otherFees`: Other upfront fees (`>= $0`, default `0`)

## Formula, data, and results

- Effective annual rate from compounding `c`: `EAR = (1 + (APR / 100) / c)^c - 1`.
- Periodic rate for payback frequency `p`: `r_p = (1 + EAR)^(1 / p) - 1`.
- Periodic payment over `N` periods: `P * r_p * (1 + r_p)^N / ((1 + r_p)^N - 1)`.
- Net proceeds `= loanAmount - totalFees`; effective APR with fees solved by bisection on `NPV(netProceeds, periodicPayment) = 0`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary:** `$100,000` loan, `8.5%` APR, monthly compounding/payback, `5` years, `2%` origination + `$500` doc fee → Monthly payment `$2,051.65`, total fees `$2,500`, net proceeds `$97,500`, effective APR `≈ 9.63%`.
2. **Boundary (0% APR, 0 fees):** `$60,000`, `0%`, `5` years monthly → `$1,000.00/mo`, effective APR `0.00%`.
3. **Invalid:** `loanAmount = "0"` or `loanTermYears = "0"` with `loanTermMonths = "0"` → Inline validation error without silent clamping.
