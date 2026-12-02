# Body Fat Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `body-fat`
- **Display name:** Body Fat Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** B (empirical/scientific model — U.S. Navy circumference equation + Deurenberg BMI estimate, local-only)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/body-fat-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/body-fat-calculator.html](https://www.calculator.net/body-fat-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate body fat percentage, fat mass, lean body mass, and ACE body-fat category using the U.S. Navy circumference method, with a BMI-based comparison estimate.
- **Primary query intent hypothesis:** `body fat calculator`
- **Title tag / H1:** `Body Fat Calculator`
- **Internal links:** Home → Fitness & Health Calculators → Body Fat Calculator; contextual links to BMI Calculator, BMR Calculator, TDEE Calculator, and Macro Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Unit / locale | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Yes | `"us" \| "metric"` | US / Metric | `"us"` | Mode toggle | Local-only |
| `sex` | Biological sex | Yes | `"male" \| "female"` | — | `"male"` | Mode toggle | Local-only |
| `age` | Age (years) | Yes | Number `18–100` | years | `"25"` | Inline error, no silent clamp | Local-only |
| `weightLbs` | Weight (lbs) | When US | Number `50–800` | lbs | `"170"` | Inline error | Local-only |
| `heightFeet`, `heightInches` | Height (ft, in) | When US | `3–8` ft, `0–11.99` in (total `36–100` in) | ft, in | `"5"`, `"10"` | Inline error | Local-only |
| `neckInches` | Neck (inches) | When US | Number `8–35` | in | `"15.5"` | Inline error | Local-only |
| `waistInches` | Waist (inches) | When US | Number `18–80` | in | `"34"` | Inline error | Local-only |
| `hipInches` | Hip (inches) | When US & female | Number `20–85` | in | `"37"` | Inline error | Local-only |
| `weightKg` | Weight (kg) | When Metric | Number `22–360` | kg | `"77"` | Inline error | Local-only |
| `heightCm` | Height (cm) | When Metric | Number `90–255` | cm | `"178"` | Inline error | Local-only |
| `neckCm` | Neck (cm) | When Metric | Number `20–90` | cm | `"39"` | Inline error | Local-only |
| `waistCm` | Waist (cm) | When Metric | Number `45–200` | cm | `"86"` | Inline error | Local-only |
| `hipCm` | Hip (cm) | When Metric & female | Number `50–215` | cm | `"94"` | Inline error | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - Hodgdon JA, Beckett MB (1984), Naval Health Research Center (U.S. Navy circumference equations, Siri 495/density − 450).
  - Deurenberg P et al. (1991), *Br J Nutr* 65(2):105–114 (BMI-based body fat comparison).
  - American Council on Exercise (ACE) Body Fat Percentage Categories.
  - Exact unit conversions: `1 in = 2.54 cm`, `1 lb = 0.45359237 kg`.
- **Formulas (cm):**
  - Male (U.S. Navy): $\text{BF\%} = \frac{495}{1.0324 - 0.19077\log_{10}(\text{waist} - \text{neck}) + 0.15456\log_{10}(\text{height})} - 450$
  - Female (U.S. Navy): $\text{BF\%} = \frac{495}{1.29579 - 0.35004\log_{10}(\text{waist} + \text{hip} - \text{neck}) + 0.22100\log_{10}(\text{height})} - 450$
  - Deurenberg BMI estimate: $\text{BF\%}_{\text{BMI}} = 1.20 \times \text{BMI} + 0.23 \times \text{age} - 10.8 \times \text{sex} - 5.4$ (`sex = 1` male, `0` female).
  - Fat mass $= \text{weight} \times (\text{BF\%} \div 100)$; Lean mass $= \text{weight} - \text{fat mass}$.
- **Intermediate precision:** Full double-precision arithmetic; ACE category classified from 1-decimal-place rounded percentage; valid Navy BF% bounded to `1%–75%`.

### Worked examples

1. **Ordinary (US Male default):** 25 yr male, `170 lbs`, `5 ft 10 in` (`177.8 cm`), Neck `15.5 in` (`39.37 cm`), Waist `34 in` (`86.36 cm`)
   - $\text{waist} - \text{neck} = 46.99\text{ cm}$
   - $\text{Navy BF\%} \approx 16.7\%$ (`Fitness` ACE category)
   - Fat Mass $\approx 28.4\text{ lbs}$, Lean Mass $\approx 141.6\text{ lbs}$.
2. **Ordinary (Metric Female):** 28 yr female, `62 kg`, `165 cm`, Neck `32 cm`, Waist `72 cm`, Hip `96 cm`
   - $\text{waist} + \text{hip} - \text{neck} = 136\text{ cm}$
   - $\text{Navy BF\%} \approx 22.9\%$ (`Fitness` ACE category).
3. **Invalid input (Waist ≤ Neck):** Male with `waistCm = "38"`, `neckCm = "40"` → returns `{ ok: false, field: "waistCm", error: "Waist circumference must be greater than neck circumference." }`.

## Warnings and privacy

- Tape-measure equations are population-level screening estimates, not clinical body composition scans (e.g., DEXA) or a medical diagnosis.
- All calculations execute 100% locally in the browser.
