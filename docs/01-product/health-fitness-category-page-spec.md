# Fitness & Health Category Specification

**Status:** Category directory implemented with the owner-provided inventory and `noindex,follow`. Every calculator name links to its reserved route; unimplemented routes open exact-title `noindex,follow` placeholders. This is not a clinical review or a claim that the reference formulas/inputs have been verified. Per-subsection and per-calculator specs live under [`calculators/health-and-fitness/`](calculators/health-and-fitness/README.md).

## Category page contract

- **Navigation label:** Health & Fitness
- **Canonical route:** `/fitness-and-health-calculator.html`
- **Title/H1:** Fitness & Health Calculators
- **Canonical candidate:** `/fitness-and-health-calculator.html`
- **Search intent:** find a fitness, body, nutrition, or pregnancy calculator for a specific task.
- **Sections:** Fitness; Pregnancy; Other.
- **Desktop layout:** crawlable groups on the left; the reserved ad slot occupies the right rail directly. Do not include the basic arithmetic calculator or an unreviewed health quick tool. Stack the ad rail above the directory on mobile.
- **SEO:** exact calculator task name as title/H1 and internal link text; one canonical page per distinct task, no thin variants. Health hub copy explains estimates, scope and sources.
- **Safety/privacy:** no diagnosis or treatment recommendations. Describe methods as estimates or reference ranges; show units, population and uncertainty. Health and pregnancy inputs must stay local and never be sent to analytics, logs, ads, AI tools, or APIs by default. Any external integration requires a separate explicit privacy design and approval.

For each tool, the target search phrase is provisionally its exact supplied name. This is an SEO-intent hypothesis, not search-volume research. Proposed route is the stable lowercase hyphenated reference slug, to be approved as our canonical only after route review.

## Owner-provided reference inventory and page mapping

### Fitness

Formula families: anthropometric equations and reference ranges (BMI, body-fat, BMR, lean/healthy/ideal weight); activity/metabolic estimates (calories burned, calorie needs); pace = time ÷ distance; exercise-specific prediction equations (one-rep max); heart-rate estimation. Every empirical equation must name its population, units, version/source and known limits. An Army body-fat page requires the current applicable service formula and effective date, not an assumed universal equation.

| Calculator / target search phrase | Candidate canonical path | Reference page |
|---|---|---|
| BMI Calculator | `/bmi-calculator.html` | [calculator.net](https://www.calculator.net/bmi-calculator.html) |
| Calorie Calculator | `/calorie-calculator.html` | [calculator.net](https://www.calculator.net/calorie-calculator.html) |
| Body Fat Calculator | `/body-fat-calculator.html` | [calculator.net](https://www.calculator.net/body-fat-calculator.html) |
| BMR Calculator | `/bmr-calculator.html` | [calculator.net](https://www.calculator.net/bmr-calculator.html) |
| Ideal Weight Calculator | `/ideal-weight-calculator.html` | [calculator.net](https://www.calculator.net/ideal-weight-calculator.html) |
| Pace Calculator | `/pace-calculator.html` | [calculator.net](https://www.calculator.net/pace-calculator.html) |
| Army Body Fat Calculator | `/army-body-fat-calculator.html` | [calculator.net](https://www.calculator.net/army-body-fat-calculator.html) |
| Lean Body Mass Calculator | `/lean-body-mass-calculator.html` | [calculator.net](https://www.calculator.net/lean-body-mass-calculator.html) |
| Healthy Weight Calculator | `/healthy-weight-calculator.html` | [calculator.net](https://www.calculator.net/healthy-weight-calculator.html) |
| Calories Burned Calculator | `/calories-burned-calculator.html` | [calculator.net](https://www.calculator.net/calories-burned-calculator.html) |
| One Rep Max Calculator | `/one-rep-max-calculator.html` | [calculator.net](https://www.calculator.net/one-rep-max-calculator.html) |
| Target Heart Rate Calculator | `/target-heart-rate-calculator.html` | [calculator.net](https://www.calculator.net/target-heart-rate-calculator.html) |

### Pregnancy

Formula families: gestational date arithmetic from an explicitly selected reference date; cycle-length based estimates for conception/ovulation/periods; pregnancy weight-gain reference ranges. These are estimates and depend on cycle/clinical context. Show which date method is selected, uncertainty and clear limitations; do not imply a due date is a diagnosis or guarantee.

| Calculator / target search phrase | Candidate canonical path | Reference page |
|---|---|---|
| Pregnancy Calculator | `/pregnancy-calculator.html` | [calculator.net](https://www.calculator.net/pregnancy-calculator.html) |
| Pregnancy Weight Gain Calculator | `/pregnancy-weight-gain-calculator.html` | [calculator.net](https://www.calculator.net/pregnancy-weight-gain-calculator.html) |
| Pregnancy Conception Calculator | `/pregnancy-conception-calculator.html` | [calculator.net](https://www.calculator.net/pregnancy-conception-calculator.html) |
| Due Date Calculator | `/due-date-calculator.html` | [calculator.net](https://www.calculator.net/due-date-calculator.html) |
| Ovulation Calculator | `/ovulation-calculator.html` | [calculator.net](https://www.calculator.net/ovulation-calculator.html) |
| Conception Calculator | `/conception-calculator.html` | [calculator.net](https://www.calculator.net/conception-calculator.html) |
| Period Calculator | `/period-calculator.html` | [calculator.net](https://www.calculator.net/period-calculator.html) |

### Other

Formula families: nutrient distribution from calorie/macronutrient targets; TDEE from named metabolic equations/activity assumptions; GFR from a specified, versioned clinical equation and units; body-surface-area equations; BAC as a limited population estimate; body-type classification must identify its framework and limits. `GFR Calculator` and `BAC Calculator` require elevated review; exclude either from launch if safe interpretation cannot be supported.

| Calculator / target search phrase | Candidate canonical path | Reference page |
|---|---|---|
| Macro Calculator | `/macro-calculator.html` | [calculator.net](https://www.calculator.net/macro-calculator.html) |
| Carbohydrate Calculator | `/carbohydrate-calculator.html` | [calculator.net](https://www.calculator.net/carbohydrate-calculator.html) |
| Protein Calculator | `/protein-calculator.html` | [calculator.net](https://www.calculator.net/protein-calculator.html) |
| Fat Intake Calculator | `/fat-intake-calculator.html` | [calculator.net](https://www.calculator.net/fat-intake-calculator.html) |
| TDEE Calculator | `/tdee-calculator.html` | [calculator.net](https://www.calculator.net/tdee-calculator.html) |
| GFR Calculator | `/gfr-calculator.html` | [calculator.net](https://www.calculator.net/gfr-calculator.html) |
| Body Type Calculator | `/body-type-calculator.html` | [calculator.net](https://www.calculator.net/body-type-calculator.html) |
| Body Surface Area Calculator | `/body-surface-area-calculator.html` | [calculator.net](https://www.calculator.net/body-surface-area-calculator.html) |
| BAC Calculator | `/bac-calculator.html` | [calculator.net](https://www.calculator.net/bac-calculator.html) |

## Required page specification before implementation

All 28 entries need an individual record with exact title/description/canonical and distinct query intent; field labels, required/optional states, units, valid ranges and cross-field checks; exact formula, population, source/version and effective date; worked examples, uncertainty and edge cases; privacy/API/MCP eligibility; related links; named formula/safety reviewer and maintenance owner. The category-level formula families above only frame that analysis. The supplied reference URLs establish the inventory, not the fields or correct formulas.
