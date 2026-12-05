# Calculator Build Playbook

**Validated on:** [Mortgage Calculator](../../src/app/mortgage-calculator.html/page.tsx) (Wave 1, Pick #1)  
**Target locale:** `en-US` (`D-01`)

Use this 7-step playbook whenever building a new calculator from the `191`-tool catalog.

## 1. Load the spec & reference data

- Read the calculator's PRD spec at `docs/01-product/calculators/<section>/<subsection>/<slug>.md`.
- Read its crawled reference JSON at `data/reference/calculator-net/calculators/<section>/<subsection>/<slug>.json` for inspiration on user inputs, modes, defaults, and explanatory topics (never copy prose, HTML, or JS).

## 2. Verify formula & lock the spec

- Verify the exact mathematical/domain formula against an authoritative primary source (e.g., CFPB, NIST, CDC, IRS, IEEE/ASHRAE).
- Document in `<slug>.md`:
  - Exact input fields, types, ranges, units, defaults, and error messages.
  - Exact formula, edge cases (e.g. `0%` rate, zero denominators), and intermediate precision.
  - At least 3 hand-verified worked examples (ordinary, boundary, error).
  - Risk tier (`A`–`D`) disclosures and privacy invariants (local-only calculation).

## 3. Implement pure TypeScript engine + Vitest tests

- Create `src/lib/calculators/<slug>.ts`:
  - Pure, deterministic, zero-DOM/zero-network functions.
  - Strict string-to-number parsing (max 32 chars, bounded range, finite check, no `eval`, no silent clamping).
  - Return a discriminated union `{ ok: true, result } | { ok: false, field, error }`.
- Create `src/lib/calculators/<slug>.test.ts`:
  - Test hand-verified worked examples, unit toggles (`%` vs `$` or metric vs imperial), `0`/boundary cases, and every invalid-input error path.

## 4. Implement accessible, visually coherent client UI

- Create `src/components/<slug>.tsx` (`"use client"`):
  - **Above-the-fold result visibility (Split Workbench):** Users must see the primary result immediately without scrolling. For any calculator with >2 inputs, optional `<details>`, or schedules/tables, use `.calculator-workbench` (`calculator-workbench__inputs` on the left, sticky `calculator-workbench__result` containing `.answer-panel` + `.formula-caption` + compact key stats on the right; detailed breakdowns/schedules below). Keep optional `<details>` **collapsed by default** so core inputs stay compact.
  - **Maintain site UX coherence:** Reuse the exact design system in `src/app/globals.css` (`.calculator-card`, `.calculator-card__topline`, `.local-badge`, `.mode-picker`, `.calculator-workbench`, `.input-grid`, `.field`, `.number-input`, `.answer-panel` / `.answer-panel--success` with `CHECK YOUR INPUT` error fallback, `.formula-caption`, and `.mortgage-summary-grid` / `.schedule-table` for multi-stat/schedule tools). Preserve the green/white palette (`--green`, `--green-dark`), `tabular-nums`, and minimal styling.
  - Every `<input>` has a semantic `<label htmlFor>` (with optional `title` tooltip for concise field help — never render visible `.field__hint` sublabels), an `<span className="sr-only" id="...-hint">` referenced by `aria-describedby` alongside its error `<p id="..." role="alert">`, `maxLength={32}`, `inputMode`, and `aria-invalid`.
  - Put `aria-live="polite"` on the `.answer-panel` / summary container only (never wrap large amortization/data tables in a live region).
  - Use `<details>` for optional/advanced sections and a scrollable `.table-scroll` wrapper for tables so mobile never scrolls horizontally.
  - Include a `Reset defaults` button and `Calculated on this device` badge.

## 5. Implement SEO-optimized static page with consistent ad rail

- Create `src/app/<slug>.html/page.tsx`:
  - `export const metadata: Metadata` with exact `title: { absolute: "<Calculator Name>" }`, concise task-focused `description`, and `alternates: { canonical: "/<slug>.html" }`.
  - Include `WebApplication` JSON-LD (`applicationCategory`, `operatingSystem: "Any"`, free `Offer`).
  - Render compact breadcrumbs (`Home / <Category> / <Calculator Name>`) and `<h1 className="calculator-page__title">` directly below them (no tall `.page-intro--tool` banner, eyebrow, or icon box).
  - Wrap the main calculator, server-rendered formula explanation (`HOW IT WORKS`), original **Domain Guide & FAQ** (`.seo-guide` covering input-connected rules, fees/tax nuances, decision trade-offs, contextual sibling-tool links, and common questions — never copying competitor text), worked example, assumptions/limits, related category link, and privacy note inside `<PageAdRailLayout categoryId="<financial|health|math|other>" currentPath="<slug>.html">` (`src/components/page-ad-rail-layout.tsx`). This places page content in the left ~2/3 area and renders the sibling calculators list in the rail. Any future ad slot is optional and must follow `docs/09-planning/ads-and-monetization-strategy.md`; do not render an empty user-facing placeholder by default.

## 6. Register route & sitemap

- Add `/<slug>.html` to `liveCalculatorPaths` in `src/lib/category-catalog.ts` (this automatically switches its category-directory entry from a `Planned` placeholder to a live link and excludes it from `[calculator]/page.tsx`).
- Add `/<slug>.html` (and its parent category hub if not already listed) to `src/app/sitemap.ts`.

## 7. Review & verify

- Run `npx vitest run`, `npx tsc --noEmit`, and `npm run build`.
- Audit accessibility (`aria-describedby` on all fields, live-region scope, keyboard navigation), formula edge cases, and SEO metadata. Fix any findings and re-run all checks.
- Update `docs/09-planning/progress-and-next-steps.md` and mark the calculator's spec status as `implemented-local`.
