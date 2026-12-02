# Volume Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `volume`
- **Display name:** Volume Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/volume-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/volume-calculator.html](https://www.calculator.net/volume-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Volume Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `volume calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Volume Calculator` (reference H1: `Volume Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Volume Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `shape` | Shape (`sphere`, `cone`, `cube`, `cylinder`, `rectangular-tank`, `capsule`) | Always | select | `en-US` | `sphere` | One of 6 3D shapes | Local-only by default |
| `unit` | Linear unit (`meters`, `centimeters`, `feet`, `inches`, `yards`) | Always | select | NIST SP 811 | `meters` | Exact conversion to meters | Local-only by default |
| Dimensions | Radius, edge, length, width, height | Per shape | text numeric `> 0`, `<= 1e9` | Selected `unit` | `3` | Finite positive numbers | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Euclidean 3D volume formulas with exact NIST SP 811 conversions (`1 L = 0.001 m³`, `1 US gal = 3.785411784 L`).
- **Derivation/specification:**
  - Sphere: $V = \frac{4}{3}\pi r^3$
  - Cone: $V = \frac{1}{3}\pi r^2 h$
  - Cube: $V = a^3$
  - Cylinder: $V = \pi r^2 h$
  - Rectangular Tank: $V = l \cdot w \cdot h$
  - Capsule: $V = \pi r^2 h + \frac{4}{3}\pi r^3$
- **Authoritative primary source(s):** NIST SP 811; standard Euclidean solid geometry.
- **Worked examples:**
  1. **Sphere `r = 3 m`:** $V = 36\pi \approx 113.0973\text{ m}^3$ ($113,097.34\text{ L}$).
  2. **Rectangular Tank `4 m × 3 m × 2 m`:** $V = 24\text{ m}^3$ ($24,000\text{ L}$).
  3. **Invalid (`r = -1`):** Rejected with inline error `"Radius must be greater than 0."`.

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
