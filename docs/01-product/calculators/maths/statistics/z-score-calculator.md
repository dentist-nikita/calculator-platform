# Z-score Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Statistics](README.md)

## Identity and discovery

- **Calculator ID:** `z-score`
- **Display name:** Z-score Calculator
- **Primary category / parent navigation:** Maths → Statistics
- **Code catalog ID:** `statistics`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/z-score-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/z-score-calculator.html](https://www.calculator.net/z-score-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Z-score Calculator task under Maths → Statistics.
- **Primary query intent hypothesis:** `z-score calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Z-score Calculator` (reference H1: `Z-score Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Statistics → Z-score Calculator; related tools in `Statistics`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `c1raw` | Raw Score, x | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `c1mean` | Population Mean, μ | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `c1sd` | Standard Deviation, σ | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `c2z` | Z-score, Z | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `c2p` | Probability, P(x<Z) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `c2pg` | Probability, P(x>Z) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `c2p0` | Probability, P(0 to Z or Z to 0) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `c2pin` | Probability, P(-Z<x<Z) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `c2pout` | Probability, P(x<-Z or x>Z) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `c3z1` | Left Bound, Z1 | Observed (confirm) | text | Confirm unit/locale | `-1` | Inline error, no silent clamp | Local-only by default |
| `c3z2` | Right Bound, Z2 | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Population vs sample variance/SD, descriptive statistics, normal/z-score distributions, probability, combinatorics, confidence intervals, and sample size.
- **Reference headings / topics observed:** Z-score and Probability Converter; Probability between Two Z-scores; What is z-score?; Z-table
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

- **Modes:** `rawToZ`, `twoZ`
- **Inputs & Bounds:**
  - `rawToZ`: `rawScore` $x \in [-10^9, 10^9]$ (default `"5"`), `mean` $\mu \in [-10^9, 10^9]$ (default `"3"`), `stdDev` $\sigma \in (0, 10^9]$ (default `"2"`)
  - `twoZ`: `z1`, `z2` in $[-100, 100]$ (defaults `"-1"`, `"1.96"`)
- **Formulas:**
  - $z = (x - \mu) / \sigma$
  - Left tail $\Phi(z)$, Right tail $1 - \Phi(z)$, Two-tailed $2(1 - \Phi(|z|))$, Between $Z_1$ and $Z_2$: $\Phi(\max(Z_1, Z_2)) - \Phi(\min(Z_1, Z_2))$
- **Worked Examples:**
  1. Ordinary: $x=5, \mu=3, \sigma=2 \implies z=1$, $P(Z \le 1) \approx 0.841345$, two-tailed $p \approx 0.317311$.
  2. Boundary: $x=10, \mu=10, \sigma=5 \implies z=0$, $P(Z \le 0) = 0.5$, two-tailed $p = 1$.
  3. Error: `stdDev = "0"` $\implies$ inline error requiring $\sigma > 0$.
