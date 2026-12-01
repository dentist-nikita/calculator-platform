# Compound Interest Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `compound-interest`
- **Display name:** Compound Interest Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target
- **Canonical URL:** `/compound-interest-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/compound-interest-calculator.html](https://www.calculator.net/compound-interest-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Model compound investment growth over time (with optional monthly contributions) OR convert an interest rate (APR) between compounding frequencies (including effective Annual Percentage Yield, APY).
- **Primary query intent hypothesis:** `compound interest calculator`
- **Related query phrasing / aliases:** `compound interest formula calculator`, `apy to apr calculator`, `compounding frequency converter`
- **Title tag / H1 / summary draft:** `Compound Interest Calculator`
- **Page content that makes this tool distinct:** Explicit dual-mode separation (Growth Scenario vs. Equivalent Rate / APY Converter), exact formulas, units/assumptions, worked examples, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Financial Calculators → Compound Interest Calculator; related tools in `Finance`.
- **Indexation/canonical policy:** Canonical `/compound-interest-calculator.html`.
- **Structured data:** `WebApplication` JSON-LD (`FinanceApplication`, USD).

## Modes & Inputs

### Mode 1: `growth` (Compound Growth Scenario)

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `principal` | Initial Principal | Yes | Decimal `0` to `100,000,000` | USD (`$`) | `10000` | Inline error, no silent clamp | Local-only |
| `interestRate` | Interest Rate (APR) | Yes | Decimal `0` to `100` | Percent (`%`) | `6` | Inline error, no silent clamp | Local-only |
| `compoundingFrequency` | Compounding Frequency | Yes | Select (`annually`, `semiannually`, `quarterly`, `monthly`, `semimonthly`, `biweekly`, `weekly`, `daily`, `continuously`) | Periods/year | `monthly` | Validated enum | Local-only |
| `years` | Investment Length | Yes | Decimal `0` to `100` | Years (`yr`) | `10` | Inline error, no silent clamp | Local-only |
| `monthlyContribution` | Monthly Contribution (Optional) | No (defaults `0`) | Decimal `0` to `10,000,000` | USD/month (`$/mo`) | `200` | Inline error, no silent clamp | Local-only |

### Mode 2: `convert` (Equivalent Rate / APY Converter)

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `rate` | Input Interest Rate | Yes | Decimal `0` to `100` | Percent (`%`) | `6` | Inline error, no silent clamp | Local-only |
| `fromFrequency` | Input Compounding | Yes | Select (9 compounding options) | Periods/year | `monthly` | Validated enum | Local-only |
| `toFrequency` | Target Compounding | Yes | Select (9 compounding options) | Periods/year | `annually` | Validated enum | Local-only |

- **Compounding frequencies & periods per year ($n$):**
  - `annually`: $n = 1$ (APY)
  - `semiannually`: $n = 2$
  - `quarterly`: $n = 4$
  - `monthly`: $n = 12$
  - `semimonthly`: $n = 24$
  - `biweekly`: $n = 26$
  - `weekly`: $n = 52$
  - `daily`: $n = 365$
  - `continuously`: continuous ($e^r - 1$)

## Formula, data, and results

- **Authoritative primary sources:**
  - CFPB / Federal Reserve Regulation DD (Truth in Savings Act, 12 CFR Part 1030, Appendix A): Annual Percentage Yield (APY) definition $APY = (1 + r/n)^n - 1$.
  - Standard time-value-of-money future value of lump sum and ordinary annuity formulas.
- **Growth Scenario Equations:**
  - Let $r = \text{APR} / 100$.
  - Effective Annual Rate: $r_{\text{eff}} = e^r - 1$ (continuous) or $r_{\text{eff}} = (1 + r/n)^n - 1$ (discrete).
  - Effective Monthly Rate: $r_m = (1 + r_{\text{eff}})^{1/12} - 1$.
  - Future Value of Principal over $t$ years: $FV_P = P \cdot (1 + r_{\text{eff}})^t$.
  - Future Value of Monthly Contributions $C$ (end of month) over $M = 12t$ months:
    - If $r = 0$: $FV_C = C \cdot M$.
    - Else: $FV_C = C \cdot \frac{(1 + r_m)^M - 1}{r_m}$.
  - Ending Balance: $FV = FV_P + FV_C$.
  - Total Contributions: $P + C \cdot M$; Total Interest: $FV - (P + C \cdot M)$.
- **Equivalent-Rate (APY) Conversion Equations:**
  - Step 1 (to APY): $r_{\text{eff}} = e^{r_{\text{in}}} - 1$ (continuous) or $(1 + r_{\text{in}}/n_{\text{in}})^{n_{\text{in}}} - 1$.
  - Step 2 (to target nominal rate): $r_{\text{out}} = \ln(1 + r_{\text{eff}})$ (continuous) or $n_{\text{out}} \cdot \left((1 + r_{\text{eff}})^{1/n_{\text{out}}} - 1\right)$.
- **Intermediate precision:** IEEE 754 double-precision floating point without intermediate rounding; formatted to 2 decimal places for USD (`Intl.NumberFormat("en-US")`) and up to 5 decimal places for equivalent rates.
- **Worked examples:**
  1. **Ordinary growth (no contribution):** $P = \$10,000$, $6\%$ APR, monthly compounding, $10$ years, $\$0/\text{mo}$ → $FV = \$18,193.97$, Total Interest = $\$8,193.97$, APY = $6.16778\%$.
  2. **Ordinary growth (with monthly contribution):** $P = \$10,000$, $6\%$ APR, monthly compounding, $10$ years, $\$200/\text{mo}$ → $FV = \$50,969.84$, Total Contributions = $\$34,000.00$, Total Interest = $\$16,969.84$.
  3. **Equivalent rate conversion:** $6\%$ Monthly (APR) → Annually (APY) = $6.16778\%$; $6\%$ Monthly → Continuously = $5.98505\%$.
  4. **Boundary (`0%` APR):** $P = \$5,000$, $0\%$ APR, $5$ years, $\$100/\text{mo}$ → $FV = \$11,000.00$, Total Interest = $\$0.00$.
  5. **Invalid input:** Negative principal (`-100`) or rate > 100% (`150`) → inline field error, no output rendered.

## UX and accessibility

- **UX archetype:** `scenario` with `.mode-picker` switching between **Growth Scenario** and **Equivalent Rate (APY)**.
- **Keyboard and screen reader behavior:** `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on every input/select, and `aria-live="polite"` on `.answer-panel` only.
- **Client-side execution:** 100% browser-based, zero network requests.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/compound-interest-calculator.ts`
- **Unit tests:** `src/lib/calculators/compound-interest-calculator.test.ts`
- **UI component:** `src/components/compound-interest-calculator.tsx`
- **Page route:** `src/app/compound-interest-calculator.html/page.tsx`
