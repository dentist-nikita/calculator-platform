# Budget Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `budget`
- **Display name:** Budget Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic household cash-flow aggregation, savings rate, and DTI ratio)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/budget-calculator.html`

## Inputs

All line items accept `{ amount, frequency: "month" | "year" }`:
- **Income:** `salary`, `pension`, `investment`, `otherIncome`, plus `taxRate` (`0`–`100%`, default `28`)
- **Housing:** `mortgage`, `propertyTax`, `rental`, `homeInsurance`, `hoaFee`, `homeMaintenance`, `utilities`
- **Transportation:** `autoLoan`, `autoInsurance`, `gasoline`, `autoMaintenance`, `parkingTolls`, `otherTransportation`
- **Debt & Other:** `creditCard`, `studentLoan`, `otherLoans`

## Formula, data, and results

- Annualized item `= frequency === "month" ? amount * 12 : amount`; monthly `= annual / 12`.
- `netAnnualIncome = grossAnnualIncome * (1 - taxRate / 100)`.
- `monthlySurplus = netMonthlyIncome - totalMonthlyExpenses`.
- `savingsRatePct = netMonthlyIncome > 0 ? (monthlySurplus / netMonthlyIncome) * 100 : 0`.
- `dtiRatioPct = grossMonthlyIncome > 0 ? (monthlyDebtPayments / grossMonthlyIncome) * 100 : 0` (sum of `autoLoan + creditCard + studentLoan + otherLoans`).
- `housingRatioPct = grossMonthlyIncome > 0 ? (monthlyHousing / grossMonthlyIncome) * 100 : 0`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary:** `$83,000` gross annual income (`28%` tax → `$59,760` net / `$4,980` mo), `$1,666.67` housing, `$458.33` transport, `$250` debt → Monthly surplus `≈ $2,605.00`, DTI `7.23%`.
2. **Boundary (Zero income):** All income `$0` → Zero division guarded; `savingsRatePct = 0`, `dtiRatioPct = 0`, no `NaN`.
3. **Invalid:** `taxRate = "120"` or negative/non-numeric line item → Inline validation error without silent clamping.
