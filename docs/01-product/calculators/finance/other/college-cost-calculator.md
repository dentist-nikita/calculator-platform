# College Cost Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `college-cost`
- **Display name:** College Cost Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic compounding and sinking-fund calculation)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/college-cost-calculator.html`

## Inputs

- `todayAnnualCost`: Today's annual college cost (`$1`–`$1,000,000`, default `30990`, with College Board presets)
- `costIncreaseRate`: Expected annual tuition/cost inflation (`0`–`30%`, default `5`)
- `collegeLengthYears`: Attendance duration in years (`1`–`10`, default `4`)
- `startInYears`: Years until college starts (`0`–`25`, default `3`)
- `percentFromSavings`: Target share funded from savings (`0`–`100%`, default `35`)
- `currentSavings`: Existing college savings (`$0`–`$50,000,000`, default `0`)
- `returnRate`: Expected pre-tax annual investment return (`0`–`50%`, default `5`)
- `taxRateOnReturn`: Effective tax rate on investment return (`0`–`100%`, default `25`; `0` for tax-advantaged 529 plans)

## Formula, data, and results

- Annual cost in attendance year `k` (`k = 0 .. collegeLengthYears - 1`): `Cost_k = todayAnnualCost * (1 + g)^(startInYears + k)`.
- Total projected cost: `sum(Cost_k)`.
- Target savings at college start: `targetSavingsAmount = totalProjectedCost * (percentFromSavings / 100)`.
- After-tax annual return: `r_net = (returnRate / 100) * (1 - taxRateOnReturn / 100)`.
- Projected existing savings at start: `currentSavings * (1 + r_net)^startInYears`.
- Shortfall: `max(0, targetSavingsAmount - projectedSavingsAtStart)`.
- Required monthly savings (when `startInYears > 0` and `shortfall > 0`): sinking-fund formula using `r_m = r_net / 12` over `n = startInYears * 12` months.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary:** `$30,990/yr` today, `5%` inflation, `4` years starting in `3` years, `35%` from savings, `$0` current savings, `5%` return, `25%` tax → Total cost `$154,624.87`, target savings `$54,118.70`, required monthly savings `≈ $1,422.70`.
2. **Boundary (0 years until start):** `startInYears = 0`, `$10,000` current savings → `requiredMonthlySavings = $0.00`, shortfall reported directly.
3. **Invalid:** `todayAnnualCost = "0"` or `percentFromSavings = "105"` → Inline validation error without silent clamping.
