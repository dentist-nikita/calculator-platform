# BMR Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `bmr`
- **Display name:** BMR Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (`D-01`)
- **Canonical URL:** `/bmr-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/bmr-calculator.html](https://www.calculator.net/bmr-calculator.html)
- **Owner / reviewer:** Engineering implementation complete; pending domain/SEO publication review

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estimate Basal Metabolic Rate (BMR) in kcal/day or kJ/day using US or metric units and compare daily calorie needs across standard physical activity levels.
- **Primary query intent hypothesis:** `bmr calculator`
- **Related query phrasing / aliases:** basal metabolic rate calculator, mifflin st jeor bmr, harris benedict bmr, katch mcardle bmr
- **Title tag / H1 / summary draft:** `BMR Calculator`
- **Page content that makes this tool distinct:** Explicit Mifflin-St Jeor, Revised Harris-Benedict, and Katch-McArdle formulas, exact unit conversion constants, daily activity multiplier table, worked example, assumptions/limits, and local-only privacy guarantee.
- **Internal links:** Home → Health and Fitness → BMR Calculator; related link to `/fitness-and-health-calculator.html`.
- **Structured data:** `WebApplication` (`HealthApplication`, `operatingSystem: "Any"`, free `Offer`).

## Inputs

| Field ID | Label | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `unitSystem` | Unit system | Always | `"us" \| "metric"` | US / Metric | `"us"` | Mode selector | Local-only |
| `age` | Age | Always (except Katch-McArdle still validates bounded adult/teen age) | Integer/decimal `15`–`100` | years | `"30"` | Inline error, no silent clamp | Local-only |
| `sex` | Biological sex | Required for Mifflin-St Jeor & Harris-Benedict | `"male" \| "female"` | — | `"male"` | Mode selector | Local-only |
| `heightFeet` | Height (feet) | When `unitSystem === "us"` | Number `3`–`8` | ft | `"5"` | Inline error, no silent clamp | Local-only |
| `heightInches` | Height (inches) | When `unitSystem === "us"` | Number `0`–`11.99` | in | `"10"` | Inline error, total height must be 90–250 cm | Local-only |
| `weightLbs` | Weight (lbs) | When `unitSystem === "us"` | Number `55`–`770` | lbs | `"170"` | Inline error, no silent clamp | Local-only |
| `heightCm` | Height (cm) | When `unitSystem === "metric"` | Number `90`–`250` | cm | `"178"` | Inline error, no silent clamp | Local-only |
| `weightKg` | Weight (kg) | When `unitSystem === "metric"` | Number `25`–`350` | kg | `"77"` | Inline error, no silent clamp | Local-only |
| `formula` | BMR equation | Always | `"mifflin" \| "harris" \| "katch"` | — | `"mifflin"` | Mode selector | Local-only |
| `bodyFatPct` | Body fat % | Required when `formula === "katch"` | Number `3`–`70` | % | `"20"` | Inline error, no silent clamp | Local-only |
| `energyUnit` | Result unit | Always | `"kcal" \| "kj"` | kcal/day or kJ/day | `"kcal"` | Mode selector | Local-only |

- **Unit conversion rules:**
  - Exact international inch: $1\text{ in} = 2.54\text{ cm}$, so $H_{\text{cm}} = (\text{feet} \times 12 + \text{inches}) \times 2.54$.
  - Exact international avoirdupois pound: $1\text{ lb} = 0.45359237\text{ kg}$, so $W_{\text{kg}} = W_{\text{lb}} \times 0.45359237$.
  - Energy conversion: $1\text{ kcal} = 4.184\text{ kJ}$ (thermochemical calorie).

## Formula, data, and results

- **Authoritative primary sources:**
  1. **Mifflin-St Jeor (1990):** Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO. "A new predictive equation for resting energy expenditure in healthy individuals." *Am J Clin Nutr*. 1990;51(2):241–247.
     - Male: $\text{BMR} = 10W + 6.25H - 5A + 5$
     - Female: $\text{BMR} = 10W + 6.25H - 5A - 161$
  2. **Revised Harris-Benedict (1984):** Roza AM, Shizgal HM. "The Harris Benedict equation reevaluated: resting energy requirements and the body cell mass." *Am J Clin Nutr*. 1984;40(1):168–182.
     - Male: $\text{BMR} = 13.397W + 4.799H - 5.677A + 88.362$
     - Female: $\text{BMR} = 9.247W + 3.098H - 4.330A + 447.593$
  3. **Katch-McArdle (1996):** McArdle WD, Katch FI, Katch VL. *Exercise Physiology: Nutrition, Energy, and Human Performance*.
     - $\text{LBM} = W \times (1 - \text{BF\%}/100)$
     - $\text{BMR} = 370 + 21.6 \times \text{LBM}$
- **Activity multipliers (Daily Calorie Table):**
  - Sedentary (little or no exercise): `1.2 × BMR`
  - Light (exercise 1–3 days/week): `1.375 × BMR`
  - Moderate (exercise 3–5 days/week): `1.55 × BMR`
  - Active (hard exercise 6–7 days/week): `1.725 × BMR`
  - Very Active (intense daily training or physical job): `1.9 × BMR`
- **Intermediate precision & rounding:** Full IEEE-754 double-precision intermediate arithmetic; display values rounded to nearest whole `kcal/day` or `kJ/day`.
- **Assumptions, known limitations & warnings:**
  - Predictive equations are population-level estimates for healthy adults (typically validated for ages 18–80) and are not a medical diagnosis or clinical metabolic measurement (indirect calorimetry).
  - Individual BMR varies with thyroid function, genetics, muscle mass, pregnancy/lactation, illness, and medications.

### Worked examples

1. **Ordinary (US units, Male, Mifflin-St Jeor):** Age `30`, `5 ft 10 in` (`177.8 cm`), `170 lbs` (`77.1107 kg`) → $\text{BMR} = 10(77.1107) + 6.25(177.8) - 5(30) + 5 = 1737.36 \approx \mathbf{1,737\text{ kcal/day}}$ (`7,269 kJ/day`). Sedentary (`1.2×`) = `2,085 kcal/day`.
2. **Metric (Female, Revised Harris-Benedict):** Age `28`, `165 cm`, `60 kg` → $\text{BMR} = 9.247(60) + 3.098(165) - 4.330(28) + 447.593 = 1392.34 \approx \mathbf{1,392\text{ kcal/day}}$ (`5,826 kJ/day`).
3. **Boundary (Katch-McArdle):** Weight `80 kg`, Body Fat `15%` → $\text{LBM} = 68\text{ kg}$, $\text{BMR} = 370 + 21.6(68) = 1838.8 \approx \mathbf{1,839\text{ kcal/day}}$.
4. **Error case:** Age `0` or `"abc"` → returns `{ ok: false, field: "age", error: "Enter an age between 15 and 100 years." }`.

## UX and accessibility

- **UX archetype:** `sensitive` — local-only calculation, explicit units/sources/limits, screening/estimate disclaimer, no inputs sent to any server or URL.
- **Accessibility:** Semantic `<label htmlFor>`, `maxLength={32}`, `inputMode="decimal"`, `aria-invalid`, `aria-describedby` on every input, `aria-live="polite"` on `.answer-panel` only.
