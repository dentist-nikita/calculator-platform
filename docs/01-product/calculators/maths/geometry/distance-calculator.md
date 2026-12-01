# Distance Calculator Specification

**Status:** draft / planned  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `distance`
- **Display name:** Distance Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/distance-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/distance-calculator.html](https://www.calculator.net/distance-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Distance Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `distance calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Distance Calculator` (reference H1: `Distance Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Distance Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `x11` | Point 1: | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `y11` | ( | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `x12` | Point 2: | Observed (confirm) | text | Confirm unit/locale | `4` | Inline error, no silent clamp | Local-only by default |
| `y12` | ( | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `x21` | Point 1: | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `y21` | ( | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `z21` | ( | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `x22` | Point 2: | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `y22` | ( | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `z22` | ( | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `la1` | Point 1: | Observed (confirm) | text | Confirm unit/locale | `38.8976` | Inline error, no silent clamp | Local-only by default |
| `lo1` | Point 1: | Observed (confirm) | text | Confirm unit/locale | `-77.0366` | Inline error, no silent clamp | Local-only by default |
| `la2` | Point 2: | Observed (confirm) | text | Confirm unit/locale | `39.9496` | Inline error, no silent clamp | Local-only by default |
| `lo2` | Point 2: | Observed (confirm) | text | Confirm unit/locale | `-75.1503` | Inline error, no silent clamp | Local-only by default |
| `lad1` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `38` | Inline error, no silent clamp | Local-only by default |
| `lam1` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `53` | Inline error, no silent clamp | Local-only by default |
| `las1` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `51.36` | Inline error, no silent clamp | Local-only by default |
| `lau1` | Latitude: | Observed (confirm) | select (N, S) | Confirm unit/locale | `N` | Inline error, no silent clamp | Local-only by default |
| `lod1` | Longitude: | Observed (confirm) | text | Confirm unit/locale | `77` | Inline error, no silent clamp | Local-only by default |
| `lom1` | Longitude: | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `los1` | Longitude: | Observed (confirm) | text | Confirm unit/locale | `11.76` | Inline error, no silent clamp | Local-only by default |
| `lou1` | Longitude: | Observed (confirm) | select (E, W) | Confirm unit/locale | `W` | Inline error, no silent clamp | Local-only by default |
| `lad2` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `39` | Inline error, no silent clamp | Local-only by default |
| `lam2` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `56` | Inline error, no silent clamp | Local-only by default |
| `las2` | Latitude: | Observed (confirm) | text | Confirm unit/locale | `58.56` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Named Euclidean area, volume, surface area, circle, triangle/right-triangle, Pythagorean theorem, slope, and coordinate distance formulas.
- **Reference headings / topics observed:** 2D Distance Calculator; 3D Distance Calculator; Distance Based on Latitude and Longitude; Distance on Map; Distance in a coordinate system; Distance between two points on Earth's surface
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
- **Subsection UX guidance:** Diagrams with labeled dimensions, unit consistency, angle mode visible, and shape feasibility checks.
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
