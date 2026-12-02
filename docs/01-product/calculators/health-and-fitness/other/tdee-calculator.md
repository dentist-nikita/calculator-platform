# TDEE Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `tdee`
- **Display name:** TDEE Calculator
- **Primary category / parent navigation:** Health and Fitness → Other
- **Code catalog ID:** `health-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** D (non-diagnostic wellness estimate — clear population-estimate disclaimer, safe-result copy, local-only privacy)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/tdee-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/tdee-calculator.html](https://www.calculator.net/tdee-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate Total Daily Energy Expenditure (TDEE) from age, biological sex, height, weight, and physical activity level, plus maintenance, cutting, and bulking calorie targets.
- **Primary query intent hypothesis:** `tdee calculator`
- **Title tag / H1:** `TDEE Calculator`
- **Internal links:** Home → Fitness & Health Calculators → TDEE Calculator; contextual links to BMR Calculator, Calorie Calculator, Macro Calculator, and Body Fat Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Unit / locale | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Yes | `"us" \| "metric"` | US / Metric | `"us"` | Mode toggle | Local-only |
| `age` | Age (years) | Yes | Number `15–100` | years | `"30"` | Inline error, no silent clamp | Local-only |
| `sex` | Biological sex | Yes | `"male" \| "female"` | — | `"male"` | Mode toggle | Local-only |
| `heightFeet` | Height (feet) | When US | Number `3–8` | ft | `"5"` | Inline error | Local-only |
| `heightInches` | Height (inches) | When US | Number `0–11.99` | in | `"10"` | Inline error | Local-only |
| `weightLbs` | Weight (lbs) | When US | Number `55–770` | lbs | `"170"` | Inline error | Local-only |
| `heightCm` | Height (cm) | When Metric | Number `90–250` | cm | `"178"` | Inline error | Local-only |
| `weightKg` | Weight (kg) | When Metric | Number `25–350` | kg | `"77"` | Inline error | Local-only |
| `activityLevel` | Activity level | Yes | `"bmr" \| "sedentary" \| "light" \| "moderate" \| "active" \| "extra"` | PAL multiplier | `"moderate"` (`1.55×`) | Select | Local-only |
| `formula` | BMR equation | Yes | `"mifflin" \| "harris" \| "katch"` | — | `"mifflin"` | Select | Local-only |
| `bodyFatPct` | Body fat (%) | When `katch` | Number `3–70` | % | `"20"` | Inline error | Local-only |
| `energyUnit` | Result energy unit | Yes | `"kcal" \| "kj"` | kcal / kJ | `"kcal"` | Mode toggle | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - Mifflin MD et al. (1990), *Am J Clin Nutr* 51(2):241–247 (Mifflin-St Jeor equation).
  - Roza AM, Shizgal HM (1984), *Am J Clin Nutr* 40(1):168–182 (Revised Harris-Benedict equation).
  - McArdle WD, Katch FI, Katch VL, *Exercise Physiology* (Katch-McArdle equation).
  - Standard Physical Activity Level (PAL) multipliers: BMR only (`1.0`), Sedentary (`1.2`), Light (`1.375`), Moderate (`1.55`), Active (`1.725`), Very Active (`1.9`).
  - Exact unit conversions: `1 in = 2.54 cm`, `1 lb = 0.45359237 kg`, `1 kcal = 4.184 kJ`.
- **Formula:**
  - $\text{TDEE} = \text{BMR} \times \text{Activity Multiplier}$
  - Maintenance = $\text{TDEE}$
  - Mild cut (−0.5 lb/wk) = $\text{TDEE} - 250\text{ kcal/day}$
  - Standard cut (−1 lb/wk) = $\text{TDEE} - 500\text{ kcal/day}$
  - Mild bulk (+0.5 lb/wk) = $\text{TDEE} + 250\text{ kcal/day}$
  - Standard bulk (+1 lb/wk) = $\text{TDEE} + 500\text{ kcal/day}$
- **Intermediate precision:** Full double-precision arithmetic; round only at display (`Math.round`).

### Worked examples

1. **Ordinary (US, Mifflin-St Jeor, Moderate):** 30 yr male, 5 ft 10 in (`177.8 cm`), 170 lbs (`77.1107 kg`), Moderate (`1.55×`):
   - $\text{BMR} = 10(77.1107) + 6.25(177.8) - 5(30) + 5 = 1737.357\text{ kcal/day}$
   - $\text{TDEE} = 1737.357 \times 1.55 = 2692.90\text{ kcal/day} \rightarrow \mathbf{2,693\text{ kcal/day}}$
   - Mild cut: `2,443 kcal/day`; Standard cut: `2,193 kcal/day`; Mild bulk: `2,943 kcal/day`; Standard bulk: `3,193 kcal/day`.
2. **Boundary (Metric, Katch-McArdle, Sedentary, kJ):** 28 yr female, 165 cm, 60 kg, 22% body fat, Sedentary (`1.2×`), kJ:
   - $\text{LBM} = 60 \times (1 - 0.22) = 46.8\text{ kg}$
   - $\text{BMR} = 370 + 21.6(46.8) = 1380.88\text{ kcal/day}$
   - $\text{TDEE} = 1380.88 \times 1.2 = 1657.056\text{ kcal/day} = 6933.12\text{ kJ/day} \rightarrow \mathbf{6,933\text{ kJ/day}}$.
3. **Invalid input:** `age = "12"` → returns `{ ok: false, field: "age", error: "Enter an age between 15 and 100 years." }`.

## Warnings and privacy

- Non-diagnostic population estimate only; not a medical diagnosis or clinical calorimetry measurement.
- All calculations execute 100% locally in the browser.
