# Lease Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `lease`
- **Display name:** Lease Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic present-value annuity lease pricing and money-factor conversion)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/lease-calculator.html`

## Inputs

- `mode`: `"payment"` (solve monthly lease payment) | `"rate"` (solve implied APR & money factor)
- `assetValue`: Capitalized asset value (`$1`–`$100,000,000`, default `20000`)
- `residualValue`: End-of-lease residual value (`$0` to `assetValue`, default `8000`)
- `leaseTermYears`: Lease term years (`0`–`30`, default `3`)
- `leaseTermMonths`: Additional lease term months (`0`–`11`, default `0`; total `>= 1` month)
- `interestRate`: Annual interest rate APR in `payment` mode (`0`–`100%`, default `6`)
- `monthlyPayment`: Monthly payment in `rate` mode (`>= totalDepreciation / months`, default `405.06`)

## Formula, data, and results

- Monthly rate `r = APR / 1200`; money factor `= APR / 2400`.
- **Payment mode:** `PMT = (Asset - Residual * (1 + r)^(-n)) * r / (1 - (1 + r)^(-n))` (or `(Asset - Residual) / n` when `APR = 0`).
- **Rate mode:** Bisection solving `PMT(APR) = monthlyPayment` after verifying `monthlyPayment >= (Asset - Residual) / n`.
- `totalDepreciation = Asset - Residual`; `totalLeasePayments = PMT * n`; `totalInterestCharge = totalLeasePayments - totalDepreciation`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (`payment` mode):** `$20,000` asset, `$8,000` residual, `3` years (`36` mo), `6%` APR → Monthly payment `$405.06`, money factor `0.0025`, total depreciation `$12,000`, total interest `$2,582.28`.
2. **Boundary (`0%` APR):** `$20,000` asset, `$8,000` residual, `36` mo, `0%` APR → Monthly payment `$333.33`, total interest `$0.00`.
3. **Invalid:** `residualValue > assetValue` or `monthlyPayment < depreciation / months` in `rate` mode → Inline validation error without silent clamping.
