# Area Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `area`
- **Display name:** Area Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/area-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/area-calculator.html](https://www.calculator.net/area-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Area Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `area calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Area Calculator` (reference H1: `Area Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Area Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `shape` | Shape (`rectangle`, `triangle`, `trapezoid`, `circle`, `sector`, `ellipse`, `parallelogram`) | Always | select | `en-US` | `rectangle` | One of 7 shapes | Local-only by default |
| `unit` | Linear unit (`meters`, `centimeters`, `feet`, `inches`, `yards`) | Always | select | NIST SP 811 | `meters` | Exact conversion to meters | Local-only by default |
| `angleUnit` | Sector angle unit (`degrees`, `radians`) | `sector` mode | select | `deg` / `rad` | `degrees` | `(0, 360°]` or `(0, 2π]` | Local-only by default |
| Dimensions | Length, width, base, height, radius, axes, angle | Per shape | text numeric `> 0`, `<= 1e12` | Selected `unit` | `10, 5` | Finite positive numbers | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Euclidean 2D area formulas with exact NIST SP 811 unit conversions (`1 ft = 0.3048 m`, `1 in = 0.0254 m`, `1 yd = 0.9144 m`, `1 acre = 4,046.8564224 m²`).
- **Derivation/specification:**
  - Rectangle: $A = l \cdot w$
  - Triangle: $A = \frac{1}{2} b h$
  - Trapezoid: $A = \frac{b_1 + b_2}{2} h$
  - Circle: $A = \pi r^2$
  - Sector: $A = \frac{1}{2} r^2 \theta_{\text{rad}}$
  - Ellipse: $A = \pi a b$
  - Parallelogram: $A = b h$
- **Authoritative primary source(s):** NIST SP 811; standard Euclidean geometry.
- **Worked examples:**
  1. **Rectangle `10 m × 5 m`:** $A = 50\text{ m}^2 = 538.1955\text{ ft}^2$.
  2. **Sector `r = 6 m, θ = 90°`:** $A = 9\pi \approx 28.2743\text{ m}^2$.
  3. **Invalid (`width = 0`):** Rejected with inline error `"Width must be greater than 0."`.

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
