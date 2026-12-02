# Probability Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Statistics](README.md)

## Identity and discovery

- **Calculator ID:** `probability`
- **Display name:** Probability Calculator
- **Primary category / parent navigation:** Maths → Statistics
- **Code catalog ID:** `statistics`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/probability-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/probability-calculator.html](https://www.calculator.net/probability-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Probability Calculator task under Maths → Statistics.
- **Primary query intent hypothesis:** `probability calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Probability Calculator` (reference H1: `Probability Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Statistics → Probability Calculator; related tools in `Statistics`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cal1pa` | Probability of A: P(A) | Observed (confirm) | text | Confirm unit/locale | `0.5` | Inline error, no silent clamp | Local-only by default |
| `cal1pb` | Probability of B: P(B) | Observed (confirm) | text | Confirm unit/locale | `0.4` | Inline error, no silent clamp | Local-only by default |
| `cal3pa` | Probability of A: P(A) | Observed (confirm) | text | Confirm unit/locale | `0.5` | Inline error, no silent clamp | Local-only by default |
| `cal3pb` | Probability of B: P(B) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal3na` | Probability of A NOT occuring: P(A') | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal3nb` | Probability of B NOT occuring: P(B') | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal3and` | Probability of A and B both occuring: P(A∩B) | Observed (confirm) | text | Confirm unit/locale | `0.4` | Inline error, no silent clamp | Local-only by default |
| `cal3or` | Probability that A or B or both occur: P(A∪B) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal3xor` | Probability that A or B occurs but NOT both: P(AΔB) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal3nab` | Probability of neither A nor B occuring: P((A∪B)') | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cal4pa` | Event A | Observed (confirm) | text | Confirm unit/locale | `0.6` | Inline error, no silent clamp | Local-only by default |
| `cal4par` | Event A | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cal4pb` | Event B | Observed (confirm) | text | Confirm unit/locale | `0.3` | Inline error, no silent clamp | Local-only by default |
| `cal4pbr` | Event B | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `val2mean` | Mean: (µ) | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `val2deviation` | Standard Deviation (σ): | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `val2lb` | Left Bound (Lb): | Observed (confirm) | text | Confirm unit/locale | `-1` | Inline error, no silent clamp | Local-only by default |
| `val2rb` | Right Bound (Rb): | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Population vs sample variance/SD, descriptive statistics, normal/z-score distributions, probability, combinatorics, confidence intervals, and sample size.
- **Reference headings / topics observed:** Probability of Two Events; Probability Solver for Two Events; Probability of a Series of Independent Events; Probability of a Normal Distribution; Probability of Two Events; Complement of A and B; Intersection of A and B; Union of A and B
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

- **Modes:** `twoEvents`, `normal`
- **Inputs & Bounds:**
  - `twoEvents`: `pA`, `pB` in $[0, 1]$ (defaults `"0.5"`, `"0.4"`)
  - `normal`: `mean` $\mu \in [-10^9, 10^9]$, `stdDev` $\sigma \in (0, 10^9]$, `lowerBound` $a \le$ `upperBound` $b$ (defaults `"0"`, `"1"`, `"-1"`, `"1"`)
- **Formulas:**
  - Independent events: $P(A \cap B) = P(A)P(B)$, $P(A \cup B) = P(A) + P(B) - P(A)P(B)$, $P((A \cup B)') = 1 - P(A \cup B)$, $P(A \cap B') = P(A)(1 - P(B))$
  - Normal range: $P(a \le X \le b) = \Phi(\frac{b-\mu}{\sigma}) - \Phi(\frac{a-\mu}{\sigma})$
- **Worked Examples:**
  1. Ordinary (Two Events): $P(A)=0.5, P(B)=0.4 \implies P(A \cap B)=0.2, P(A \cup B)=0.7, P(\text{neither})=0.3$.
  2. Boundary (Normal $\pm 1\sigma$): $\mu=0, \sigma=1, a=-1, b=1 \implies P \approx 0.682689$.
  3. Error: `pA = "1.2"` $\implies$ inline error (`P(A)` must be at most 1).
