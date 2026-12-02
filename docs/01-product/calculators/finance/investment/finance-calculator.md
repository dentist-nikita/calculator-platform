# Finance Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `finance`
- **Display name:** Finance Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/finance-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/finance-calculator.html](https://www.calculator.net/finance-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Solve any one of the five Time Value of Money (TVM) variables (`FV`, `PV`, `PMT`, `I/Y`, `N`) given the other four, with configurable `P/Y`, `C/Y`, and payment timing.
- **Primary query intent hypothesis:** `finance calculator`
- **Related query phrasing / aliases:** `tvm calculator`, `time value of money calculator`, `5 key financial calculator`
- **Title tag / H1 / summary draft:** `Finance Calculator`
- **Page content that makes this tool distinct:** Full 5-key TVM solver with P/Y ≠ C/Y support, cash-flow sign guidance, period-by-period schedule, and worked examples.
- **Internal links:** Home → Financial Calculators → Finance Calculator.
- **Structured data:** `WebApplication` (`FinanceApplication`, USD).

## Modes & Inputs

Solve-for modes: `fv` | `pv` | `pmt` | `iy` | `n`.

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `n` | N (# of Periods) | When not solving N | Decimal `0.0001` to `10,000` | Periods | `10` | Inline error, no silent clamp | Local-only |
| `iy` | I/Y (Interest per Year %) | When not solving I/Y | Decimal `-99` to `1,000` | Percent (`%`) | `6` | Inline error, no silent clamp | Local-only |
| `pv` | PV (Present Value) | When not solving PV | Signed decimal `±1,000,000,000` | USD (`$`) | `20000` | Inline error, no silent clamp | Local-only |
| `pmt` | PMT (Periodic Payment) | When not solving PMT | Signed decimal `±1,000,000,000` | USD (`$`) | `-2000` | Inline error, no silent clamp | Local-only |
| `fv` | FV (Future Value) | When not solving FV | Signed decimal `±1,000,000,000` | USD (`$`) | `-10000` | Inline error, no silent clamp | Local-only |
| `py` | P/Y (Payments / Year) | Yes | Integer `1` to `365` | `/yr` | `1` | Inline error, no silent clamp | Local-only |
| `cy` | C/Y (Compounding / Year) | Yes | Integer `1` to `365` | `/yr` | `1` | Inline error, no silent clamp | Local-only |
| `timing` | PMT Timing | Yes | `end` \| `beginning` | Mode | `end` | Validated enum | Local-only |

## Formula, data, and results

- **Authoritative primary sources:** Standard Time Value of Money (TVM) annuity & lump-sum balance equation (HP 12C / TI BA II Plus / CFA Level I Quantitative Methods).
- **Equations:**
  - Periodic rate: $i = (1 + (I/Y / 100) / C/Y)^{C/Y / P/Y} - 1$.
  - Balance equation ($k = 0$ end, $k = 1$ beginning): $PV(1+i)^N + PMT(1+ik)\frac{(1+i)^N - 1}{i} + FV = 0$.
  - Zero-rate boundary ($i = 0$): $PV + PMT \cdot N + FV = 0$.
- **Worked examples:**
  1. **Ordinary FV:** $N=10, I/Y=6, PV=20000, PMT=-2000, P/Y=C/Y=1, \text{end} \implies FV = -\$9,455.36$.
  2. **Monthly mortgage PMT:** $N=360, I/Y=6, PV=300000, FV=0, P/Y=C/Y=12, \text{end} \implies PMT = -\$1,798.65$.
  3. **Boundary (`0%` I/Y):** $N=10, I/Y=0, PV=20000, PMT=-2000 \implies FV = \$0.00$.
  4. **Invalid input:** `py = 0` or solving `I/Y` when all cash flows are positive → inline field error.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/finance-calculator.ts`
- **Unit tests:** `src/lib/calculators/finance-calculator.test.ts`
- **UI component:** `src/components/finance-calculator.tsx`
- **Page route:** `src/app/finance-calculator.html/page.tsx`
