# Slope Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `slope`
- **Display name:** Slope Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/slope-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/slope-calculator.html](https://www.calculator.net/slope-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Slope Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `slope calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Slope Calculator` (reference H1: `Slope Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Slope Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `x1` | Point 1 X (`x₁`) | Always | text numeric `[-1e12, 1e12]`, max 32 chars | Coordinate units | `1` | Finite number required | Local-only by default |
| `y1` | Point 1 Y (`y₁`) | Always | text numeric `[-1e12, 1e12]`, max 32 chars | Coordinate units | `2` | Finite number required | Local-only by default |
| `x2` | Point 2 X (`x₂`) | Always | text numeric `[-1e12, 1e12]`, max 32 chars | Coordinate units | `4` | Finite number required; `(x2, y2) !== (x1, y1)` | Local-only by default |
| `y2` | Point 2 Y (`y₂`) | Always | text numeric `[-1e12, 1e12]`, max 32 chars | Coordinate units | `8` | Finite number required | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Cartesian 2-point linear geometry.
- **Derivation/specification:**
  - $\Delta x = x_2 - x_1$, $\Delta y = y_2 - y_1$
  - If $\Delta x = 0$ and $\Delta y \neq 0$: vertical line $x = x_1$, slope is undefined, $\theta = 90^\circ$, distance $d = |\Delta y|$, midpoint $(x_1, (y_1+y_2)/2)$.
  - Otherwise: $m = \Delta y / \Delta x$, $\theta = \arctan(m)$, $b = y_1 - m x_1$, equation $y = mx + b$, distance $d = \sqrt{\Delta x^2 + \Delta y^2}$, midpoint $((x_1+x_2)/2, (y_1+y_2)/2)$.
- **Authoritative primary source(s):** Standard Cartesian analytic geometry.
- **Worked examples:**
  1. **Ordinary `(1, 2)` to `(4, 8)`:** $m = 2$, $\theta \approx 63.4349^\circ$, $d = \sqrt{45} \approx 6.7082$, midpoint $(2.5, 5)$, $y = 2x$.
  2. **Vertical `(3, 1)` to `(3, 5)`:** $m = \text{Undefined}$, $\theta = 90^\circ$, $d = 4$, midpoint $(3, 3)$, $x = 3$.
  3. **Identical points `(2, 2)` to `(2, 2)`:** Rejected with inline error `"Point 2 must differ from Point 1."`.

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
