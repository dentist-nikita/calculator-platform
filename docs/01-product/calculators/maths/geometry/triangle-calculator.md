# Triangle Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `triangle`
- **Display name:** Triangle Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/triangle-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/triangle-calculator.html](https://www.calculator.net/triangle-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Triangle Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `triangle calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Triangle Calculator` (reference H1: `Triangle Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Triangle Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Solve mode (`sss`, `sas`, `asa`, `aas`) | Always | select | `en-US` | `sss` | One of 4 valid triangle solve modes | Local-only by default |
| `angleUnit` | Angle unit (`degrees`, `radians`) | Always | select | `deg` / `rad` | `degrees` | Degrees or radians | Local-only by default |
| `a`, `b`, `c` | Side lengths | Per mode (`sss`: `a,b,c`; `sas`: `a,b`; `asa`: `c`; `aas`: `a`) | text numeric `> 0`, `<= 1e12` | Linear units | `3, 4, 5` | Triangle inequality enforced (`a+b>c`, etc.) | Local-only by default |
| `A`, `B`, `C` | Interior angles | Per mode (`sas`: `C`; `asa`: `A,B`; `aas`: `A,B`) | text numeric `> 0` | `degrees` or `radians` | `60` | Angle sum `< 180°` (`< π` rad) | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Euclidean trigonometry — Law of Cosines, Law of Sines, Heron's Formula.
- **Derivation/specification:**
  - **SSS:** $\cos A = \frac{b^2+c^2-a^2}{2bc}$, $\cos B = \frac{a^2+c^2-b^2}{2ac}$, $C = \pi - A - B$.
  - **SAS ($a, C, b$):** $c = \sqrt{a^2+b^2-2ab\cos C}$, then Law of Cosines for $A$ and $B = \pi - A - C$.
  - **ASA ($A, c, B$):** $C = \pi - A - B$, $a = c\frac{\sin A}{\sin C}$, $b = c\frac{\sin B}{\sin C}$.
  - **AAS ($A, B, a$):** $C = \pi - A - B$, $b = a\frac{\sin B}{\sin A}$, $c = a\frac{\sin C}{\sin A}$.
  - Area $K = \sqrt{s(s-a)(s-b)(s-c)}$, Perimeter $P = a+b+c$, Inradius $r = K/s$, Circumradius $R = \frac{abc}{4K}$, Altitudes $h_a = 2K/a, h_b = 2K/b, h_c = 2K/c$.
- **Authoritative primary source(s):** NIST DLMF / standard Euclidean trigonometry.
- **Worked examples:**
  1. **SSS (3, 4, 5):** $A \approx 36.87^\circ, B \approx 53.13^\circ, C = 90^\circ$, Area $= 6$, Perimeter $= 12$, $r = 1$, $R = 2.5$.
  2. **SAS ($a=5, C=60^\circ, b=5$):** Equilateral triangle with $c=5$, $A=B=60^\circ$, Area $\approx 10.8253$.
  3. **Invalid SSS (1, 2, 10):** Rejected with triangle inequality error.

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
