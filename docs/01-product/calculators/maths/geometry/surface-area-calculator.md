# Surface Area Calculator Specification

**Status:** implemented-local  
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

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `shape` | Shape (`sphere`, `cone`, `cube`, `cylinder`, `rectangular-prism`) | Always | select | `en-US` | `sphere` | One of 5 3D shapes | Local-only by default |
| `unit` | Linear unit (`meters`, `centimeters`, `feet`, `inches`, `yards`) | Always | select | NIST SP 811 | `meters` | Exact conversion to meters | Local-only by default |
| Dimensions | Radius, edge, length, width, height | Per shape | text numeric `> 0`, `<= 1e12` | Selected `unit` | `3` | Finite positive numbers | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Euclidean 3D surface area formulas with exact NIST SP 811 unit conversions.
- **Derivation/specification:**
  - Sphere: $SA = 4\pi r^2$
  - Cone: $l = \sqrt{r^2 + h^2}$, $A_{\text{base}} = \pi r^2$, $A_{\text{lat}} = \pi r l$, $SA = \pi r(r + l)$
  - Cube: $SA = 6a^2$
  - Cylinder: $A_{\text{bases}} = 2\pi r^2$, $A_{\text{lat}} = 2\pi r h$, $SA = 2\pi r(r + h)$
  - Rectangular Prism: $SA = 2(lw + lh + wh)$
- **Authoritative primary source(s):** NIST SP 811; standard Euclidean solid geometry.
- **Worked examples:**
  1. **Sphere `r = 3 m`:** $SA = 36\pi \approx 113.0973\text{ m}^2$.
  2. **Cone `r = 3 m, h = 4 m`:** $l = 5\text{ m}$, $A_{\text{base}} = 9\pi$, $A_{\text{lat}} = 15\pi$, $SA = 24\pi \approx 75.3982\text{ m}^2$.
  3. **Invalid (`a = 0`):** Rejected with inline error `"Edge length must be greater than 0."`.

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
