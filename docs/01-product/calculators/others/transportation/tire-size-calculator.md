# Tire Size Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Transportation](README.md)

## Identity and discovery

- **Calculator ID:** `tire-size`
- **Display name:** Tire Size Calculator
- **Primary category / parent navigation:** Others → Transportation
- **Code catalog ID:** `transportation`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/tire-size-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/tire-size-calculator.html](https://www.calculator.net/tire-size-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Tire Size Calculator task under Others → Transportation.
- **Primary query intent hypothesis:** `tire size calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Tire Size Calculator` (reference H1: `Tire Size Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Transportation → Tire Size Calculator; related tools in `Transportation`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ctw` | `ctw` | Observed (confirm) | text | Confirm unit/locale | `265` | Inline error, no silent clamp | Local-only by default |
| `car` | `car` | Observed (confirm) | text | Confirm unit/locale | `70` | Inline error, no silent clamp | Local-only by default |
| `cws` | `cws` | Observed (confirm) | text | Confirm unit/locale | `17` | Inline error, no silent clamp | Local-only by default |
| `cc` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `y` | Inline error, no silent clamp | Local-only by default |
| `cnws` | Tire Size: / R | Observed (confirm) | text | Confirm unit/locale | `19` | Inline error, no silent clamp | Local-only by default |
| `ctw1` | Change to a new wheel size? Yes No New Wheel Size/Diameter: inches function shNe | Observed (confirm) | text | Confirm unit/locale | `265` | Inline error, no silent clamp | Local-only by default |
| `car1` | Change to a new wheel size? Yes No New Wheel Size/Diameter: inches function shNe | Observed (confirm) | text | Confirm unit/locale | `70` | Inline error, no silent clamp | Local-only by default |
| `cws1` | Change to a new wheel size? Yes No New Wheel Size/Diameter: inches function shNe | Observed (confirm) | text | Confirm unit/locale | `17` | Inline error, no silent clamp | Local-only by default |
| `ctw2` | Tire 1: / R | Observed (confirm) | text | Confirm unit/locale | `265` | Inline error, no silent clamp | Local-only by default |
| `car2` | Tire 1: / R | Observed (confirm) | text | Confirm unit/locale | `40` | Inline error, no silent clamp | Local-only by default |
| `cws2` | Tire 1: / R | Observed (confirm) | text | Confirm unit/locale | `23` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Fuel cost/consumption and efficiency conversions, distance/mileage, tire geometry, and empirical horsepower estimates.
- **Reference headings / topics observed:** Tire Size Comparison Calculator; Tire code; How is tire size calculated?; What to consider when changing tire/wheel size?
- **Derivation/specification:** $\text{Sidewall (in)} = (\text{Width (mm)} \times \text{Aspect\%} / 100) / 25.4$; $\text{Diameter (in)} = \text{Rim} + 2 \times \text{Sidewall}$; $\text{Circumference} = \pi \times \text{Diameter}$; $\text{Revs/mi} = 63360 / \text{Circumference}$; $\text{Actual Speed} = \text{Indicated} \times (D_2 / D_1)$.
- **Authoritative primary source(s):** Tire and Rim Association (TRA) / ISO 4000-1 P-metric sizing geometry.
- **Worked examples:** (1) `265/70R17` ($31.61\text{ in}$) vs `285/70R17` ($32.71\text{ in}$) $\implies +3.49\%$ diameter, $60\text{ mph} \to 62.1\text{ mph}$; (2) Identical `225/45R17` $\implies 0\%$ diff; (3) Error: width $50\text{ mm}$ rejected.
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Country-specific fuel units/currency; distinguish rated vs real-world efficiency and empirical estimates vs dyno measurements.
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
