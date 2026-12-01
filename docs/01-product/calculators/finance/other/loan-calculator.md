# Loan Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `loan`
- **Display name:** Loan Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `active`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/loan-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/loan-calculator.html](https://www.calculator.net/loan-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate periodic payments, total interest, maturity lump sum, or bond present value across amortized loans, deferred-payment loans, and predetermined-maturity bonds with configurable compounding and payment frequencies.
- **Primary query intent hypothesis:** `loan calculator`
- **Title tag / H1 / summary draft:** `Loan Calculator`
- **Internal links:** Home → Financial Calculators → Loan Calculator.
- **Structured data:** `WebApplication` (`FinanceApplication`, free `USD` offer).

## Inputs

All inputs are `en-US`, validated client-side with inline field errors and no silent clamping. Max input length: 32 characters.

### Mode 1: Amortized Loan (`amortized`)
| Field ID | Label | Type / Bounds | Default |
|---|---|---|---|
| `loanAmount` | Loan Amount ($) | Decimal, `0 < x <= 100,000,000` | `100000` |
| `termYears` | Loan Term (Years) | Integer, `0 <= x <= 100` | `10` |
| `termMonths` | Loan Term (Months) | Integer, `0 <= x <= 1199` (total term `1..1200` months) | `0` |
| `interestRate` | Interest Rate (% APR) | Decimal, `0 <= x <= 100` | `6` |
| `compounding` | Compounding Frequency | Select: `annually` (1), `semiannually` (2), `quarterly` (4), `monthly` (12), `semimonthly` (24), `biweekly` (26), `weekly` (52), `daily` (365), `continuously` | `monthly` |
| `payback` | Payment Frequency | Select: `daily` (365), `weekly` (52), `biweekly` (26), `semimonthly` (24), `monthly` (12), `quarterly` (4), `semiannually` (2), `annually` (1) | `monthly` |

### Mode 2: Deferred Payment Loan (`deferred`)
| Field ID | Label | Type / Bounds | Default |
|---|---|---|---|
| `loanAmount` | Loan Amount ($) | Decimal, `0 < x <= 100,000,000` | `100000` |
| `termYears` | Loan Term (Years) | Integer, `0 <= x <= 100` | `10` |
| `termMonths` | Loan Term (Months) | Integer, `0 <= x <= 1199` (total term `1..1200` months) | `0` |
| `interestRate` | Interest Rate (%) | Decimal, `0 <= x <= 100` | `6` |
| `compounding` | Compounding Frequency | Same 9 options as Mode 1 | `annually` |

### Mode 3: Bond / Predetermined Due (`bond`)
| Field ID | Label | Type / Bounds | Default |
|---|---|---|---|
| `dueAmount` | Predetermined Amount Due ($) | Decimal, `0 < x <= 100,000,000` | `100000` |
| `termYears` | Loan Term (Years) | Integer, `0 <= x <= 100` | `10` |
| `termMonths` | Loan Term (Months) | Integer, `0 <= x <= 1199` (total term `1..1200` months) | `0` |
| `interestRate` | Interest Rate (%) | Decimal, `0 <= x <= 100` | `6` |
| `compounding` | Compounding Frequency | Same 9 options as Mode 1 | `annually` |

## Formula, data, and results

- **Authoritative primary sources:**
  - Consumer Financial Protection Bureau (CFPB), Regulation Z (12 CFR Part 1026, Appendix J) — fixed-rate periodic amortization and APR/compounding conventions.
  - Standard Time Value of Money (TVM) compounding and discounting equations (CFA Institute / Federal Reserve conventions).

### Equations
Let $r = \text{interestRate} / 100$ and $T = \text{termYears} + \text{termMonths} / 12$.
- **Effective Annual Rate (EAR):**
  - Discrete ($c$ compoundings/year): $\text{EAR} = (1 + r/c)^c - 1$
  - Continuous: $\text{EAR} = e^r - 1$
- **Amortized Loan:**
  - Number of payments: $N = \max(1, \text{round}(T \times p))$ where $p$ is payments/year.
  - Periodic rate: $i = r / p$ when discrete and $c = p$; otherwise $i = (1 + \text{EAR})^{1/p} - 1$.
  - Periodic payment: $P = L / N$ if $i = 0$, else $P = L \cdot \frac{i(1+i)^N}{(1+i)^N - 1}$.
  - Total payments $= P \times N$; Total interest $= P \times N - L$.
- **Deferred Payment Loan:**
  - Amount due at maturity: $A = L \cdot e^{rT}$ (continuous) or $A = L \cdot (1 + r/c)^{cT}$ (discrete).
  - Total interest $= A - L$.
- **Bond (Predetermined Amount Due):**
  - Present value (initial loan amount): $PV = FV / e^{rT}$ (continuous) or $PV = FV / (1 + r/c)^{cT}$ (discrete).
  - Total interest $= FV - PV$.

### Worked Examples
1. **Ordinary (Amortized):** $L = \$100{,}000$, $10\text{ yr } 0\text{ mo}$, $6\%$ APR, Monthly compounding, Monthly payback → $i = 0.005$, $N = 120$, Monthly payment $= \$1{,}110.21$, Total payments $= \$133{,}224.60$, Total interest $= \$33{,}224.60$.
2. **Ordinary (Deferred Lump Sum):** $L = \$100{,}000$, $10\text{ yr}$, $6\%$, Annually (APY) → Amount due at maturity $= \$179{,}084.77$, Total interest $= \$79{,}084.77$.
3. **Ordinary (Bond):** $FV = \$100{,}000$, $10\text{ yr}$, $6\%$, Annually (APY) → Present value $= \$55{,}839.48$, Total interest $= \$44{,}160.52$.
4. **Boundary (0% APR Amortized):** $L = \$24{,}000$, $2\text{ yr}$, $0\%$ APR, Monthly → Monthly payment $= \$1{,}000.00$, Total interest $= \$0.00$.
5. **Invalid:** `loanAmount = "0"` or `termYears = "0", termMonths = "0"` → Rejected with field-specific inline error.

## UX and accessibility

- **UX archetype:** `schedule` with `.mode-picker` for Amortized / Deferred / Bond modes and Annual / Periodic schedule toggle.
- **Accessibility:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby`, `aria-live="polite"` on `.answer-panel` only. 100% client-side.
