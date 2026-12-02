# Greatest Common Factor Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `gcf`
- **Display name:** Greatest Common Factor Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/gcf-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/gcf-calculator.html](https://www.calculator.net/gcf-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Greatest Common Factor Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `greatest common factor calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Greatest Common Factor Calculator` (reference H1: `Greatest Common Factor Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Greatest Common Factor Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| *TBD* | *No standard form inputs detected on reference page; confirm against formula* | Always / conditional | Bounded numeric / enum | Explicit unit & locale | Explicit or empty | Inline field error, no silent clamping | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** What is the Greatest Common Factor (GCF)?; Prime Factorization Method; Euclidean Algorithm
- **Derivation/specification:** Fold iteratively over $|a_1|, |a_2|, \dots, |a_k|$ using the Euclidean algorithm $\gcd(a, b) = \gcd(b, a \bmod b)$ with $\gcd(a, 0) = |a|$ in `BigInt(...)` arithmetic. At least one integer must be non-zero.
- **Authoritative primary source(s):** Euclid's *Elements* (Book VII, Proposition 2); NIST DLMF / standard elementary number theory.
- **Source rights/license/attribution:** Public mathematical definition.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Exact arbitrary-precision `BigInt(...)` integer arithmetic (zero overflow).
- **Rounding and display policy:** Exact integer output formatted with `en-US` grouping separators.
- **Outputs:** `gcf`, `lcm`, `count`, and normalized `values`.
- **Assumptions, known limitations and unsupported cases:** Input string capped at 32 characters; each integer bounded to `±10^12`; all-zero inputs rejected.
- **Warnings/disclaimers:** Standard assumption disclosure.
- **Worked examples:**
  1. Ordinary: `"24, 36, 60"` → `GCF = 12`, `LCM = 360`.
  2. Large pair: `"268442, 178296"` → `GCF = 2`.
  3. Boundary (with zero): `"0, 48"` → `GCF = 48`.
  4. Error (all zeros): `"0, 0"` → inline error requiring at least one non-zero integer.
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
