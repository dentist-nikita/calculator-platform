# Concrete Calculator Specification

**Status:** draft / planned  
**Section:** [Others](../README.md)  
**Subsection:** [Housing/Building](README.md)

## Identity and discovery

- **Calculator ID:** `concrete`
- **Display name:** Concrete Calculator
- **Primary category / parent navigation:** Others → Housing/Building
- **Code catalog ID:** `housing-building`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/concrete-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/concrete-calculator.html](https://www.calculator.net/concrete-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Concrete Calculator task under Others → Housing/Building.
- **Primary query intent hypothesis:** `concrete calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Concrete Calculator` (reference H1: `Concrete Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Housing/Building → Concrete Calculator; related tools in `Housing/Building`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `slablength` | Length (l) | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `slablengthunit` | Length (l) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `slabwidth` | Width (w) | Observed (confirm) | text | Confirm unit/locale | `2.5` | Inline error, no silent clamp | Local-only by default |
| `slabwidthunit` | Width (w) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `slabthick` | Thickness or Height (h) | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `slabthickunit` | Thickness or Height (h) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `slabquantity` | Quantity | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `holediameter` | Diameter (d) | Observed (confirm) | text | Confirm unit/locale | `2.5` | Inline error, no silent clamp | Local-only by default |
| `holediameterunit` | Diameter (d) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `holedepth` | Depth or Height (h) | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `holedepthunit` | Depth or Height (h) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `holequantity` | Quantity | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `tubediameter` | Outer Diameter (d1) | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `tubediameterunit` | Outer Diameter (d1) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `tubeindiameter` | Inner Diameter (d2) | Observed (confirm) | text | Confirm unit/locale | `4` | Inline error, no silent clamp | Local-only by default |
| `tubeindiameterunit` | Inner Diameter (d2) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `tubedepth` | Length or Height (h) | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `tubedepthunit` | Length or Height (h) | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `tubequantity` | Quantity | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `curbdepth` | Curb Depth | Observed (confirm) | text | Confirm unit/locale | `4` | Inline error, no silent clamp | Local-only by default |
| `curbdepthunit` | Curb Depth | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `curbgwidth` | Gutter Width | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `curbgwidthunit` | Gutter Width | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `curbheight` | Curb Height | Observed (confirm) | text | Confirm unit/locale | `4` | Inline error, no silent clamp | Local-only by default |
| `curbheightunit` | Curb Height | Observed (confirm) | select (feet, inches, yards, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Geometric quantities (area, volume, rise/run), material-yield and coverage assumptions, package rounding, and HVAC/BTU sizing.
- **Reference headings / topics observed:** Slabs, Square Footings, or Walls; Hole, Column, or Round Footings; Circular Slab or Tube; Curb and Gutter Barrier; Stairs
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Show dimensions and units, allow waste factor and package size; building/code uses require location context and qualified review.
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
