# Rounding Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `rounding`
- **Display name:** Rounding Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/rounding-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/rounding-calculator.html](https://www.calculator.net/rounding-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Rounding Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `rounding calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Rounding Calculator` (reference H1: `Rounding Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Rounding Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `number` | Number to round | Always | Decimal string, max 32 chars | `en-US` | `3.145` | Reject empty or non-numeric strings | Local-only by default |
| `place` | Place value | Always | Enum (`millionths` .. `millions`) | `en-US` | `hundredths` | Invalid place value rejected | Local-only by default |
| `mode` | Rounding mode | Always | Enum (`half-up`, `half-even`, `half-away`, `half-down`, `ceil`, `floor`) | `en-US` | `half-up` | Invalid mode rejected | Local-only by default |

- **Modes / solve-for options:** `half-up` (ties toward `+∞`), `half-even` (Banker's rounding / IEEE 754 `roundTiesToEven`), `half-away` (ties away from zero), `half-down` (ties toward `-∞`), `ceil` (toward `+∞`), and `floor` (toward `-∞`).
- **Defaults and assumptions exposed to user:** Exact decimal-string arithmetic using `BigInt(...)` so binary floating-point representation errors (e.g. `1.005`) never affect tie-breaking.
- **Unit conversion rules:** Dimensionless decimal numbers; negative zero is normalized to `0`.
- **Input combinations that are invalid or ambiguous:** Reject empty inputs, non-numeric characters, and strings exceeding 32 characters.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** Rounding Methods; Rounding to fractions
- **Derivation/specification:** Parse the decimal string into exact base-10 digits, align to $10^p$ (`placeExponent`), and compare twice the remainder $2r$ against $10^k$ to resolve ties deterministically without binary floating-point conversion.
- **Authoritative primary source(s):** IEEE 754-2019 (Rounding-direction attributes §4.3); NIST / standard base-10 arithmetic.
- **Source rights/license/attribution:** Public mathematical & IEEE 754 standard definitions.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Exact base-10 `BigInt(...)` digit arithmetic.
- **Rounding and display policy:** Exact rounded decimal string plus `en-US` formatted display.
- **Outputs:** `rounded`, `formatted`, `placeExponent`, `mode`, `changed`.
- **Assumptions, known limitations and unsupported cases:** Input capped at 32 characters; standard decimal notation (scientific `e` notation not accepted in rounding input).
- **Warnings/disclaimers:** Standard assumption disclosure.
- **Worked examples:**
  1. Ordinary (`half-up`): `number = "1.005"`, `place = "hundredths"`, `mode = "half-up"` → `"1.01"`.
  2. Banker's (`half-even`): `number = "2.5"`, `place = "ones"`, `mode = "half-even"` → `"2"`; `number = "3.5"` → `"4"`.
  3. Negative tie (`half-up` vs `half-away`): `number = "-2.5"`, `place = "ones"` → `"-2"` (`half-up`), `"-3"` (`half-away`).
  4. Error: `number = "abc"` → inline error on `number`.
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
