# Sample Size Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Statistics](README.md)

## Identity and discovery

- **Calculator ID:** `sample-size`
- **Display name:** Sample Size Calculator
- **Primary category / parent navigation:** Maths → Statistics
- **Code catalog ID:** `statistics`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/sample-size-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/sample-size-calculator.html](https://www.calculator.net/sample-size-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Sample Size Calculator task under Maths → Statistics.
- **Primary query intent hypothesis:** `sample size calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Sample Size Calculator` (reference H1: `Sample Size Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Statistics → Sample Size Calculator; related tools in `Statistics`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cl` | Confidence Level: | Observed (confirm) | select (70%, 75%, 80%, 85%, 90%, 95% (+5 more)) | Confirm unit/locale | `95%` | Inline error, no silent clamp | Local-only by default |
| `ci` | Margin of Error: | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `pp` | Population Proportion: | Observed (confirm) | text | Confirm unit/locale | `50` | Inline error, no silent clamp | Local-only by default |
| `ps` | Population Size: | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cl2` | Confidence Level: | Observed (confirm) | select (70%, 75%, 80%, 85%, 90%, 95% (+5 more)) | Confirm unit/locale | `95%` | Inline error, no silent clamp | Local-only by default |
| `ss2` | Sample Size: | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `pc2` | Population Proportion: | Observed (confirm) | text | Confirm unit/locale | `60` | Inline error, no silent clamp | Local-only by default |
| `ps2` | Population Size: | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Population vs sample variance/SD, descriptive statistics, normal/z-score distributions, probability, combinatorics, confidence intervals, and sample size.
- **Reference headings / topics observed:** Find Out The Sample Size; Find Out the Margin of Error; Statistics of a Random Sample; Confidence Level; Confidence Interval; Sample Size Calculation
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `science-statistics`
- **Subsection UX guidance:** Label population vs sample assumptions, confidence level, and study-design parameters.
- **Layout:** Core inputs first, progressive disclosure for optional/advanced fields, accessible result hierarchy.
- **Mobile behavior:** Single-column reflow, appropriate mobile keyboard hints (`inputmode`), no horizontal scroll.
- **Keyboard and screen reader behavior:** Semantic `<label>` associations, `aria-describedby` for help/errors, full keyboard operability.
- **Error and empty states:** Preserve entered values on error; clear inline correction guidance; no destructive reset.
- **Print/share/export needs:** Print-friendly summary/schedule where helpful; no raw sensitive inputs in shareable URLs.
- **Optional data/ads/analytics dependencies:** Calculation runs 100% client-side; never blocked by ads, analytics, or network.

## Implementation and quality contract

- **Calculation package/function:** Shared TypeScript engine module under `src/lib/calculators/`
- **Input/output schema version:** `1.0.0` (draft)
- **Golden fixtures:** Ordinary, boundary, invalid, locale/unit, and precision test vectors required before merge.
- **Expression parser constraints (if applicable):** Allowlisted grammar only; no `eval` or arbitrary code execution.
- **Independent verification:** Hand derivation or authoritative reference cross-check required.
- **Browser/API/MCP parity cases:** Required if exposed via REST API or MCP in a later milestone.
- **Performance limits:** Instant client-side evaluation (< 50 ms); bounded input length and iteration counts.
- **Owner, review date, next review trigger:** Pending assignment.

## AI exposure

- **MCP/API status:** `not-exposed` (pending web engine verification and API/MCP release gate)
- **Required disambiguation questions:** Clarify units, mode, and jurisdiction/assumptions if exposed to AI clients.
- **AI-safe input subset:** Strictly schema-validated bounded inputs only.
- **Structured output fields:** `result`, `unit`, `formulaVersion`, `source`, `assumptions`, `limitations`, `warnings`
- **Client-specific UI need:** `none` (standard structured output; optional MCP Apps UI later if justified)

## Approval checklist

- [ ] User task and distinct canonical intent confirmed
- [ ] Formula/source rights and reviewer recorded
- [ ] Required/optional/conditional fields independently verified
- [ ] Golden cases and edge behavior approved
- [ ] Category-specific UX and accessibility reviewed
- [ ] SEO title/content/link plan approved; no thin/duplicate page
- [ ] Privacy/risk and AI exposure approved
- [ ] Refresh owner and correction process assigned
- [ ] Ready for publication review

## Implemented Contract (en-US)

- **Modes:** `sampleSize`, `marginOfError`
- **Inputs & Bounds:**
  - `confidenceLevel`: $(0, 100)\%$ (default `"95"`)
  - `marginOfError` ($e$, `sampleSize` mode): $(0, 50]\%$ (default `"5"`)
  - `sampleSize` ($n$, `marginOfError` mode): integer $1 \le n \le 10^{12}$ (default `"100"`)
  - `proportion` ($p$): $(0, 100)\%$ (default `"50"`)
  - `populationSize` ($N$, optional): integer $1 \le N \le 10^{12}$ (default `""`)
- **Formulas:**
  - $z = \Phi^{-1}(1 - (1 - C)/2)$
  - $n_0 = \frac{z^2 p(1-p)}{e^2}$, with FPC $n = \lceil \frac{n_0}{1 + (n_0-1)/N} \rceil$
  - $e = z \sqrt{\frac{p(1-p)}{n} \cdot \frac{N-n}{N-1}}$ (or without FPC when $N$ omitted)
- **Worked Examples:**
  1. Ordinary: 95% CL, 5% ME, 50% $p$, unlimited $N \implies n_0 \approx 384.15 \implies n = 385$.
  2. Boundary (FPC): Same with $N = 1000 \implies n = 278$.
  3. Error: $n = 100, N = 50$ $\implies$ inline error ($n$ cannot exceed $N$).
