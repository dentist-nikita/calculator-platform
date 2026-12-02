# Pace Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `pace`
- **Display name:** Pace Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — exact distance/time/pace arithmetic and SI/NIST unit conversions)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/pace-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/pace-calculator.html](https://www.calculator.net/pace-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Solve for running/walking pace, finish time, or distance, with quick race presets (5K, 10K, Half Marathon, Marathon, 1 Mile, 10 Miles), speed in mph/kph, and projected race split times.
- **Primary query intent hypothesis:** `pace calculator`
- **Title tag / H1:** `Pace Calculator`
- **Internal links:** Home → Fitness & Health Calculators → Pace Calculator; contextual links to Calorie Calculator, TDEE Calculator, BMI Calculator, and BMR Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Unit / locale | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|---|
| `mode` | Solve for | Yes | `"pace" \| "time" \| "distance"` | — | `"pace"` | Mode toggle | Local-only |
| `time` | Time | When `pace` or `distance` | `mm:ss` or `hh:mm:ss` (`> 00:00`, max `100:00:00`) | duration | `"00:25:00"` | Inline error, no silent clamp | Local-only |
| `distance` | Distance | When `pace` or `time` | Positive decimal `(0, 100000]` | `mi \| km \| m \| yd` | `"5"` (`km`) | Inline error, no silent clamp | Local-only |
| `distanceUnit` | Distance unit | Yes | `"mi" \| "km" \| "m" \| "yd"` | — | `"km"` | Select | Local-only |
| `pace` | Pace | When `time` or `distance` | `mm:ss` or `hh:mm:ss` (`> 00:00`, max `10:00:00`) | `per-mile \| per-km` | `"08:00"` | Inline error, no silent clamp | Local-only |
| `paceUnit` | Pace unit | Yes | `"per-mile" \| "per-km"` | — | `"per-mile"` | Select | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - International Yard and Pound Agreement / NIST SP 811: `1 yd = 0.9144 m` (exact), `1 mi = 1609.344 m` (exact), `1 km = 1000 m` (exact).
  - Standard road-race distances: `5K = 5,000 m`, `10K = 10,000 m`, `Half Marathon = 21,097.5 m`, `Marathon = 42,195 m`.
- **Formulas:**
  - $\text{Pace (sec/unit)} = \text{Time (sec)} \div \text{Distance (units)}$
  - $\text{Time (sec)} = \text{Pace (sec/unit)} \times \text{Distance (units)}$
  - $\text{Distance (units)} = \text{Time (sec)} \div \text{Pace (sec/unit)}$
  - $\text{Speed (mph)} = \frac{\text{Distance (mi)}}{\text{Time (hr)}}$, $\text{Speed (kph)} = \frac{\text{Distance (km)}}{\text{Time (hr)}}$
- **Intermediate precision:** Full double-precision seconds and meters; `mm:ss` / `hh:mm:ss` rounded to nearest second on display.

### Worked examples

1. **Ordinary (Solve for Pace — 5K in 25:00):** `time = "00:25:00"`, `distance = "5"`, `distanceUnit = "km"`
   - Pace per km $= 1500 \div 5 = 300\text{ s/km} = 05:00\text{/km}$
   - Pace per mile $= 1500 \div (5000 / 1609.344) \approx 482.80\text{ s/mi} = 08:03\text{/mi}$
   - Speed $= 12.00\text{ km/h}$ (`7.46 mph`); Marathon split $= 03:30:59$.
2. **Ordinary (Solve for Time — Marathon at 8:00/mi):** `mode = "time"`, `distance = "26.2188"`, `distanceUnit = "mi"`, `pace = "08:00"`, `paceUnit = "per-mile"`
   - Time $= 480 \times (42195 / 1609.344) \approx 12,585\text{ s} = 3:29:45$.
3. **Invalid input (Seconds ≥ 60):** `time = "08:75"` → returns `{ ok: false, field: "time", error: "Seconds must be under 60 in Time (use hh:mm:ss for hours)." }`.

## Warnings and privacy

- Projected race splits assume even pacing across the full distance and do not account for elevation, weather, or fatigue.
- All calculations execute 100% locally in the browser.
