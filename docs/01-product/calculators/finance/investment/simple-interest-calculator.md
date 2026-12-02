# Simple Interest Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `simple-interest`
- **Display name:** Simple Interest Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/simple-interest-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/simple-interest-calculator.html](https://www.calculator.net/simple-interest-calculator.html)

## Modes & Inputs

Solve-for modes: `balance` | `principal` | `rate` | `term`.

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `principal` | Principal | When not solving Principal | Decimal `0` to `100,000,000` | USD (`$`) | `20000` | Inline error | Local-only |
| `balance` | End Balance | When not solving Balance | Decimal `0` to `1,000,000,000` | USD (`$`) | `30000` | Inline error | Local-only |
| `rate` | Interest Rate | When not solving Rate | Decimal `0` to `1,000` | `%` | `3` | Inline error | Local-only |
| `ratePeriod` | Rate Basis | Yes | `year` \| `month` | — | `year` | Enum | Local-only |
| `term` | Term Length | When not solving Term | Decimal `0` to `1,200` | `years` \| `months` | `10` | Inline error | Local-only |
| `termUnit` | Term Unit | Yes | `years` \| `months` | — | `years` | Enum | Local-only |

## Formula & Worked Examples

- $I = P \cdot r \cdot t$, $A = P + I = P(1 + r t)$.
- Worked examples:
  1. $P = \$20,000, r = 3\%/\text{yr}, t = 10\text{ yr} \implies I = \$6,000.00, A = \$26,000.00$.
  2. Solve rate: $P = \$20,000, A = \$30,000, t = 10\text{ yr} \implies r = 5.000\%/\text{yr}$.
  3. Boundary `0%`: $P = \$10,000, r = 0\%, t = 5\text{ yr} \implies A = \$10,000.00$.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/simple-interest-calculator.ts`
- **Unit tests:** `src/lib/calculators/simple-interest-calculator.test.ts`
- **UI component:** `src/components/simple-interest-calculator.tsx`
- **Page route:** `src/app/simple-interest-calculator.html/page.tsx`
