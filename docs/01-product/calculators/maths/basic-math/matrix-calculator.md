# Matrix Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `matrix`
- **Display name:** Matrix Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/matrix-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/matrix-calculator.html](https://www.calculator.net/matrix-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Matrix Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `matrix calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Matrix Calculator` (reference H1: `Matrix Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Matrix Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `size` | Matrix dimension (`2` or `3`) | Always | `2 \| 3` | `en-US` | `2` | Must be `2` or `3` | Local-only by default |
| `operation` | Matrix operation | Always | `add \| subtract \| multiply \| determinant \| transpose \| inverse` | `en-US` | `multiply` | Invalid operation rejected | Local-only by default |
| `matrixA[r][c]` | Matrix A entries | Always | Finite real number `\|x\| <= 1e9`, max 32 chars | `en-US` | `[[1, 2], [3, 4]]` | Cell-level inline error | Local-only by default |
| `matrixB[r][c]` | Matrix B entries | Required for `add`, `subtract`, `multiply` | Finite real number `\|x\| <= 1e9`, max 32 chars | `en-US` | `[[5, 6], [7, 8]]` | Cell-level inline error | Local-only by default |

- **Modes / solve-for options:** Binary (`add`, `subtract`, `multiply`) and unary (`determinant`, `transpose`, `inverse`) on `2×2` and `3×3` square matrices.
- **Defaults and assumptions exposed to user:** Singular matrices (`|det(A)| < 1e-12`) have no inverse and return an inline error.
- **Unit conversion rules:** Dimensionless real-valued matrix entries; `-0` normalized to `0`.
- **Input combinations that are invalid or ambiguous:** Reject empty/non-finite cells, values outside `±1e9`, and inversion of singular matrices.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** Matrix addition; Matrix subtraction; Matrix multiplication; Power of a matrix; Transpose of a matrix; Determinant of a matrix; Inverse of a matrix
- **Derivation/specification:** Standard linear algebra definitions: element-wise $(A \pm B)_{ij} = A_{ij} \pm B_{ij}$, product $(AB)_{ij} = \sum_k A_{ik} B_{kj}$, transpose $(A^T)_{ij} = A_{ji}$, cofactor determinant $\det(A)$, and adjugate inverse $A^{-1} = \operatorname{adj}(A)/\det(A)$ for $\det(A) \neq 0$.
- **Authoritative primary source(s):** NIST DLMF (§1.15); Gilbert Strang, *Introduction to Linear Algebra* (standard definitions).
- **Source rights/license/attribution:** Public mathematical definitions.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** IEEE 754 double-precision (`number`).
- **Rounding and display policy:** Formatted up to 6 fractional digits via `en-US` locale; `-0` normalized to `0`.
- **Outputs:** `matrix` (for matrix operations), `determinant` (scalar `det(A)`), `trace` (`tr(A)`).
- **Assumptions, known limitations and unsupported cases:** Scoped to `2×2` and `3×3` real square matrices; singular matrices cannot be inverted.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:**
  1. Ordinary (`2×2` multiply): `[[1, 2], [3, 4]] × [[5, 6], [7, 8]] = [[19, 22], [43, 50]]`.
  2. Ordinary (`2×2` inverse): `[[4, 7], [2, 6]]⁻¹ = [[0.6, -0.7], [-0.2, 0.4]]` (`det = 10`).
  3. Boundary (`3×3` identity): `det(I₃) = 1`, `I₃⁻¹ = I₃`.
  4. Error (singular matrix): `[[1, 2], [2, 4]]⁻¹` → inline error (`det = 0`).
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Formula-first simple inputs, inline result, explicit denominator/base, and bounded allowlisted parsing (no eval).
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
