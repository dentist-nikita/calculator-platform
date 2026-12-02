# Macro Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `macro`
- **Display name:** Macro Calculator
- **Primary category / parent navigation:** Health and Fitness → Other
- **Code catalog ID:** `health-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** D (non-diagnostic wellness estimate — clear population-estimate disclaimer, safe-result copy, local-only privacy)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/macro-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/macro-calculator.html](https://www.calculator.net/macro-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate daily macronutrient targets (grams and calories of protein, carbohydrates, and fat) based on body metrics, activity level, calorie goal, and macro ratio preset or custom percentages.
- **Primary query intent hypothesis:** `macro calculator`
- **Title tag / H1:** `Macro Calculator`
- **Internal links:** Home → Fitness & Health Calculators → Macro Calculator; contextual links to TDEE Calculator, BMR Calculator, Calorie Calculator, and Body Fat Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Unit / locale | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Yes | `"us" \| "metric"` | US / Metric | `"us"` | Mode toggle | Local-only |
| `age` | Age (years) | Yes | Number `15–100` | years | `"30"` | Inline error | Local-only |
| `sex` | Biological sex | Yes | `"male" \| "female"` | — | `"male"` | Mode toggle | Local-only |
| `heightFeet`, `heightInches`, `weightLbs` | US Height/Weight | When US | `3–8` ft, `0–11.99` in, `55–770` lbs | ft, in, lbs | `5`, `10`, `170` | Inline error | Local-only |
| `heightCm`, `weightKg` | Metric Height/Weight | When Metric | `90–250` cm, `25–350` kg | cm, kg | `178`, `77` | Inline error | Local-only |
| `activityLevel` | Activity level | Yes | `ActivityLevelId` | PAL | `"moderate"` (`1.55×`) | Select | Local-only |
| `weightGoal` | Weight goal | Yes | `"maintain" \| "mild-loss" \| "loss" \| "mild-gain" \| "gain"` | kcal/day offset | `"maintain"` | Select | Local-only |
| `macroPreset` | Macro split | Yes | `"balanced" \| "low-carb" \| "high-protein" \| "custom"` | % | `"balanced"` | Mode / select | Local-only |
| `proteinPct`, `carbsPct`, `fatPct` | Custom % | When `custom` | `0–100` each, sum = `100` | % | `30`, `40`, `30` | Inline error if sum ≠ 100% | Local-only |
| `formula`, `bodyFatPct` | BMR equation | Yes | `"mifflin" \| "harris" \| "katch"` | — / % | `"mifflin"`, `"20"` | Optional `<details>` | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - Atwater energy factors (USDA / FAO): Protein = `4 kcal/g`, Carbohydrate = `4 kcal/g`, Fat = `9 kcal/g`.
  - National Academies / IOM Acceptable Macronutrient Distribution Ranges (AMDR) for adults: Protein 10–35%, Carbohydrate 45–65%, Fat 20–35%.
  - TDEE via Mifflin-St Jeor (1990), Revised Harris-Benedict (1984), or Katch-McArdle (1996) × Activity Multiplier.
- **Presets:**
  - Balanced: `25%` Protein / `45%` Carbs / `30%` Fat
  - Low-Carb: `35%` Protein / `20%` Carbs / `45%` Fat
  - High-Protein: `40%` Protein / `35%` Carbs / `25%` Fat
  - Custom: User-defined percentages summing to `100%`
- **Goal calorie adjustment:**
  - `maintain`: `+0 kcal/day`
  - `mild-loss`: `-250 kcal/day`
  - `loss`: `-500 kcal/day`
  - `mild-gain`: `+250 kcal/day`
  - `gain`: `+500 kcal/day`
  - Note: If `TDEE + adjustment < 1200`, display a non-diagnostic caution note; if `< 600`, return an inline error recommending a smaller deficit.
- **Macro gram conversion:**
  - $\text{Protein (g)} = \frac{\text{Target kcal} \times (p / 100)}{4}$
  - $\text{Carbs (g)} = \frac{\text{Target kcal} \times (c / 100)}{4}$
  - $\text{Fat (g)} = \frac{\text{Target kcal} \times (f / 100)}{9}$

### Worked examples

1. **Ordinary (US, Maintain, Balanced 25/45/30):** 30 yr male, 5 ft 10 in, 170 lbs, Moderate (`1.55×`), Mifflin-St Jeor:
   - $\text{TDEE} \approx 2692.90\text{ kcal/day}$ (Target = `2,693 kcal/day`)
   - Protein (25%): `673 kcal` → `168 g/day`
   - Carbs (45%): `1,212 kcal` → `303 g/day`
   - Fat (30%): `808 kcal` → `90 g/day`
2. **Boundary (Metric, Weight Loss −500 kcal, High-Protein 40/35/25):** 28 yr female, 165 cm, 60 kg, Light (`1.375×`):
   - $\text{BMR} = 10(60) + 6.25(165) - 5(28) - 161 = 1330.25\text{ kcal/day}$
   - $\text{TDEE} = 1829.09\text{ kcal/day}$; Target = `1329.09` → `1,329 kcal/day`
   - Protein (40%): `133 g/day`; Carbs (35%): `116 g/day`; Fat (25%): `37 g/day`.
3. **Invalid input (Custom % sum ≠ 100):** `proteinPct = "40"`, `carbsPct = "40"`, `fatPct = "30"` → returns `{ ok: false, field: "fatPct", error: "Macro percentages must add up to 100% (currently 110%)." }`.

## Warnings and privacy

- Non-diagnostic wellness estimate only; not medical or clinical nutrition advice.
- All calculations execute 100% locally in the browser.
