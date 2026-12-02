# Discount Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `discount`
- **Display name:** Discount Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/discount-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/discount-calculator.html](https://www.calculator.net/discount-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate the final sale price and total savings from an original price using either a percentage discount or a fixed dollar amount off, with optional sales tax.
- **Primary query intent hypothesis:** `discount calculator`
- **Title tag / H1:** `Discount Calculator`
- **Internal links:** Home → Financial Calculators → Discount Calculator; related tools in `financial`.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `discountType` | Discount Type | Always | `"percent" \| "fixed"` | enum | `"percent"` | Mode selector | Local-only |
| `priceBefore` | Original Price ($) | Always | decimal string, `0` to `100,000,000`, max 32 chars | USD (`en-US`) | `"59.99"` | Inline error, no silent clamp | Local-only |
| `discountValue` | Discount (`%` or `$`) | Always | decimal string; `0`–`100` for percent, `0`–`priceBefore` for fixed, max 32 chars | `%` or USD | `"15"` | Inline error if out of bounds | Local-only |
| `taxRate` | Sales Tax (%) | Optional (`<details>`) | decimal string, `0` to `50`, max 32 chars | `%` | `"0"` | Inline error if out of bounds | Local-only |

## Formula, data, and results

- **Authoritative primary source(s):** Standard US retail discounting and sales tax arithmetic.
- **Formulas:**
  - **Percent off (`discountType === "percent"`):**
    - $\text{Amount Saved} = P_{\text{before}} \times \frac{D}{100}$
    - $P_{\text{after}} = P_{\text{before}} - \text{Amount Saved}$
    - $\text{Effective Discount (\%)} = D$
  - **Fixed amount off (`discountType === "fixed"`):**
    - $\text{Amount Saved} = D$ (requires $D \le P_{\text{before}}$)
    - $P_{\text{after}} = P_{\text{before}} - D$
    - $\text{Effective Discount (\%)} = \begin{cases} \frac{D}{P_{\text{before}}} \times 100 & P_{\text{before}} > 0 \\ 0 & P_{\text{before}} = 0 \end{cases}$
  - **Optional Sales Tax ($T\%$):**
    - $\text{Sales Tax} = P_{\text{after}} \times \frac{T}{100}$
    - $\text{Final Total with Tax} = P_{\text{after}} + \text{Sales Tax}$
- **Intermediate precision:** IEEE-754 double precision; rounded to 2 decimal places (`USD`) for display.
- **Worked examples:**
  1. **Ordinary (Percent off):** Original `$59.99`, `15%` off, `0%` tax → Saved `$9.00`, Final Price `$50.99`.
  2. **Fixed amount off + tax:** Original `$120.00`, `$30.00` off, `8%` tax → Discounted Price `$90.00` (`25.00%` off), Tax `$7.20`, Final Total `$97.20`.
  3. **Boundary (`0%` discount):** Original `$50.00`, `0%` off → Saved `$0.00`, Final Price `$50.00`.
  4. **Error (Fixed > Original):** Original `$40.00`, Fixed discount `$50.00` → Validation error: `Fixed discount cannot exceed the original price.`

## UX and accessibility

- **Layout:** `.calculator-workbench` split layout with `.mode-picker` for Percent off / Fixed amount off, collapsed `<details>` for optional sales tax, and sticky `.answer-panel`.
- **Accessibility:** `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; no inputs transmitted.
