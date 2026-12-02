# Concrete Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Housing/Building](README.md)

## Identity and discovery

- **Calculator ID:** `concrete`
- **Display name:** Concrete Calculator
- **Primary category / parent navigation:** Others → Housing/Building
- **Code catalog ID:** `housing-building`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** B (empirical/scientific model — geometric volume + manufacturer bag yield assumptions)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/concrete-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/concrete-calculator.html](https://www.calculator.net/concrete-calculator.html)

## Inputs (`en-US` defaults)

Modes (`mode`):
1. `slab` — **Slabs, Footings, or Walls**
2. `column` — **Holes, Columns, or Round Footings**
3. `curb` — **Curb & Gutter Barrier**
4. `stairs` — **Stairs**

Length units supported for every dimension (`feet`, `inches`, `yards`, `meters`, `centimeters`):
- `feet` (`ft`): `1 ft`
- `inches` (`in`): `1/12 ft` (exact)
- `yards` (`yd`): `3 ft` (exact)
- `meters` (`m`): `1 / 0.3048 ft` (exact NIST SP 811)
- `centimeters` (`cm`): `1 / 30.48 ft` (exact NIST SP 811)

| Mode | Field ID | Label | Type / Range | Default | Error / Validation |
|---|---|---|---|---|---|
| `slab` | `slabLength` | Length (`l`) | decimal `(0, 100000]` | `10` (`feet`) | Inline error, no silent clamp |
| `slab` | `slabWidth` | Width (`w`) | decimal `(0, 100000]` | `10` (`feet`) | Inline error, no silent clamp |
| `slab` | `slabThickness` | Thickness / Height (`h`) | decimal `(0, 10000]` | `4` (`inches`) | Inline error, no silent clamp |
| `slab` | `slabQuantity` | Quantity | integer `[1, 1000]` | `1` | Inline error, no silent clamp |
| `column` | `columnDiameter` | Diameter (`d`) | decimal `(0, 10000]` | `12` (`inches`) | Inline error, no silent clamp |
| `column` | `columnDepth` | Depth / Height (`h`) | decimal `(0, 10000]` | `4` (`feet`) | Inline error, no silent clamp |
| `column` | `columnQuantity` | Quantity | integer `[1, 1000]` | `4` | Inline error, no silent clamp |
| `curb` | `curbDepth` | Curb Depth | decimal `(0, 10000]` | `6` (`inches`) | Inline error, no silent clamp |
| `curb` | `gutterWidth` | Gutter Width | decimal `[0, 10000]` | `12` (`inches`) | Inline error, no silent clamp |
| `curb` | `curbHeight` | Curb Height | decimal `(0, 10000]` | `6` (`inches`) | Inline error, no silent clamp |
| `curb` | `flagThickness` | Flag / Gutter Thickness | decimal `(0, 10000]` | `6` (`inches`) | Inline error, no silent clamp |
| `curb` | `curbLength` | Length | decimal `(0, 100000]` | `20` (`feet`) | Inline error, no silent clamp |
| `curb` | `curbQuantity` | Quantity | integer `[1, 1000]` | `1` | Inline error, no silent clamp |
| `stairs` | `stairRun` | Run (Tread Depth) | decimal `(0, 1000]` | `11` (`inches`) | Inline error, no silent clamp |
| `stairs` | `stairRise` | Rise (Step Height) | decimal `(0, 1000]` | `7` (`inches`) | Inline error, no silent clamp |
| `stairs` | `stairWidth` | Stair Width | decimal `(0, 10000]` | `36` (`inches`) | Inline error, no silent clamp |
| `stairs` | `stairPlatformDepth` | Top Platform Depth | decimal `[0, 10000]` | `0` (`inches`) | Inline error, no silent clamp |
| `stairs` | `stairSteps` | Number of Steps | integer `[1, 100]` | `5` | Inline error, no silent clamp |
| `stairs` | `stairQuantity` | Quantity | integer `[1, 100]` | `1` | Inline error, no silent clamp |
| All | `wastePct` | Waste Factor (%) | decimal `[0, 50]` | `10` | Inline error, no silent clamp |

## Formulas & Authoritative Sources

- **Unit Conversions:** NIST Special Publication 811 (`1 ft = 0.3048 m` exact; `1 yd³ = 27 ft³` exact; `1 ft³ = 0.028316846592 m³` exact).
- **Slabs / Walls:** `V_base = L_ft × W_ft × T_ft × quantity`
- **Columns / Holes / Round Footings:** `V_base = π × (D_ft / 2)² × H_ft × quantity`
- **Curb & Gutter:** `V_base = (curbDepth_ft × (curbHeight_ft + flagThickness_ft) + gutterWidth_ft × flagThickness_ft) × curbLength_ft × quantity`
- **Stairs:** `V_base = width_ft × (run_ft × rise_ft × (steps × (steps + 1) / 2) + platformDepth_ft × (steps × rise_ft)) × quantity`
- **Waste Adjustment:** `V_total = V_base × (1 + wastePct / 100)`
- **Pre-Mixed Bag Estimates** (standard US concrete mix yields, e.g., Quikrete / Sakrete):
  - `40 lb` bag: `0.30 ft³` per bag → `ceil(V_total / 0.30)`
  - `60 lb` bag: `0.45 ft³` per bag → `ceil(V_total / 0.45)`
  - `80 lb` bag: `0.60 ft³` per bag → `ceil(V_total / 0.60)`

## Worked Examples

1. **Ordinary (Slab with 10% waste):** `10 ft × 10 ft × 4 in`, `quantity = 1`, `waste = 10%`.
   - `T_ft = 4 / 12 = 1/3 ft`.
   - `V_base = 10 × 10 × (1/3) = 33.3333 ft³` (`1.2346 yd³`).
   - `V_total = 33.3333 × 1.10 = 36.6667 ft³` = `1.3580 yd³` = `1.0383 m³`.
   - Bags: `40 lb = ceil(36.6667 / 0.30) = 123`, `60 lb = ceil(36.6667 / 0.45) = 82`, `80 lb = ceil(36.6667 / 0.60) = 62`.
2. **Boundary (0% waste, 4 columns):** `diameter = 12 in (1 ft)`, `depth = 4 ft`, `quantity = 4`, `waste = 0%`.
   - `V_base = π × 0.5² × 4 × 4 = 4π ≈ 12.5664 ft³` (`0.4654 yd³`, `0.3558 m³`).
   - Bags (`0%` waste): `80 lb = ceil(12.5664 / 0.60) = 21` bags.
3. **Invalid input:** `slabLength = "0"` or `wastePct = "60"` or `slabQuantity = "1.5"` → returns `{ ok: false, field, error }` with inline message and no silent clamping.

## Privacy & Disclosures

- 100% client-side calculation; no measurements or project details leave the browser.
- Bag counts are rounded up to whole bags based on standard `0.30 / 0.45 / 0.60 ft³` dry-mix yields; structural pours should be verified by a licensed contractor or engineer.
