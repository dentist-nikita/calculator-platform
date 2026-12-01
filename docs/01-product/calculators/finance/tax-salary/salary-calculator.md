# Salary Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `salary`
- **Display name:** Salary Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/salary-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/salary-calculator.html](https://www.calculator.net/salary-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Convert gross pay across hourly, daily, weekly, bi-weekly, semi-monthly, monthly, quarterly, and annual pay periods, showing both unadjusted (52-week) and holiday/vacation-adjusted equivalents.
- **Primary query intent hypothesis:** `salary calculator`
- **Related query phrasing / aliases:** `hourly to salary calculator`, `salary converter`, `biweekly to annual salary calculator`
- **Title tag / H1 / summary draft:** `Salary Calculator`
- **Page content that makes this tool distinct:** Complete 8-period conversion table comparing unadjusted vs. holiday/vacation-adjusted gross pay, editable work-schedule assumptions, explicit formula documentation, and 100% client-side calculation.
- **Internal links:** Home → Finance → Tax and Salary → Salary Calculator; Financial Calculators hub.

## Inputs (`en-US`)

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `amount` | Salary amount | Yes | Decimal `> 0`, `<= 100,000,000` | USD (`$`) | `"50"` | Inline error if non-numeric or `<= 0` | Local-only |
| `period` | Pay frequency | Yes | `"hour" \| "day" \| "week" \| "biweek" \| "semimonth" \| "month" \| "quarter" \| "year"` | Enum | `"hour"` | Select control | Local-only |
| `hoursPerWeek` | Hours per week | Yes | Decimal `> 0`, `<= 168` | Hours | `"40"` | Inline error if `<= 0` or `> 168` | Local-only |
| `daysPerWeek` | Days per week | Yes | Decimal `> 0`, `<= 7` | Days | `"5"` | Inline error if `<= 0` or `> 7` | Local-only |
| `holidaysPerYear` | Holidays per year | Yes | Decimal `>= 0`, `<= 365` | Days | `"10"` | Inline error if `< 0` or total time off `>= 52 * daysPerWeek` | Local-only |
| `vacationDaysPerYear` | Vacation days per year | Yes | Decimal `>= 0`, `<= 365` | Days | `"15"` | Inline error if `< 0` or total time off `>= 52 * daysPerWeek` | Local-only |

## Formula, data, and results

- **Model:** Standard 52-week gross pay frequency conversion with proportional working-day adjustment for holidays and vacation days.
- **Authoritative primary source(s):** Standard US Fair Labor Standards Act (FLSA) 52-week / 2,080-hour full-time payroll convention and standard payroll frequency divisors (52 weekly, 26 bi-weekly, 24 semi-monthly, 12 monthly, 4 quarterly).
- **Unadjusted Annual Gross ($A_{\text{unadj}}$):**
  - From `hour`: $\text{amount} \times \text{hoursPerWeek} \times 52$
  - From `day`: $\text{amount} \times \text{daysPerWeek} \times 52$
  - From `week`: $\text{amount} \times 52$
  - From `biweek`: $\text{amount} \times 26$
  - From `semimonth`: $\text{amount} \times 24$
  - From `month`: $\text{amount} \times 12$
  - From `quarter`: $\text{amount} \times 4$
  - From `year`: $\text{amount}$
- **Unadjusted Equivalents:** Divide $A_{\text{unadj}}$ by `52 * hoursPerWeek` (hourly), `52 * daysPerWeek` (daily), `52` (weekly), `26` (bi-weekly), `24` (semi-monthly), `12` (monthly), `4` (quarterly), `1` (annual).
- **Holiday & Vacation Adjustment:**
  - $\text{totalWorkDaysPerYear} = 52 \times \text{daysPerWeek}$
  - $\text{adjustedWorkDaysPerYear} = \text{totalWorkDaysPerYear} - (\text{holidaysPerYear} + \text{vacationDaysPerYear})$
  - $\text{adjustmentRatio} = \text{adjustedWorkDaysPerYear} \div \text{totalWorkDaysPerYear}$
  - For each period $p$: $\text{Adjusted}_p = \text{Unadjusted}_p \times \text{adjustmentRatio}$.
- **Rounding and display policy:** Intermediate arithmetic uses IEEE-754 double precision; display values are formatted in `en-US` USD (`$1,234.56`).

### Worked examples

1. **Ordinary ($50/hour, 40 hrs/wk, 5 days/wk, 10 holidays, 15 vacation):**
   - Unadjusted Annual: `$50 × 40 × 52 = $104,000.00` (Monthly: `$8,666.67`, Bi-weekly: `$4,000.00`, Semi-monthly: `$4,333.33`, Daily: `$400.00`).
   - Adjusted Work Days: `260 - 25 = 235` days (`adjustmentRatio = 235 / 260`).
   - Adjusted Annual: `$104,000 × (235 / 260) = $94,000.00` (Monthly: `$7,833.33`, Hourly average: `$45.19`).
2. **Annual to Hourly ($120,000/year, 40 hrs/wk, 5 days/wk, 0 holidays, 0 vacation):**
   - Unadjusted & Adjusted are identical: Hourly `$57.69`, Daily `$461.54`, Weekly `$2,307.69`, Bi-weekly `$4,615.38`, Semi-monthly `$5,000.00`, Monthly `$10,000.00`, Quarterly `$30,000.00`, Annual `$120,000.00`.
3. **Part-time boundary ($25/hour, 20 hrs/wk, 4 days/wk, 5 holidays, 5 vacation):**
   - Unadjusted Annual: `$25 × 20 × 52 = $26,000.00`.
   - Adjusted Work Days: `208 - 10 = 198` days; Adjusted Annual: `$26,000 × (198 / 208) = $24,750.00`.
4. **Error case (Time off equals or exceeds total workdays):**
   - `daysPerWeek = 5` (260 workdays), `holidays = 10`, `vacation = 250` → validation error because total time off (`260`) leaves `0` working days.

## UX and accessibility

- Reuses `.calculator-card`, `.input-grid`, `.field`, `.number-input`, `.answer-panel`, `.mortgage-summary-grid`, `.mortgage-stat`, `.table-scroll`, and `.schedule-table`.
- Every input/select has `<label htmlFor>`, `maxLength={32}` on text inputs, `aria-invalid`, and `aria-describedby`.
- `aria-live="polite"` on `.answer-panel` only.
- 100% client-side calculation.
