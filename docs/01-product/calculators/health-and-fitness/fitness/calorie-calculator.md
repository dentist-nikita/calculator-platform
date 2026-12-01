# Calorie Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `calorie`
- **Display name:** Calorie Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (`D-01`)
- **Canonical URL:** `/calorie-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/calorie-calculator.html](https://www.calculator.net/calorie-calculator.html)
- **Owner / reviewer:** Engineering implementation complete; pending domain/SEO publication review

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate daily maintenance calories (TDEE) and mild/moderate weight-loss or weight-gain calorie targets using US or metric units, activity level, and BMR equation.
- **Primary query intent hypothesis:** `calorie calculator`
- **Related query phrasing / aliases:** daily calorie needs calculator, tdee calculator, maintenance calorie calculator
- **Title tag / H1 / summary draft:** `Calorie Calculator`
- **Page content that makes this tool distinct:** Explicit Mifflin-St Jeor, Revised Harris-Benedict, and Katch-McArdle equations, activity factor breakdown, maintenance/loss/gain targets, clinical safety note for low-calorie thresholds, non-tracking Meal Planner cross-link note (`PRD-05` / `cross-product-and-adjacent-products.md`), and local-only calculation.
- **Internal links:** Home → Health and Fitness → Calorie Calculator; related link to `/fitness-and-health-calculator.html`; non-tracking informational cross-link note for Meal Planner below explanation.
- **Structured data:** `WebApplication` (`HealthApplication`, `operatingSystem: "Any"`, free `Offer`).

## Inputs

| Field ID | Label | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Always | `"us" \| "metric"` | US / Metric | `"us"` | Mode selector | Local-only |
| `age` | Age | Always | Number `15`–`100` | years | `"30"` | Inline error, no silent clamp | Local-only |
| `sex` | Biological sex | Required for Mifflin-St Jeor & Harris-Benedict | `"male" \| "female"` | — | `"male"` | Mode selector | Local-only |
| `heightFeet` | Height (feet) | When `unitSystem === "us"` | Number `3`–`8` | ft | `"5"` | Inline error, no silent clamp | Local-only |
| `heightInches` | Height (inches) | When `unitSystem === "us"` | Number `0`–`11.99` | in | `"10"` | Inline error, total height must be 90–250 cm | Local-only |
| `weightLbs` | Weight (lbs) | When `unitSystem === "us"` | Number `55`–`770` | lbs | `"170"` | Inline error, no silent clamp | Local-only |
| `heightCm` | Height (cm) | When `unitSystem === "metric"` | Number `90`–`250` | cm | `"178"` | Inline error, no silent clamp | Local-only |
| `weightKg` | Weight (kg) | When `unitSystem === "metric"` | Number `25`–`350` | kg | `"77"` | Inline error, no silent clamp | Local-only |
| `activityLevel` | Activity level | Always | `"bmr" \| "sedentary" \| "light" \| "moderate" \| "active" \| "extra"` | — | `"moderate"` | Select input | Local-only |
| `formula` | BMR equation | Always | `"mifflin" \| "harris" \| "katch"` | — | `"mifflin"` | Mode selector | Local-only |
| `bodyFatPct` | Body fat % | Required when `formula === "katch"` | Number `3`–`70` | % | `"20"` | Inline error, no silent clamp | Local-only |
| `energyUnit` | Result unit | Always | `"kcal" \| "kj"` | kcal/day or kJ/day | `"kcal"` | Mode selector | Local-only |

## Formula, data, and results

- **BMR core:** Shared with [BMR Calculator](bmr-calculator.md) (Mifflin-St Jeor 1990 default, Revised Harris-Benedict 1984, Katch-McArdle 1996).
- **Maintenance calories (TDEE):** $\text{TDEE} = \text{BMR} \times \text{Activity Factor}$
  - `bmr`: `1.0` (Basal Metabolic Rate only)
  - `sedentary`: `1.2` (Little or no exercise)
  - `light`: `1.375` (Exercise 1–3 days/week)
  - `moderate`: `1.55` (Exercise 3–5 days/week)
  - `active`: `1.725` (Hard exercise 6–7 days/week)
  - `extra`: `1.9` (Very intense daily training or physical job)
- **Weight-change estimates (kcal/day):**
  - Mild weight loss (~0.5 lb/wk or ~0.25 kg/wk): $\text{TDEE} - 250$
  - Moderate weight loss (~1 lb/wk or ~0.5 kg/wk): $\text{TDEE} - 500$
  - Mild weight gain (~0.5 lb/wk or ~0.25 kg/wk): $\text{TDEE} + 250$
  - Moderate weight gain (~1 lb/wk or ~0.5 kg/wk): $\text{TDEE} + 500$
  - Note: Based on the ~3,500 kcal per pound energy-balance approximation; real-world weight change slows over time due to metabolic adaptation.
- **Safety threshold note:** When a weight-loss estimate falls below `1,200 kcal/day` (female) or `1,500 kcal/day` (male), surface an informational caution noting that intakes below general adult minimums should only be undertaken with medical or registered-dietitian supervision.
- **Cross-product compliance (`PRD-05` / `cross-product-and-adjacent-products.md`):**
  - Include a clearly labeled, non-tracking "Continue with Meal Planner" informational note below the explanation/results—never between inputs and answer, and never passing any health or calorie values in URLs, query strings, or analytics.

### Worked examples

1. **Ordinary (US units, Male, Moderate 1.55×, Mifflin-St Jeor):** Age `30`, `5 ft 10 in`, `170 lbs` → $\text{BMR} = 1737.36\text{ kcal/day}$, Maintenance = `2,693 kcal/day`, Mild loss = `2,443 kcal/day`, Moderate loss = `2,193 kcal/day`, Mild gain = `2,943 kcal/day`, Moderate gain = `3,193 kcal/day`.
2. **Metric (Female, Sedentary 1.2×, Revised Harris-Benedict):** Age `28`, `165 cm`, `60 kg` → $\text{BMR} = 1392.34\text{ kcal/day}$, Maintenance = `1,671 kcal/day`, Mild loss = `1,421 kcal/day`, Moderate loss = `1,171 kcal/day` (triggers low-calorie caution note).
3. **Boundary (Katch-McArdle, BMR-only 1.0×):** Weight `80 kg`, Body Fat `15%` → $\text{BMR} = 1,839\text{ kcal/day}$, Maintenance = `1,839 kcal/day`.
4. **Error case:** Inches `12` in US mode → returns `{ ok: false, field: "heightInches", error: "Enter inches between 0 and 11.9." }`.

## UX and accessibility

- **UX archetype:** `sensitive` — local-only calculation, explicit units/sources/limits, screening/estimate disclaimer, no health inputs in URLs or analytics.
- **Accessibility:** Semantic `<label htmlFor>`, `maxLength={32}`, `inputMode="decimal"`, `aria-invalid`, `aria-describedby` on every input, `aria-live="polite"` on `.answer-panel` only.
