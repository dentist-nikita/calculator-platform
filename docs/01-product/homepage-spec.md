# Homepage Specification

**Status:** Implemented local prototype. The homepage provides a browser-only advanced/scientific-style calculator, followed by four category sections and 40 curated calculator links from the owner-provided starter lists. The full category directories remain available from the header and their linked category headings.

## Page identity and layout

- **Canonical route:** `/`
- **Title tag:** `Free Online Calculators`
- **H1:** `Advanced Calculator`
- **Header navigation:** Financial; Fitness & Health; Math; Other. Percentage is not a top-level navigation item; it appears in Math → Basic Math.
- **First view:** calculator expression field, degree/radian toggle, answer/error area and keypad. Do not render the Percentage Calculator here.
- **Below the calculator:** Financial Calculators, Fitness & Health Calculators, Math Calculators, and Other Calculators sections. Each category heading and “View all” link opens its category page; its curated calculator links follow the owner-supplied starter list.
- **Tool links:** every name links to its intended stable internal route. Functional calculators open the tool; unimplemented tools open exact-title `noindex,follow` placeholders labeled `Coming soon`.

## Calculator behavior and input contract

The homepage calculator evaluates expressions locally. It is a useful starting calculator, not the complete dedicated Scientific Calculator page.

- **Supported input:** at most 160 characters and 64 lexical tokens; groups/functions nest at most 20 levels.
- **Grammar:** finite decimal/scientific-notation numbers; constants `pi` and `e`; parentheses; unary `+`/`-`; binary `+`, `-`, `*`, `/`, `%`, and right-associative `^` with standard precedence.
- **Allowlisted functions:** `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sqrt`, `abs`, `ln`, `log` (base 10), `exp`, `floor`, `ceil`, `round`, `min` (2–8 args), `max` (2–8 args), and `pow` (2 args).
- **Angle mode:** degrees or radians, explicitly visible. Inverse trigonometric results follow the selected mode.
- **Bounds/errors:** every parsed value and intermediate result must be finite and have absolute magnitude at most `1e100`. Reject unsupported characters/names, malformed syntax, invalid arity, division/modulo by zero, domain errors, and overflow with a clear message; never coerce, clamp or evaluate arbitrary code.
- **Implementation:** deterministic tokenizer and recursive-descent parser with an allowlist; no JavaScript `eval`, `Function`, remote computation, or API call. Fixed input/token/depth ceilings bound work. The expression is not stored in a URL, cookie, log or analytics event.
- **Privacy:** computation stays in the browser. Do not transmit expressions to analytics, advertising, AI providers, APIs or MCP tools.

## Search and publishing rules

- Homepage copy targets broad online-calculator discovery. The page's main focus is the usable advanced calculator plus meaningful category/tool links.
- Category headings link to category hubs; each calculator uses the exact task name and route from the category catalog.
- Placeholder calculator routes stay `noindex,follow`, are not in the sitemap, and state clearly that calculation is not available yet. A placeholder becomes indexable only after its formula/input/SEO review and implementation gates are complete.
- The homepage follows the site's global indexation environment gate. Do not promise search rankings or treat the 40 curated links as keyword-volume evidence.

## Curated homepage tool links

### Financial Calculators (15)

Mortgage Calculator; Loan Calculator; Auto Loan Calculator; Interest Calculator; Payment Calculator; Retirement Calculator; Amortization Calculator; Investment Calculator; Inflation Calculator; Finance Calculator; Income Tax Calculator; Compound Interest Calculator; Salary Calculator; Interest Rate Calculator; Sales Tax Calculator.

### Fitness & Health Calculators (9)

BMI Calculator; Calorie Calculator; Body Fat Calculator; BMR Calculator; Ideal Weight Calculator; Pace Calculator; Pregnancy Calculator; Pregnancy Conception Calculator; Due Date Calculator.

### Math Calculators (6)

Scientific Calculator; Fraction Calculator; Percentage Calculator; Random Number Generator; Triangle Calculator; Standard Deviation Calculator.

### Other Calculators (10)

Age Calculator; Date Calculator; Time Calculator; Hours Calculator; GPA Calculator; Grade Calculator; Concrete Calculator; IP Subnet Calculator; Password Generator; Conversion Calculator.
