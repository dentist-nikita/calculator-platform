# Square Footage Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Housing/Building](README.md)

## Identity and discovery

- **Calculator ID:** `square-footage`
- **Display name:** Square Footage Calculator
- **Primary category / parent navigation:** Others → Housing/Building
- **Code catalog ID:** `housing-building`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic geometric definition & exact unit conversions)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/square-footage-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/square-footage-calculator.html](https://www.calculator.net/square-footage-calculator.html)

## Inputs (`en-US` defaults)

Modes (`mode`):
1. `rectangle` — **Rectangle**
2. `circle` — **Circle**
3. `triangle` — **Triangle**
4. `multi-room` — **Multi-Room / Area**

Length units supported (`feet`, `inches`, `yards`, `meters`):
- `feet` (`ft`): `1 ft`
- `inches` (`in`): `1/12 ft` (exact)
- `yards` (`yd`): `3 ft` (exact)
- `meters` (`m`): `1 / 0.3048 ft` (exact NIST SP 811)

| Mode | Field ID | Label | Type / Range | Default | Error / Validation |
|---|---|---|---|---|---|
| `rectangle` | `rectLength` | Length | decimal `(0, 1000000]` | `20` (`feet`) | Inline error, no silent clamp |
| `rectangle` | `rectWidth` | Width | decimal `(0, 1000000]` | `15` (`feet`) | Inline error, no silent clamp |
| `rectangle` | `rectQuantity` | Quantity | integer `[1, 1000]` | `1` | Inline error, no silent clamp |
| `circle` | `circleDiameter` | Diameter | decimal `(0, 1000000]` | `12` (`feet`) | Inline error, no silent clamp |
| `circle` | `circleQuantity` | Quantity | integer `[1, 1000]` | `1` | Inline error, no silent clamp |
| `triangle` | `triBase` | Base | decimal `(0, 1000000]` | `16` (`feet`) | Inline error, no silent clamp |
| `triangle` | `triHeight` | Height | decimal `(0, 1000000]` | `10` (`feet`) | Inline error, no silent clamp |
| `triangle` | `triQuantity` | Quantity | integer `[1, 1000]` | `1` | Inline error, no silent clamp |
| `multi-room` | `rooms` (1–12 items) | Room name, Length, Width, Quantity | length/width `(0, 1000000]`, qty `[1, 1000]` | `Living Room (20×15 ft)`, `Kitchen (14×12 ft)` | Inline error per room |
| All | `pricePerSqFt` | Price per sq ft (optional) | empty or decimal `[0, 100000]` | `""` (empty) | Inline error, no silent clamp |

## Formulas & Authoritative Sources

- **Unit Conversions:** NIST SP 811 (`1 ft = 0.3048 m` exact; `1 yd² = 9 ft²` exact; `1 ft² = 0.09290304 m²` exact; `1 acre = 43,560 ft²` exact).
- **Rectangle:** `A_ft² = L_ft × W_ft × quantity`
- **Circle:** `A_ft² = π × (D_ft / 2)² × quantity`
- **Triangle:** `A_ft² = 0.5 × B_ft × H_ft × quantity`
- **Multi-Room:** `A_ft² = Σ (L_i_ft × W_i_ft × qty_i)`
- **Optional Total Cost:** `totalCost = A_ft² × pricePerSqFt` (when `pricePerSqFt` is provided).

## Worked Examples

1. **Ordinary (Rectangle + Price):** `20 ft × 15 ft`, `quantity = 1`, `pricePerSqFt = $4.50`.
   - `A = 300 ft²` = `33.3333 yd²` = `27.8709 m²` = `0.006887 acres`.
   - `totalCost = 300 × 4.50 = $1,350.00`.
2. **Multi-Room (Mixed units):** Room 1: `20 ft × 15 ft` (`300 ft²`), Room 2: `144 in × 120 in` (`12 ft × 10 ft = 120 ft²`).
   - Total `A = 420 ft²` = `46.6667 yd²` = `39.0193 m²`.
3. **Boundary / Invalid:** `rectLength = "0"` or `pricePerSqFt = "-5"` → returns `{ ok: false, field, error }` with inline error message.

## Privacy & Disclosures

- 100% client-side calculation; no property dimensions or pricing estimates leave the browser.
