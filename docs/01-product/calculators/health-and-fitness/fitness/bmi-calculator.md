# BMI Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `bmi`
- **Display name:** BMI Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** D (consequential/sensitive — non-diagnostic screening estimate, CDC/WHO reference ranges, local-only privacy)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/bmi-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/bmi-calculator.html](https://www.calculator.net/bmi-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate adult Body Mass Index (BMI), BMI Prime, Ponderal Index, and healthy weight range in US (feet/inches, lbs) or Metric (cm, kg) units, with CDC & WHO adult weight-status categories.
- **Primary query intent hypothesis:** `bmi calculator`
- **Title tag / H1:** `BMI Calculator`
- **Internal links:** Home → Fitness & Health Calculators → BMI Calculator; contextual links to Body Fat Calculator, BMR Calculator, Calorie Calculator, and TDEE Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Unit / locale | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Yes | `"us" \| "metric"` | US / Metric | `"us"` | Mode toggle | Local-only |
| `heightFeet` | Height (feet) | When US | Number `2–8` (total `24–108` in) | ft | `"5"` | Inline error, no silent clamp | Local-only |
| `heightInches` | Height (inches) | When US | Number `0–11.99` | in | `"10"` | Inline error, no silent clamp | Local-only |
| `weightLbs` | Weight (lbs) | When US | Number `40–1000` | lbs | `"160"` | Inline error, no silent clamp | Local-only |
| `heightCm` | Height (cm) | When Metric | Number `60–275` | cm | `"178"` | Inline error, no silent clamp | Local-only |
| `weightKg` | Weight (kg) | When Metric | Number `18–450` | kg | `"72"` | Inline error, no silent clamp | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - CDC Adult BMI Categories (Underweight `< 18.5`, Healthy Weight `18.5–24.9`, Overweight `25.0–29.9`, Obesity Class I `30.0–34.9`, Class II `35.0–39.9`, Class III `≥ 40.0`).
  - WHO Adult BMI Classification (including Severe Thinness `< 16.0`, Moderate Thinness `16.0–16.9`, Mild Thinness `17.0–18.4`).
  - Exact unit conversions: `1 in = 2.54 cm`, `1 lb = 0.45359237 kg`.
- **Formulas:**
  - US Units: $\text{BMI} = \frac{\text{weight (lbs)}}{(\text{height (in)})^2} \times 703$
  - Metric Units: $\text{BMI} = \frac{\text{weight (kg)}}{(\text{height (m)})^2}$
  - BMI Prime: $\text{BMI} \div 25$
  - Ponderal Index: $\frac{\text{weight (kg)}}{(\text{height (m)})^3}$
  - Healthy Weight Range (BMI `18.5–24.9`): $\text{min/max kg} = (18.5\text{ or }24.9) \times (\text{height (m)})^2$
- **Intermediate precision:** Full double-precision arithmetic; category classification uses 1-decimal-place rounded BMI (`Math.round(bmi * 10) / 10`) to match displayed value.

### Worked examples

1. **Ordinary (US default):** `5 ft 10 in` (`70 in`), `160 lbs`
   - $\text{BMI} = (160 \div 70^2) \times 703 = 22.9551... \rightarrow 23.0$ (`Healthy Weight` / `Normal Range`)
   - BMI Prime $= 22.9551 \div 25 \approx 0.92$
   - Healthy Weight Range: `128.9 – 173.5 lbs` (`58.5 – 78.7 kg`)
2. **Boundary (Metric, Overweight threshold):** `178 cm` (`1.78 m`), `79.21 kg`
   - $\text{BMI} = 79.21 \div 1.78^2 = 25.0000 \rightarrow 25.0$ (`Overweight` / `Pre-obese (Overweight)`)
3. **Invalid input (Height out of range):** `heightFeet = "1"`, `heightInches = "0"` (`12 in < 24 in`) → returns `{ ok: false, field: "heightFeet", error: "Height (feet) must be between 2 and 8." }`.

## Warnings and privacy

- **CDC Screening Disclaimer:** BMI is a simple screening measure based on height and weight, not a direct measure of body fatness or individual health, and is not a medical diagnosis.
- All calculations execute 100% locally in the browser; no measurements are transmitted or stored.
