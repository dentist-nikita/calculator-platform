# Interest Rate Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `interest-rate`
- **Display name:** Interest Rate Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/interest-rate-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/interest-rate-calculator.html](https://www.calculator.net/interest-rate-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `loanAmount` | Loan Amount | Yes | Decimal `> 0` to `100,000,000` | USD (`$`) | `32000` | Inline error, no silent clamp | Local-only |
| `termYears` | Loan Term (Years) | Yes | Integer `0` to `100` | Years (`yr`) | `3` | Inline error, no silent clamp | Local-only |
| `termMonths` | Additional Months | No (`0`) | Integer `0` to `1,199` | Months (`mo`) | `0` | Total term `1` to `1,200` mo | Local-only |
| `monthlyPayment` | Monthly Payment | Yes | Decimal `> 0` to `100,000,000` | USD/mo (`$/mo`) | `960` | Must cover principal (`M×N ≥ P`) | Local-only |

## Formula, data, and results

- **Authoritative primary sources:** Standard fixed-rate amortized loan present-value equation (CFPB Regulation Z / Truth in Lending Act).
- **Equation:** $P = M \cdot \frac{1 - (1 + r)^{-N}}{r}$, solved numerically for monthly rate $r \ge 0$; $\text{APR} = 12r \times 100\%$, $\text{APY} = ((1+r)^{12} - 1) \times 100\%$.
- **Worked examples:**
  1. **Ordinary:** $P = \$32,000$, $N = 36$ mo, $M = \$960 \implies \text{APR} = 5.069\%$, Total Interest $= \$2,560.00$.
  2. **Boundary (`0%`):** $P = \$12,000$, $N = 12$ mo, $M = \$1,000 \implies \text{APR} = 0.000\%$, Total Interest $= \$0.00$.
  3. **Invalid:** $P = \$32,000$, $N = 36$, $M = \$500 \implies$ inline error (`M × N < P`).

## Implementation and quality contract

- **Engine:** `src/lib/calculators/interest-rate-calculator.ts`
- **Unit tests:** `src/lib/calculators/interest-rate-calculator.test.ts`
- **UI component:** `src/components/interest-rate-calculator.tsx`
- **Page route:** `src/app/interest-rate-calculator.html/page.tsx`
