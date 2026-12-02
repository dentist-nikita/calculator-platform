# Margin Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `margin`
- **Display name:** Margin Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/margin-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/margin-calculator.html](https://www.calculator.net/margin-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate gross profit margin percentage, markup percentage, gross profit, cost, or selling revenue for a product or service.
- **Primary query intent hypothesis:** `margin calculator`
- **Title tag / H1:** `Margin Calculator`
- **Internal links:** Home → Financial Calculators → Margin Calculator; related tools in `financial`.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Calculation Mode | Always | `"cost-revenue" \| "cost-margin" \| "cost-markup"` | enum | `"cost-revenue"` | Discriminated mode | Local-only |
| `cost` | Cost ($) | Always | decimal string, `0` to `100,000,000`, max 32 chars | USD (`en-US`) | `"120"` | Inline error, no silent clamp | Local-only |
| `revenue` | Revenue / Selling Price ($) | When `mode === "cost-revenue"` | decimal string, `> 0` (up to `100,000,000`), max 32 chars | USD (`en-US`) | `"160"` | Inline error if `<= 0` or invalid | Local-only |
| `marginPercent` | Gross Margin (%) | When `mode === "cost-margin"` | signed decimal string, `-1000` to `< 100`, max 32 chars | `%` | `"25"` | Inline error if `>= 100` or `< -1000` | Local-only |
| `markupPercent` | Markup (%) | When `mode === "cost-markup"` | signed decimal string, `-100` to `10000`, max 32 chars | `%` | `"33.33"` | Inline error if `< -100` or `> 10000` | Local-only |

## Formula, data, and results

- **Authoritative primary source(s):** Standard GAAP / Corporate Finance Institute (CFI) gross profit margin and markup definitions.
- **Formulas:**
  - **From Cost ($C$) & Revenue ($R$):**
    - $\text{Gross Profit} = R - C$
    - $\text{Gross Margin (\%)} = \frac{R - C}{R} \times 100$ (requires $R > 0$)
    - $\text{Markup (\%)} = \frac{R - C}{C} \times 100$ (returns `null` when $C = 0$)
  - **From Cost ($C$) & Gross Margin ($M\%$):**
    - $R = \frac{C}{1 - M / 100}$ (requires $M < 100$)
    - $\text{Gross Profit} = R - C$
    - $\text{Markup (\%)} = \frac{R - C}{C} \times 100$ (returns `null` when $C = 0$)
  - **From Cost ($C$) & Markup ($K\%$):**
    - $R = C \times \left(1 + \frac{K}{100}\right)$ (requires $K \ge -100$)
    - $\text{Gross Profit} = R - C$
    - $\text{Gross Margin (\%)} = \frac{R - C}{R} \times 100$ (returns `null` when $R = 0$)
- **Intermediate precision:** IEEE-754 double precision; rounded only for display (`2` decimal places for currency and percentages).
- **Worked examples:**
  1. **Ordinary (`cost-revenue`):** Cost `$120`, Revenue `$160` → Gross Profit `$40.00`, Gross Margin `25.00%`, Markup `33.33%`.
  2. **Reverse (`cost-margin`):** Cost `$120`, Gross Margin `25%` → Revenue `$160.00`, Gross Profit `$40.00`, Markup `33.33%`.
  3. **Boundary (`cost = 0`):** Cost `$0`, Revenue `$50` → Gross Profit `$50.00`, Gross Margin `100.00%`, Markup `null` (N/A).
  4. **Loss case (`cost-revenue`):** Cost `$160`, Revenue `$120` → Gross Profit `-$40.00`, Gross Margin `-33.33%`, Markup `-25.00%`.
  5. **Error (`cost-margin`):** Margin `100%` → Validation error: `Gross margin must be less than 100% to calculate revenue from cost.`

## UX and accessibility

- **Layout:** `.calculator-workbench` split layout with `.mode-picker` above inputs and sticky `.answer-panel` on the right.
- **Accessibility:** `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; no inputs transmitted.
