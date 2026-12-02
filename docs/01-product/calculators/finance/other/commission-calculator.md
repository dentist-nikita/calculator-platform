# Commission Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `commission`
- **Display name:** Commission Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic flat-rate and progressive marginal-tier commission math)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/commission-calculator.html`

## Inputs

- `mode`: `"simple"` (flat percentage) | `"tiered"` (base + flat or progressive tiers)
- `salesPrice`: Total sales volume (`$0`–`$1,000,000,000`, default `200000`)
- `simpleRate`: Flat commission rate in `simple` mode (`0`–`100%`, default `3`)
- `hasBaseCommission`: Boolean toggle (`true` default in tiered mode)
- `baseCommission`: Fixed or percentage base commission (`>= 0`, default `1000`)
- `baseUnit`: `"$"` | `"%"` (default `"$"`)
- `isTiered`: Boolean toggle (`true` default — progressive marginal tiers vs. flat variable)
- `flatVariable`, `flatVariableUnit`: Variable component when `isTiered` is `false`
- `tiers`: Up to 4 progressive tiers `{ upTo, rate, unit: "%" | "$" }` (empty `upTo` = uncapped remainder)

## Formula, data, and results

- **Simple mode:** `totalCommission = salesPrice * (simpleRate / 100)`.
- **Tiered mode:** `baseCommissionAmount` + marginal slice earnings across each active tier `[prevBound, upTo]`.
- `effectiveRatePct = salesPrice > 0 ? (totalCommission / salesPrice) * 100 : 0`.
- `netProceedsAfterCommission = salesPrice - totalCommission`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (`simple`):** `$200,000` sales, `3%` rate → Total commission `$6,000.00`, net proceeds `$194,000.00`.
2. **Ordinary (`tiered`):** `$200,000` sales, `$1,000` base + `3%` on first `$20,000` (`$600`) + `5%` on remaining `$180,000` (`$9,000`) → Total commission `$10,600.00` (`5.30%` effective).
3. **Boundary (`$0` sales):** `salesPrice = "0"` → `totalCommission = $0.00`, `effectiveRatePct = 0%`.
4. **Invalid:** Decreasing tier upper bounds (e.g., Tier 1 `50000`, Tier 2 `20000`) → Inline validation error without silent clamping.
