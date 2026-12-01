# Interest Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `interest`
- **Display name:** Interest Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target
- **Canonical URL:** `/interest-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/interest-calculator.html](https://www.calculator.net/interest-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Project ending balance, total interest earned, tax impact, inflation-adjusted purchasing power, and annual accumulation schedule for an investment with optional annual and monthly contributions.
- **Primary query intent hypothesis:** `interest calculator`
- **Related query phrasing / aliases:** `investment interest calculator`, `compound interest schedule calculator`, `after-tax interest calculator`
- **Title tag / H1 / summary draft:** `Interest Calculator`
- **Page content that makes this tool distinct:** Explicit handling of contribution timing (beginning vs. end of period), compounding frequency, marginal tax on interest, inflation-adjusted purchasing power, and full annual accumulation table.
- **Internal links:** Home → Financial Calculators → Interest Calculator; related tools in `Finance`.
- **Indexation/canonical policy:** Canonical `/interest-calculator.html`.
- **Structured data:** `WebApplication` JSON-LD (`FinanceApplication`, USD).

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `initialInvestment` | Initial Investment | Yes | Decimal `0` to `100,000,000` | USD (`$`) | `20000` | Inline error, no silent clamp | Local-only |
| `annualContribution` | Annual Contribution | No (defaults `0`) | Decimal `0` to `10,000,000` | USD/year (`$/yr`) | `5000` | Inline error, no silent clamp | Local-only |
| `monthlyContribution` | Monthly Contribution | No (defaults `0`) | Decimal `0` to `10,000,000` | USD/month (`$/mo`) | `0` | Inline error, no silent clamp | Local-only |
| `contributionTiming` | Contribution Timing | Yes | Toggle (`beginning`, `end`) | Period start/end | `beginning` | Validated enum | Local-only |
| `interestRate` | Interest Rate (APR) | Yes | Decimal `0` to `100` | Percent (`%`) | `5` | Inline error, no silent clamp | Local-only |
| `compoundingFrequency` | Compounding Frequency | Yes | Select (9 compounding options) | Periods/year | `annually` | Validated enum | Local-only |
| `years` | Investment Length (Years) | Yes | Integer `0` to `100` | Years (`yr`) | `5` | Inline error; total months ≥ 1 | Local-only |
| `months` | Additional Months | No (defaults `0`) | Integer `0` to `11` | Months (`mo`) | `0` | Inline error; total months ≥ 1 | Local-only |
| `taxRate` | Marginal Tax Rate (Optional) | No (defaults `0`) | Decimal `0` to `99.99` | Percent (`%`) | `0` | Inline error, no silent clamp | Local-only |
| `inflationRate` | Inflation Rate (Optional) | No (defaults `0`) | Decimal `0` to `50` | Percent (`%`) | `3` | Inline error, no silent clamp | Local-only |

## Formula, data, and results

- **Authoritative primary sources:**
  - CFPB / Federal Reserve Regulation DD (12 CFR Part 1030) for nominal-to-effective annual rate conversion.
  - Standard annuity due (`beginning`) vs. ordinary annuity (`end`) monthly cash-flow simulation, marginal interest taxation, and Fisher/real purchasing power discounting.
- **Derivation & algorithm:**
  1. Convert nominal APR $r = \text{interestRate}/100$ and compounding frequency $n$ to Effective Annual Rate:
     - Continuous: $r_{\text{eff}} = e^r - 1$
     - Discrete: $r_{\text{eff}} = (1 + r/n)^n - 1$
  2. Effective Monthly Rate: $r_m = (1 + r_{\text{eff}})^{1/12} - 1$.
  3. Simulate each month $m = 1 \dots M$ ($M = 12 \cdot \text{years} + \text{months}$):
     - **Beginning of period:** Add monthly contribution $C$ every month, and annual contribution $A$ when $(m - 1) \bmod 12 = 0$, then compute `grossInterest = balance * r_m`.
     - **End of period:** Compute `grossInterest = balance * r_m`, then add monthly contribution $C$ every month, and annual contribution $A$ when $m \bmod 12 = 0$.
     - **After-tax interest:** `tax = grossInterest * (taxRate / 100)`, `netInterest = grossInterest - tax`, `balance += netInterest`.
  4. **Purchasing Power (Inflation-Adjusted):**
     $$\text{Real Ending Balance} = \frac{\text{Ending Balance}}{(1 + \pi)^{M/12}}, \quad \pi = \frac{\text{inflationRate}}{100}$$
- **Intermediate precision:** Full double-precision monthly accumulation; display rounded to 2 decimal places (`Intl.NumberFormat("en-US")`).
- **Worked examples:**
  1. **Default scenario:** `$20,000` initial, `$5,000/yr` at beginning, `5%` APR compounded annually, `5` years, `0%` tax, `3%` inflation → Ending Balance = `$54,535.20`, Total Principal + Contributions = `$45,000.00`, Total Interest = `$9,535.20`, Purchasing Power = `$47,042.54`.
  2. **End-of-period timing:** Same as above with `end` timing → Ending Balance = `$53,153.79`, Total Interest = `$8,153.79`.
  3. **With tax rate (25%):** Same as Example 1 with `25%` tax → Lower net interest per period due to annual/monthly tax drag.
  4. **Boundary (`0%` interest, `0%` inflation):** `$10,000` initial, `$100/mo`, `2` years → Ending Balance = `$12,400.00`, Total Interest = `$0.00`, Purchasing Power = `$12,400.00`.
  5. **Invalid input:** `years = 0` and `months = 0` → inline error requiring at least 1 month; `taxRate = 100` → inline error requiring tax rate `< 100%`.

## UX and accessibility

- **UX archetype:** `schedule` with summary stat cards (`.mortgage-summary-grid`), `.answer-panel--success`, and annual accumulation table (`.table-scroll` + `.schedule-table`).
- **Keyboard and screen reader behavior:** `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on every input/select, and `aria-live="polite"` on `.answer-panel` only.
- **Client-side execution:** 100% browser-based, zero network requests.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/interest-calculator.ts`
- **Unit tests:** `src/lib/calculators/interest-calculator.test.ts`
- **UI component:** `src/components/interest-calculator.tsx`
- **Page route:** `src/app/interest-calculator.html/page.tsx`
