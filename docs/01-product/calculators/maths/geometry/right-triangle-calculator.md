# Right Triangle Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `right-triangle`
- **Display name:** Right Triangle Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/right-triangle-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/right-triangle-calculator.html](https://www.calculator.net/right-triangle-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Right Triangle Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `right triangle calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Right Triangle Calculator` (reference H1: `Right Triangle Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Right Triangle Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Known pair (`legs`, `leg-a-hyp`, `leg-b-hyp`, `leg-a-alpha`, `leg-a-beta`, `hyp-alpha`) | Always | select | `en-US` | `legs` | One of 6 valid 2-known modes | Local-only by default |
| `angleUnit` | Angle unit (`degrees`, `radians`) | Always | select | `deg` / `rad` | `degrees` | Degrees or radians | Local-only by default |
| `a`, `b`, `c` | Side lengths | Per mode | text numeric `> 0`, `<= 1e12` | Linear units | `3, 4` | `c > leg` when both given | Local-only by default |
| `alpha`, `beta` | Acute angles | Per mode | text numeric `(0, 90°)` or `(0, π/2)` | `deg` / `rad` | `36.87` | Strictly between `0` and `90°` | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Right-triangle trigonometry and Pythagorean theorem.
- **Derivation/specification:**
  - $c = \sqrt{a^2+b^2}$, $\alpha = \arctan(a/b)$, $\beta = 90^\circ - \alpha$
  - Area $K = \frac{1}{2}ab$, Perimeter $P = a+b+c$, Altitude $h = \frac{ab}{c}$, Inradius $r = \frac{a+b-c}{2}$, Circumradius $R = \frac{c}{2}$.
- **Authoritative primary source(s):** Standard Euclidean right-triangle trigonometry.
- **Worked examples:**
  1. **Legs $a=3, b=4$:** $c=5$, $\alpha \approx 36.87^\circ$, $\beta \approx 53.13^\circ$, Area $=6$, Perimeter $=12$, $h=2.4$.
  2. **Hypotenuse $c=10, \alpha=30^\circ$:** $a=5$, $b=5\sqrt{3}\approx 8.6603$, $\beta=60^\circ$.
  3. **Invalid ($a=6, c=5$):** Rejected with inline error `"Hypotenuse c must be greater than leg a."`.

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
