# Scientific Calculator Specification

**Status:** ready for implementation review  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `scientific`
- **Display name:** Scientific Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/scientific-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/scientific-calculator.html](https://www.calculator.net/scientific-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Evaluate arithmetic, trigonometric, inverse trigonometric, logarithmic, exponential, root, power, and factorial expressions in degrees or radians with memory and previous-answer (`Ans`) support.
- **Primary query intent hypothesis:** `scientific calculator`
- **Related query phrasing / aliases:** `online scientific calculator`, `trig calculator deg rad`, `scientific expression calculator`
- **Title tag / H1 / summary draft:** `Scientific Calculator`
- **Page content that makes this tool distinct:** Explicit operator precedence, degree/radian conversion formulas, memory & `Ans` workflow, worked examples, domain/range limits, and 100% client-side bounded parsing without `eval`.
- **Internal links:** Home → Math → Scientific Calculator.
- **Structured data:** `WebApplication` JSON-LD (`applicationCategory: "EducationalApplication"`, `operatingSystem: "Any"`, `price: "0"`, `priceCurrency: "USD"`).

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `expression` | Mathematical expression | Required | Text string, 1–160 characters, max 64 tokens, max 20 nested groups | `en-US` decimal point (`.`) | `sin(30) + sqrt(16)` | Inline error for empty input, unsupported character, syntax error, division by zero, domain error (`NaN`), or magnitude `> 1e100` | Local-only by default |
| `angleMode` | Angle unit (`DEG` / `RAD`) | Required | Enum: `"deg" \| "rad"` | Degrees or Radians | `"deg"` | Toggle button group | Local-only by default |
| `ans` | Previous answer register (`Ans`) | Optional (stateful) | Finite number, `\|x\| <= 1e100` | Same as result | `0` | Updated on successful evaluation; reset on Clear All | Local-only by default |
| `memory` | Memory register (`MC`, `MR`, `M+`, `M-`) | Optional (stateful) | Finite number, `\|x\| <= 1e100` | Same as result | `0` | Rejects overflow beyond `1e100` | Local-only by default |

- **Supported operators (highest to lowest precedence):**
  1. Parentheses `( ... )` and function calls `fn(...)`
  2. Exponentiation `^` (right-associative: `2^3^2 = 2^(3^2) = 512`)
  3. Unary `+` and `-`
  4. Multiplication `*`, division `/`, modulo `%` (left-associative)
  5. Addition `+`, subtraction `-` (left-associative)
- **Supported constants & variables:** `pi` ($\pi \approx 3.141592653589793$), `e` ($e \approx 2.718281828459045$), `ans` (last calculated value).
- **Supported functions:**
  - Trigonometric: `sin(x)`, `cos(x)`, `tan(x)`
  - Inverse trigonometric: `asin(x)`, `acos(x)`, `atan(x)` (domain for `asin`/`acos`: $[-1, 1]$)
  - Roots & powers: `sqrt(x)` ($x \ge 0$), `cbrt(x)`, `pow(x, y)`, `exp(x)` ($e^x$)
  - Logarithms: `ln(x)` ($\log_e x$, $x > 0$), `log(x)` ($\log_{10} x$, $x > 0$)
  - Rounding & combinatorics: `abs(x)`, `floor(x)`, `ceil(x)`, `round(x)`, `fact(n)` (integer $0 \le n \le 170$), `min(a, b, ...)`, `max(a, b, ...)` (2–8 arguments)

## Formula, data, and results

- **Formula/model family and named method:** Recursive-descent arithmetic & scientific expression parser over IEEE 754 double-precision floating-point arithmetic.
- **Angle conversions:**
  - Degrees to radians: $\theta_{\text{rad}} = \theta_{\text{deg}} \times \frac{\pi}{180}$
  - Radians to degrees: $\theta_{\text{deg}} = \theta_{\text{rad}} \times \frac{180}{\pi}$
- **Factorial:** $n! = \prod_{k=1}^{n} k$ for integer $0 \le n \le 170$, with $0! = 1$ (since $171! > 1.79769 \times 10^{308}$ overflows IEEE 754 double precision).
- **Authoritative primary source(s):**
  - IEEE Std 754-2019 (IEEE Standard for Floating-Point Arithmetic)
  - NIST Digital Library of Mathematical Functions (DLMF), Chapter 4 (Elementary Functions)
- **Intermediate precision:** Full IEEE 754 double precision (64-bit float).
- **Rounding and display policy:** Formatted to 12 significant digits (`Number(value.toPrecision(12))`) with `-0` normalized to `0`.
- **Assumptions, known limitations and unsupported cases:**
  - Complex numbers are not supported (e.g., `sqrt(-1)` or `asin(2)` returns a domain error).
  - Transcendental values like `sin(180°)` or `cos(90°)` reflect IEEE 754 representation of $\pi$ (e.g., $\sim 1.22 \times 10^{-16}$ rather than exact `0`).
  - Input is bounded to 160 characters, 64 tokens, 20 nested groups, and result magnitude $\le 10^{100}$.

### Worked examples

1. **Ordinary (Degrees + Root):** `sin(30) + sqrt(16)` in `DEG` mode  
   - $\sin(30^\circ) = \sin(\pi / 6) = 0.5$, $\sqrt{16} = 4$ → Result: `4.5`
2. **Radians + Logarithm:** `ln(e^3) + cos(pi)` in `RAD` mode  
   - $\ln(e^3) = 3$, $\cos(\pi) = -1$ → Result: `2`
3. **Boundary (Factorial & Power Precedence):** `fact(0) + 2^3^2`  
   - $0! = 1$, $2^{(3^2)} = 2^9 = 512$ → Result: `513`
4. **Error case (Division by zero / Domain):** `10 / (5 - 5)` or `sqrt(-4)`  
   - Returns inline error without crashing or clearing the user's expression.

## UX and accessibility

- **UX archetype:** `quick-input` with interactive keypad + keyboard expression bar.
- **Keyboard and screen reader behavior:** Explicit `<label htmlFor>`, `aria-describedby` for hints/errors, `aria-invalid` on invalid expression, `aria-pressed` on `DEG`/`RAD` toggle, `aria-live="polite"` on `.answer-panel` only.
- **Security:** Allowlisted tokenizer + recursive-descent parser; zero `eval`, `Function`, or dynamic code execution.
