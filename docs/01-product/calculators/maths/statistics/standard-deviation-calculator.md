# Standard Deviation Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Statistics](README.md)

## Identity and discovery

- **Calculator ID:** `standard-deviation`
- **Display name:** Standard Deviation Calculator
- **Primary category / parent navigation:** Maths → Statistics
- **Code catalog ID:** `statistics`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic statistical definition — NIST/SEMATECH verified, local-only)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/standard-deviation-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/standard-deviation-calculator.html](https://www.calculator.net/standard-deviation-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compute sample or population standard deviation, variance, mean, count, sum, standard error of the mean, and margin of error from a comma- or whitespace-separated dataset.
- **Primary query intent hypothesis:** `standard deviation calculator`
- **Title tag / H1:** `Standard Deviation Calculator`
- **Internal links:** Home → Math → Standard Deviation Calculator.

## Inputs

| Field ID | Label | Required | Type / range | Default | Validation / error | Privacy |
|---|---|---|---|---|---|---|
| `mode` | Calculation type | Yes | `"sample" \| "population"` | `"sample"` | Mode toggle | Local-only |
| `dataset` | Data values | Yes | Comma, space, or newline-separated finite numbers (`1–5,000` values, max `10,000` chars) | `"10, 12, 23, 23, 16, 23, 21, 16"` | Inline error on empty, non-numeric token, or `n < 2` in sample mode | Local-only |
| `confidenceLevel` | Confidence level (for Margin of Error) | Yes | `"90" \| "95" \| "99"` | `"95"` | Optional `<details>` select | Local-only |

## Formula, data, and results

- **Authoritative primary source:** NIST/SEMATECH e-Handbook of Statistical Methods (Section 1.3.5.6 Measures of Scale).
- **Formulas:**
  - Mean: $\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$
  - Sum of squared deviations (computed via Welford's single-pass numerically stable algorithm): $M_2 = \sum_{i=1}^{n} (x_i - \bar{x})^2$
  - Population variance & SD: $\sigma^2 = \frac{M_2}{n}$, $\sigma = \sqrt{\sigma^2}$
  - Sample variance & SD (Bessel's correction, $n \ge 2$): $s^2 = \frac{M_2}{n - 1}$, $s = \sqrt{s^2}$
  - Standard error of the mean: $\text{SE} = \frac{\text{SD}}{\sqrt{n}}$
  - Margin of error (normal $z$-approximation): $\text{ME} = z \times \text{SE}$, where $z_{90\%} = 1.6448536$, $z_{95\%} = 1.9599640$, $z_{99\%} = 2.5758293$.

### Worked examples

1. **Ordinary (Sample mode, default dataset):** `10, 12, 23, 23, 16, 23, 21, 16`
   - $n = 8$, $\sum x = 144$, $\bar{x} = 18$
   - $M_2 = 192$
   - Sample variance $s^2 = 192 / 7 \approx 27.428571$, Sample SD $s \approx 5.237229$
   - Population variance $\sigma^2 = 192 / 8 = 24$, Population SD $\sigma \approx 4.898979$
   - Sample SE $= 5.237229 / \sqrt{8} \approx 1.851640$, 95% Margin of Error $\approx \pm 3.629148$.
2. **Boundary (Population mode, single value):** `42`
   - $n = 1$, $\sum x = 42$, $\bar{x} = 42$, $\sigma^2 = 0$, $\sigma = 0$, Margin of Error $= 0$.
3. **Invalid input (Sample mode, single value or non-numeric):**
   - `42` in Sample mode → `{ ok: false, field: "dataset", error: "Sample standard deviation requires at least 2 numbers (n − 1 denominator). Switch to Population mode or add another value." }`
   - `10, abc, 20` → `{ ok: false, field: "dataset", error: "Invalid number \"abc\". Enter finite numbers separated by commas, spaces, or line breaks." }`

## Warnings and privacy

- Normal $z$-based margin of error assumes approximate normality or large sample sizes; small samples from normal populations have wider $t$-distribution intervals.
- All calculations execute 100% locally in the browser.
