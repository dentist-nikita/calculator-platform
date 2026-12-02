# ROI Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `roi`
- **Display name:** ROI Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — standard Return on Investment and Compound Annual Growth Rate)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/roi-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/roi-calculator.html](https://www.calculator.net/roi-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compute total Return on Investment (ROI), net investment gain/loss, and annualized ROI (CAGR) using either an investment length in years or exact start/end dates.
- **Primary query intent hypothesis:** `roi calculator`
- **Title tag / H1 / summary:** `ROI Calculator`
- **Page content that makes this tool distinct:** Supports both exact calendar date ranges (validated against calendar rollover) and numeric investment lengths, clearly distinguishing simple ROI from annualized ROI.
- **Internal links:** Home → Financial Calculators → ROI Calculator; sibling financial tools in right rail.
- **Structured data:** `WebApplication` (`FinanceApplication`, `operatingSystem: "Any"`, free `Offer`).

## Inputs

| Field ID | Label | Mode | Type / Range | Default | Validation / Error |
|---|---|---|---|---|---|
| `amountInvested` | Amount Invested ($) | All | Decimal `(0, 1,000,000,000]` | `"1000"` | Must be `> 0` |
| `amountReturned` | Amount Returned ($) | All | Decimal `[0, 1,000,000,000]` | `"2000"` | Must be `>= 0` |
| `timeMode` | Time Input Mode | All | `"dates" \| "length"` | `"length"` | Enum |
| `investmentLength` | Investment Length (Years) | `length` | Decimal `[0.001, 1000]` | `"2.5"` | Must be `> 0` |
| `startDate` | Start Date | `dates` | `YYYY-MM-DD` | `"2026-12-01"` | Valid calendar date, `< endDate` |
| `endDate` | End Date | `dates` | `YYYY-MM-DD` | `"2030-12-31"` | Valid calendar date, `> startDate` |

## Formula, data, and results

- **Authoritative primary source(s):** Standard financial Return on Investment and Compound Annual Growth Rate (CAGR) definitions.
- **Investment Gain ($):** $G = V_{\text{end}} - V_{\text{start}}$.
- **Simple ROI (%):** $\text{ROI} = \frac{V_{\text{end}} - V_{\text{start}}}{V_{\text{start}}} \times 100$.
- **Duration in years ($t$):**
  - `length` mode: $t = \text{investmentLength}$.
  - `dates` mode: $t = \frac{\text{days}(d_{\text{end}} - d_{\text{start}})}{365}$ using exact UTC calendar days.
- **Annualized ROI (%):**
  - If $V_{\text{end}} = 0$: $-100.00\%$.
  - Otherwise: $\text{ROI}_{\text{annual}} = \left[\left(\frac{V_{\text{end}}}{V_{\text{start}}}\right)^{1/t} - 1\right] \times 100$.

### Worked examples

1. **Ordinary (Length mode):** Invested $= \$1{,}000$, Returned $= \$2{,}000$, $t = 2.5\text{ yr}$ $\Rightarrow$ Gain $= \$1{,}000.00$, Simple ROI $= 100.00\%$, Annualized ROI $= 31.95\%$.
2. **Ordinary (Date mode):** Invested $= \$1{,}000$, Returned $= \$2{,}000$, `2026-12-01` to `2030-12-31` ($1{,}491$ days, $t = 1491/365 \approx 4.0849\text{ yr}$) $\Rightarrow$ Simple ROI $= 100.00\%$, Annualized ROI $= 18.49\%$.
3. **Boundary (Break-even & Total Loss):**
   - Returned $= \$1{,}000$ $\Rightarrow$ Gain $= \$0.00$, Simple ROI $= 0.00\%$, Annualized ROI $= 0.00\%$.
   - Returned $= \$0$ $\Rightarrow$ Gain $= -\$1{,}000.00$, Simple ROI $= -100.00\%$, Annualized ROI $= -100.00\%$.
4. **Error (End date before start date / zero invested):** `amountInvested = "0"` or `endDate <= startDate` $\Rightarrow$ inline error, no output.

## UX, accessibility, and privacy

- Uses `.calculator-workbench` split layout, `maxLength={32}`, `<label htmlFor>`, `sr-only` hints, `aria-describedby`, `aria-invalid`, and `aria-live="polite"` on `.answer-panel` only.
- 100% client-side calculation.
