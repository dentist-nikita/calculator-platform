# Surface Area Calculator Specification

**Status:** draft / planned  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `surface-area`
- **Display name:** Surface Area Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/surface-area-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/surface-area-calculator.html](https://www.calculator.net/surface-area-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Surface Area Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `surface area calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Surface Area Calculator` (reference H1: `Surface Area Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Surface Area Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ballradius` | Radius (r) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ballradiusunit` | Radius (r) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `coneradius` | Base Radius (r) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `coneradiusunit` | Base Radius (r) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `coneheight` | Height (h) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `coneheightunit` | Height (h) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `cubeedge` | Edge Length (a) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cubeedgeunit` | Edge Length (a) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `ctankradius` | Base Radius (r) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ctankradiusunit` | Base Radius (r) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `ctanklength` | Height (h) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ctanklengthunit` | Height (h) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `rtanklength` | Length (l) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rtanklengthunit` | Length (l) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `rtankwidth` | Width (w) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rtankwidthunit` | Width (w) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `rtankheight` | Height (h) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rtankheightunit` | Height (h) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `rcapsuleradius` | Base Radius (r) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rcapsuleradiusunit` | Base Radius (r) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `rcapsuleheight` | Height (h) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rcapsuleheightunit` | Height (h) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `ccapbaseradius` | Base Radius (r) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ccapbaseradiusunit` | Base Radius (r) | Observed (confirm) | select (miles, yards, feet, inches, kilometers, meters (+5 more)) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `ccapballradius` | Ball Radius (R) | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Named Euclidean area, volume, surface area, circle, triangle/right-triangle, Pythagorean theorem, slope, and coordinate distance formulas.
- **Reference headings / topics observed:** Ball Surface Area; Cone Surface Area; Cube Surface Area; Cylindrical Tank Surface Area; Rectangular Tank Surface Area; Capsule Surface Area; Cap Surface Area; Conical Frustum Surface Area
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
