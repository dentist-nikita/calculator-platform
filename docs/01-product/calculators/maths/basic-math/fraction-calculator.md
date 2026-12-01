# Fraction Calculator Specification

**Status:** ready for implementation review  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `fraction`
- **Display name:** Fraction Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/fraction-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/fraction-calculator.html](https://www.calculator.net/fraction-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Perform exact addition, subtraction, multiplication, and division on proper/improper fractions and mixed numbers, and simplify fractions to lowest terms using exact integer GCD reduction, viewing the simplified fraction, mixed number, and decimal equivalent.
- **Primary query intent hypothesis:** `fraction calculator`
- **Related query phrasing / aliases:** `mixed number calculator`, `simplify fractions calculator`, `fraction to decimal`
- **Title tag / H1 / summary draft:** `Fraction Calculator`
- **Page content that makes this tool distinct:** Exact `BigInt` Euclidean GCD arithmetic (zero floating-point drift), clear step-by-step formulas for all four operations, mixed-number conversion rules, worked examples, and 100% client-side execution.
- **Internal links:** Home → Math → Fraction Calculator.
- **Structured data:** `WebApplication` JSON-LD (`applicationCategory: "EducationalApplication"`, `operatingSystem: "Any"`, `price: "0"`, `priceCurrency: "USD"`).

## Inputs

### Mode 1: Fraction Arithmetic (`fraction`)
| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `numerator1` | First numerator | Required | Integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `2` | Inline error if empty, non-integer, or out of range | Local-only by default |
| `denominator1` | First denominator | Required | Non-zero integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `7` | Inline error if `0`, non-integer, or out of range | Local-only by default |
| `operator` | Operation | Required | Enum: `"+" \| "-" \| "*" \| "/"` | Symbol | `"+"` | Rejects division when second numerator is `0` | Local-only by default |
| `numerator2` | Second numerator | Required | Integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `3` | Inline error if empty, non-integer, or out of range | Local-only by default |
| `denominator2` | Second denominator | Required | Non-zero integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `8` | Inline error if `0`, non-integer, or out of range | Local-only by default |

### Mode 2: Mixed Numbers (`mixed`)
| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `whole1`, `whole2` | Whole part | Optional (blank = `0`) | Integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `-2`, `3` | Inline error if non-integer or out of range | Local-only by default |
| `numerator1`, `numerator2` | Fraction numerator | Required | Integer (`>= 0` when whole ≠ 0), `[-10^12, 10^12]` | `en-US` integer | `3`, `5` | Inline error if negative when whole ≠ 0 | Local-only by default |
| `denominator1`, `denominator2` | Fraction denominator | Required | Positive integer `[1, 10^12]` | `en-US` integer | `4`, `7` | Inline error if `<= 0` or non-integer | Local-only by default |
| `operator` | Operation | Required | Enum: `"+" \| "-" \| "*" \| "/"` | Symbol | `"+"` | Rejects division by zero | Local-only by default |

### Mode 3: Simplify Fraction (`simplify`)
| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `whole1` | Whole part | Optional (blank = `0`) | Integer, `[-10^12, 10^12]`, max 32 chars | `en-US` integer | `2` | Inline error if non-integer or out of range | Local-only by default |
| `numerator1` | Numerator | Required | Integer (`>= 0` when whole ≠ 0), `[-10^12, 10^12]` | `en-US` integer | `21` | Inline error if negative when whole ≠ 0 | Local-only by default |
| `denominator1` | Denominator | Required | Non-zero integer (positive when whole ≠ 0), `[-10^12, 10^12]` | `en-US` integer | `98` | Inline error if `0` or non-integer | Local-only by default |

## Formula, data, and results

- **Mixed to improper conversion:** For whole $w$, numerator $n \ge 0$, denominator $d > 0$:
  $$\text{improper} = \begin{cases} \frac{w \cdot d + n}{d} & \text{if } w \ge 0 \\ -\frac{|w| \cdot d + n}{d} & \text{if } w < 0 \end{cases}$$
- **Fraction arithmetic for $\frac{a}{b}$ and $\frac{c}{d}$ ($b \ne 0, d \ne 0$):**
  - Addition: $\frac{a}{b} + \frac{c}{d} = \frac{ad + cb}{bd}$
  - Subtraction: $\frac{a}{b} - \frac{c}{d} = \frac{ad - cb}{bd}$
  - Multiplication: $\frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}$
  - Division ($c \ne 0$): $\frac{a}{b} \div \frac{c}{d} = \frac{ad}{bc}$
- **Exact Euclidean GCD reduction:**
  - Normalize denominator sign so $D > 0$.
  - Compute $g = \gcd(|N|, D)$ via Euclidean algorithm: $\gcd(x, y) = \gcd(y, x \bmod y)$ with $\gcd(x, 0) = x$.
  - Simplified fraction: $\frac{N / g}{D / g}$.
- **Improper to mixed conversion:** For simplified $\frac{N'}{D'}$ with $D' > 0$:
  - $q = \lfloor |N'| / D' \rfloor$ (with sign of $N'$), $r = |N'| \bmod D'$.
- **Decimal equivalent:** Exact long-division decimal representation up to 10 fractional digits (marking repeating/non-terminating decimals with `≈` when remainder $\ne 0$).
- **Authoritative primary source(s):**
  - Euclid's *Elements*, Book VII, Proposition 2 (Euclidean algorithm for GCD)
  - Standard rational arithmetic over $\mathbb{Q}$

### Worked examples

1. **Ordinary addition:** $\frac{2}{7} + \frac{3}{8} = \frac{2 \times 8 + 3 \times 7}{7 \times 8} = \frac{16 + 21}{56} = \frac{37}{56}$  
   - Simplified: `37/56`, Mixed: `37/56`, Decimal: `≈ 0.6607142857`, GCD: `1`
2. **Mixed number addition:** $-2\frac{3}{4} + 3\frac{5}{7} = -\frac{11}{4} + \frac{26}{7} = \frac{-77 + 104}{28} = \frac{27}{28}$  
   - Simplified: `27/28`, Mixed: `27/28`, Decimal: `≈ 0.9642857143`, GCD: `1`
3. **Simplification (improper with whole part):** $2\frac{21}{98} = \frac{2 \times 98 + 21}{98} = \frac{217}{98}$, $\gcd(217, 98) = 7$  
   - Simplified: `31/14`, Mixed: `2 3/14`, Decimal: `≈ 2.2142857143`, GCD: `7`
4. **Boundary / Error:** $\frac{1}{2} \div \frac{0}{5}$ or denominator `0`  
   - Returns inline error: division by zero is undefined.

## UX and accessibility

- **UX archetype:** `quick-input` with mode selector (`Fraction arithmetic`, `Mixed numbers`, `Simplify fraction`).
- **Keyboard and screen reader behavior:** Explicit `<label htmlFor>`, `maxLength={32}` on every input, `aria-invalid`, `aria-describedby` for hints/errors, `aria-live="polite"` on `.answer-panel` only.
