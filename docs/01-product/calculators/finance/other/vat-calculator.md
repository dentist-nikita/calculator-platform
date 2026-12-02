# VAT Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `vat`
- **Display name:** VAT Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — exact net/gross VAT arithmetic)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/vat-calculator.html`

## Inputs

- `mode`: `"add"` (add VAT to net price) | `"remove"` (extract VAT from gross price)
- `vatRate`: Value-added tax rate (`0`–`100%`, default `20`)
- `amount`: Net price (in `add` mode) or gross price (in `remove` mode) (`$0`–`$1,000,000,000`, default `100`)

## Formula, data, and results

- Let `r = vatRate / 100`.
- **Add VAT (`mode = "add"`):** `vatAmount = netPrice * r`, `grossPrice = netPrice + vatAmount`.
- **Remove VAT (`mode = "remove"`):** `netPrice = grossPrice / (1 + r)`, `vatAmount = grossPrice - netPrice`.
- **Tax share of gross:** `(vatAmount / grossPrice) * 100` (or `0` if `grossPrice === 0`).
- **Privacy:** 100% client-side calculation; zero network requests.

## Worked examples

1. **Ordinary (Add VAT):** `$100.00` net, `20%` VAT → VAT `$20.00`, gross `$120.00`, tax share `16.67%`.
2. **Ordinary (Remove VAT):** `$120.00` gross, `20%` VAT → Net `$100.00`, VAT `$20.00`.
3. **Boundary (0% VAT):** `$250.00` net, `0%` VAT → VAT `$0.00`, gross `$250.00`.
4. **Invalid:** `vatRate = "120"` or empty `amount` → Inline validation error without silent clamping.
