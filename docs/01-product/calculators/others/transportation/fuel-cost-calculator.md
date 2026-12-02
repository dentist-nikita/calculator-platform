# Fuel Cost Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Transportation](README.md)

## Identity and discovery

- **Calculator ID:** `fuel-cost`
- **Display name:** Fuel Cost Calculator
- **Primary category / parent navigation:** Others → Transportation
- **Code catalog ID:** `transportation`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/fuel-cost-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/fuel-cost-calculator.html](https://www.calculator.net/fuel-cost-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate total fuel required and trip fuel cost from trip distance, vehicle fuel efficiency (MPG, L/100 km, or km/L), and fuel price (per US gallon or per liter).
- **Primary query intent hypothesis:** `fuel cost calculator`
- **Title tag / H1:** `Fuel Cost Calculator`
- **Internal links:** Home → Other Calculators → Fuel Cost Calculator; related tools in `other`.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `distance` | Trip Distance | Always | decimal string, `0` to `1,000,000`, max 32 chars | miles or km | `"300"` | Inline error, no silent clamp | Local-only |
| `distanceUnit` | Distance Unit | Always | `"miles" \| "km"` | enum | `"miles"` | Select | Local-only |
| `efficiency` | Fuel Efficiency | Always | decimal string, `> 0` to `1,000`, max 32 chars | MPG, L/100 km, or km/L | `"25"` | Inline error if `<= 0` or invalid | Local-only |
| `efficiencyUnit` | Efficiency Unit | Always | `"mpg" \| "l100km" \| "kml"` | enum | `"mpg"` | Select | Local-only |
| `fuelPrice` | Fuel Price ($) | Always | decimal string, `0` to `1,000`, max 32 chars | USD/gal or USD/L | `"3.50"` | Inline error if `< 0` or invalid | Local-only |
| `priceUnit` | Fuel Price Unit | Always | `"gallon" \| "liter"` | enum | `"gallon"` | Select | Local-only |
| `roundTrip` | Round Trip (2× distance) | Optional (`<details>`) | boolean | toggle | `false` | Checkbox | Local-only |
| `passengers` | Split Between (Passengers) | Optional (`<details>`) | integer string, `1` to `20`, max 32 chars | people | `"1"` | Inline error if not integer 1–20 | Local-only |

## Formula, data, and results

- **Authoritative primary source(s):** NIST exact international mile (`1 mi = 1.609344 km`) and NIST exact US liquid gallon (`1 US gal = 3.785411784 L`).
- **Formulas:**
  - $\text{Effective Distance} = \text{Distance} \times (2 \text{ if roundTrip else } 1)$
  - Convert to $\text{distanceMiles}$ and $\text{distanceKm}$ using $1\text{ mi} = 1.609344\text{ km}$.
  - Fuel consumed:
    - If `mpg`: $\text{gallons} = \text{distanceMiles} / \text{efficiency}$, $\text{liters} = \text{gallons} \times 3.785411784$
    - If `l100km`: $\text{liters} = (\text{distanceKm} / 100) \times \text{efficiency}$, $\text{gallons} = \text{liters} / 3.785411784$
    - If `kml`: $\text{liters} = \text{distanceKm} / \text{efficiency}$, $\text{gallons} = \text{liters} / 3.785411784$
  - $\text{Total Cost} = (\text{priceUnit} = \text{"gallon"} ? \text{gallons} : \text{liters}) \times \text{fuelPrice}$
  - $\text{Cost per Passenger} = \text{Total Cost} / \text{passengers}$
- **Intermediate precision:** IEEE-754 double precision; rounded only for display (`2` decimal places for currency and fuel volume).
- **Worked examples:**
  1. **Ordinary (US):** `300 miles`, `25 MPG`, `$3.50/gal` → `12.00 gal` (`45.42 L`), Total Cost `$42.00`, `$0.14/mile`.
  2. **Metric:** `500 km`, `10 L/100 km`, `$1.80/L` → `50.00 L` (`13.21 gal`), Total Cost `$90.00`, `$0.18/km`.
  3. **Round trip + split:** `300 miles`, `25 MPG`, `$3.50/gal`, round trip, `4` passengers → `600 miles`, `24.00 gal`, Total Cost `$84.00`, `$21.00/person`.
  4. **Error (`efficiency = 0`):** Efficiency `0` → Validation error: `Fuel efficiency must be greater than 0.`

## UX and accessibility

- **Layout:** `.calculator-workbench` split layout with collapsed `<details>` for round-trip & passenger split, and sticky `.answer-panel` on the right.
- **Accessibility:** `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; no inputs transmitted.
