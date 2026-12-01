# Percentage Calculator Specification

**Implementation status:** First local vertical slice implemented. Not production-published; SEO indexation and AI/API exposure are disabled. Formula review/owner approval remains required before public production publication.  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **ID:** `percentage`
- **Canonical route:** `/percent-calculator.html`
- **Parent/category:** Maths → Basic Math
- **Risk tier:** A (deterministic arithmetic)
- **Supported locale:** English interface; locale-neutral arithmetic; number parsing currently expects a period decimal separator.
- **Primary intent:** Percentage calculator — find a percent, percent change, or percent difference.
- **Title tag / H1:** `Percentage Calculator`
- **Description:** Calculate what percent one value is of another, find percent change, or compare two values with a clear formula and example.
- **Index state:** `noindex` by default. Only set `NEXT_PUBLIC_SITE_INDEXABLE=true` with `NEXT_PUBLIC_SITE_URL` after explicit production SEO/release approval.
- **AI/API exposure:** `not-exposed` in this release; browser-only calculation.

## User task and modes

Offer three explicitly labeled modes. Values are retained when a user changes modes; each mode relabels the fields so the denominator and meaning remain clear.

1. **Find a percentage:** inputs `part`, `whole`; compute `(part / whole) × 100`. `whole` must be nonzero. Signed values are accepted as a general math operation.
2. **Percent change:** inputs `oldValue`, `newValue`; compute `((newValue − oldValue) / oldValue) × 100`. `oldValue` must be greater than zero so a positive answer consistently means an increase and a negative answer a decrease. Negative starting values are rejected as ambiguous for this consumer task.
3. **Percent difference:** inputs `value1`, `value2`; compute `(|value1 − value2| / ((|value1| + |value2|) / 2)) × 100`. This is symmetric and nonnegative; undefined only when both inputs are zero.

## Input and validation contract

| Field | Required | Type/accepted form | Bounds | Error/behavior |
|---|---|---|---|---|
| First value | Always | Decimal numeric text, optional leading minus and exponent, maximum 32 characters | Finite, absolute value ≤ 1,000,000,000,000; strictly positive when used as `oldValue` | Required; reject malformed/non-finite/out-of-range values; do not coerce or silently clamp |
| Second value | Always | Same as first value | Same as first value | Required; same rejection rules |
| `whole` mode denominator | In `part-of-whole` mode | First/second field according to selected labels | Nonzero | Show inline error and no result for zero |
| `oldValue` mode denominator | In `percent-change` mode | First/second field according to selected labels | Greater than zero | Show inline error and no result for zero or negative values |
| Both values | In `percent-difference` mode | First/second field | Not both zero | Show inline error and no result for 0/0 |

The browser uses a labeled text control with decimal keyboard hint and a real 32-character input limit, allowing the shared engine to validate raw strings consistently. No user value is sent to a backend, URL, cookie, analytics, log, or advertising provider. Values reset only when the user edits them or closes the page; there is no save/history feature.

## Results and presentation

- Return the unrounded JavaScript numeric result plus a display string formatted with `en-US` grouping and at most four fractional digits.
- Label output as a percentage; preserve negative sign for percent change; percent difference is nonnegative.
- Show a mode-specific sentence, formula, units (dimensionless percent) and validation errors with field association.
- Update locally as values change. No submit request, server calculation, LLM, or remote dependency.
- “More” assumptions disclose bounds, zero-denominator cases, sign behavior and display rounding.

## Worked examples / fixtures

| Mode | Inputs | Expected result |
|---|---|---:|
| Part of whole | part 25, whole 200 | 12.5% |
| Percent change | old 80, new 100 | 25% |
| Percent decrease | old 100, new 80 | −20% |
| Percent difference | 40, 60 | 40% |
| Percent difference symmetry | 60, 40 | 40% |
| Percent difference lower numeric bound | `5e-324`, `0` | 200% |
| Zero whole / old / both difference values | appropriate denominator 0 | validation error, no numeric result |
| Negative old value | old −10, new −5 | validation error, no numeric result |

## SEO and content

- One canonical page for the three related tasks, separated by explicit mode; do not create thin pages for each phrase.
- Crawlable heading, task copy, mode names, method explanations, examples, assumptions, and breadcrumb/category links are server-rendered. The live controls hydrate in the browser.
- Internal links connect `/` → `/math` → `/percent-calculator.html`; the homepage links to Percentage Calculator under its Math section but does not embed its widget. Avoid unrelated product cross-sells in this first slice.
- The route canonical is `/percent-calculator.html`, subject to `NEXT_PUBLIC_SITE_URL`; metadata sets noindex unless both site URL and explicit index switch are present. Preview is non-indexable. The former `/math/percentage` path permanently redirects to the canonical page.
- Draft target queries and title are hypotheses; search demand/rank data has not been researched.

## Review and lifecycle

- Formula verification is by algebraic derivation and test fixtures; formula is standard arithmetic, with percent difference explicitly using the mean of magnitudes. The implementation normalizes operands before calculating the symmetric difference to avoid numeric overflow/underflow. Percent change accepts positive old values only, preserving the documented increase/decrease interpretation.
- Current status: implemented prototype, not yet in the reviewed/published catalog state.
- Before production indexing: owner/formula review, user experience/accessibility review, actual domain/canonical setup, page-level keyword evidence, technical SEO verification, and release approval.
- Before API/MCP exposure: add server-side allowlist schema and abuse controls in a later milestone; current function itself is deterministic and accepts only the three mode identifiers and two bounded decimal fields.
