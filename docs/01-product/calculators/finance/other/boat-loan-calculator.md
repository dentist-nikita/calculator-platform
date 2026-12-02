# Boat Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `boat-loan`
- **Display name:** Boat Loan Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic marine loan amortization, sales tax, and inverse price solver)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/boat-loan-calculator.html`

## Inputs

- `mode`: `"boat-price"` (solve monthly payment) | `"monthly-payment"` (solve affordable boat price)
- `boatPrice`: Boat purchase price (`$1`–`$50,000,000`, default `35000`)
- `targetMonthlyPayment`: Target monthly payment in `monthly-payment` mode (`> $0`, default `350`)
- `loanTerm`: Term length (`1`–`30` years or `1`–`360` months, default `10`)
- `loanTermUnit`: `"years"` | `"months"` (default `"years"`)
- `interestRate`: Annual interest rate (`0`–`100%`, default `7`)
- `downPayment`: Down payment (`>= $0` or `0`–`100%`, default `7000`)
- `downPaymentUnit`: `"$"` | `"%"` (default `"$"`)
- `tradeInValue`: Trade-in credit (`>= $0`, default `0`)
- `salesTaxRate`: Sales tax rate (`0`–`30%`, default `7`)
- `titleAndFees`: Title, registration, and documentation fees (`>= $0`, default `2000`)
- `includeFeesInLoan`: Boolean toggle (`false` default — pay tax & fees upfront)

## Formula, data, and results

- `salesTaxAmount = max(0, boatPrice - tradeInValue) * (salesTaxRate / 100)`.
- `loanAmount = max(0, boatPrice - downPaymentAmount - tradeInValue + (includeFeesInLoan ? salesTaxAmount + titleAndFees : 0))`.
- Standard monthly amortization `M = P * r * (1 + r)^n / ((1 + r)^n - 1)` with `r = APR / 1200`.
- Inverse `monthly-payment` mode solves for the maximum `boatPrice` whose resulting payment matches `targetMonthlyPayment`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (`boat-price`):** `$35,000` boat, `$7,000` down, `7%` APR, `10` years, `7%` tax (`$2,450`), `$2,000` fees upfront → Loan `$28,000`, payment `$325.10/mo`, upfront cash `$11,450`.
2. **Ordinary (`%` down + rolled-in fees):** `$35,000` boat, `20%` down (`$7,000`), fees rolled into loan → Loan `$32,450`, upfront cash `$7,000`.
3. **Invalid:** `boatPrice = "0"` or `loanTerm = "0"` → Inline validation error without silent clamping.
