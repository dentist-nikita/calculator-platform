# Depreciation Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `depreciation`
- **Display name:** Depreciation Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic GAAP/accounting depreciation schedules)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/depreciation-calculator.html`

## Inputs

- `method`: `"straight-line"` | `"declining-balance"` | `"syd"` (Sum of Years' Digits)
- `assetCost`: Original asset cost (`> $0`, max `$1,000,000,000`, default `15000`)
- `salvageValue`: Expected salvage value (`$0` to `assetCost`, default `3000`)
- `usefulLifeYears`: Useful life in whole years (`1`–`100`, default `5`)
- `depreciationFactor`: Declining balance factor in `%` (`100`–`500`, default `200` for double-declining balance)
- `firstYearConvention`: `"full-year"` | `"half-year"` | `"mid-quarter"` (default `"full-year"`)
- `roundToDollars`: Boolean toggle (`false` default)

## Formula, data, and results

- **Depreciable base:** `B = assetCost - salvageValue`.
- **Straight-Line:** Annual expense `= B / N`, prorated by first-year convention (`1`, `0.5`, or `0.125` for mid-quarter Q4), with final partial year completing `B`.
- **Declining Balance:** Annual rate `= (depreciationFactor / 100) / N` applied to beginning book value, floored so ending book value never drops below `salvageValue`.
- **Sum of Years' Digits (SYD):** `SYD = N * (N + 1) / 2`; year `t` fraction `= (N - t + 1) / SYD` of `B`.
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (Straight-Line):** `$15,000` cost, `$3,000` salvage, `5` years, full-year → `$2,400/yr`, total depreciation `$12,000`.
2. **Ordinary (Double-Declining Balance):** `$15,000` cost, `$3,000` salvage, `5` years, `200%` factor → Year 1 depreciation `$6,000`, Year 2 `$3,600`, cumulative capped at `$12,000`.
3. **Invalid:** `salvageValue > assetCost` or `usefulLifeYears = "0"` → Inline validation error without silent clamping.
