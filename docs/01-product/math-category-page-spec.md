# Math Category Page Specification

**Status:** Implemented as a browseable prototype. Percentage Calculator is functional; every other catalog entry links to its intended route and opens a noindex `Coming soon` placeholder until that calculator is implemented. Per-subsection and per-calculator specs live under [`calculators/maths/`](calculators/maths/README.md).

The owner-supplied reference page for each listed item is `https://www.calculator.net` plus its candidate path below (for example `/scientific-calculator.html`). These are source inventory URLs, not pages on our domain. Each planned page's provisional SEO target is its exact tool name; validate distinct intent before implementing overlapping tools.

## Page identity and SEO

- **Canonical route:** `/math`
- **Title and H1:** `Math Calculators`
- **Search intent:** discover math calculators and use a basic online calculator.
- **Page role:** indexable category landing page after the project indexation gates are satisfied; it must link to every calculator route that is actually live in the category.
- **Content:** crawlable subgroup headings, tool names, short descriptions as available, and internal links for every catalog entry. Functional tools open the calculator; planned tools open a title-matched noindex placeholder at the intended canonical-style path.

## Directory groups

The first Math page uses three visible groups. Preserve this grouping unless query research or user testing shows a better information architecture.

### Basic Math

Scientific Calculator (`/scientific-calculator.html`); Fraction Calculator (`/fraction-calculator.html`); Percentage Calculator (`/percent-calculator.html`); Random Number Generator (`/random-number-generator.html`); Percent Error Calculator (`/percent-error-calculator.html`); Exponent Calculator (`/exponent-calculator.html`); Binary Calculator (`/binary-calculator.html`); Hex Calculator (`/hex-calculator.html`); Half-Life Calculator (`/half-life-calculator.html`); Quadratic Formula Calculator (`/quadratic-formula-calculator.html`); Log Calculator (`/log-calculator.html`); Ratio Calculator (`/ratio-calculator.html`); Root Calculator (`/root-calculator.html`); Least Common Multiple Calculator (`/lcm-calculator.html`); Greatest Common Factor Calculator (`/gcf-calculator.html`); Factor Calculator (`/factor-calculator.html`); Rounding Calculator (`/rounding-calculator.html`); Matrix Calculator (`/matrix-calculator.html`); Scientific Notation Calculator (`/scientific-notation-calculator.html`); Big Number Calculator (`/big-number-calculator.html`).

### Statistics

Standard Deviation Calculator (`/standard-deviation-calculator.html`); Number Sequence Calculator (`/number-sequence-calculator.html`); Sample Size Calculator (`/sample-size-calculator.html`); Probability Calculator (`/probability-calculator.html`); Statistics Calculator (`/statistics-calculator.html`); Mean, Median, Mode, Range Calculator (`/mean-median-mode-range-calculator.html`); Permutation and Combination Calculator (`/permutation-and-combination-calculator.html`); Z-score Calculator (`/z-score-calculator.html`); Confidence Interval Calculator (`/confidence-interval-calculator.html`).

### Geometry

Triangle Calculator (`/triangle-calculator.html`); Volume Calculator (`/volume-calculator.html`); Slope Calculator (`/slope-calculator.html`); Area Calculator (`/area-calculator.html`); Distance Calculator (`/distance-calculator.html`); Circle Calculator (`/circle-calculator.html`); Surface Area Calculator (`/surface-area-calculator.html`); Pythagorean Theorem Calculator (`/pythagorean-theorem-calculator.html`); Right Triangle Calculator (`/right-triangle-calculator.html`).

## Layout and interaction

- Keep the site header as the single global category/tool navigation. Do not repeat the same category tabs in the page body.
- On desktop, place the grouped, text-link directory in the main left column and a compact basic arithmetic calculator in a right rail. An ad slot is optional and must follow the approved [ads strategy](../09-planning/ads-and-monetization-strategy.md).
- On narrow screens, put the tool directory before any optional advertising slot; never force horizontal scrolling or push primary navigation below a blank ad reservation.
- The basic calculator supports bounded decimal entry by keypad, four arithmetic operators, clear, delete, and equals. It does not use dynamic code evaluation, send inputs to a server, or persist values.
- A visual placeholder is not required by AdSense and does not serve an ad. No live ad provider may be added until account/site approval, privacy and consent, performance, layout stability and owner approval gates are complete.
- Every directory entry is a working internal link. Unimplemented entries show `Coming soon` and open a `noindex,follow` placeholder page with an exact task-name title/H1, breadcrumb back to its category, and no calculator controls. Keep placeholders out of the XML sitemap until the tool is implemented and reviewed.

## Reuse across other category pages

Use the shared all-category plan in [`category-hub-experience-plan.md`](category-hub-experience-plan.md) for Finance, Health & Fitness, Dates & Time, and every other approved top-level category. Adapt the quick tool to the category only when a safe, genuinely useful implementation exists. A category with no live calculator remains a planned route outside public navigation and the sitemap until it has useful content and at least one reviewed tool.

## Publication checks

Before indexing this page, verify metadata title/description/canonical, no accidental noindex on production, sitemap inclusion, working internal links, mobile layout, accessible names and keyboard operation, and each linked destination's own SEO/formula/security record. Do not use planned labels as substitutes for calculator pages or create thin pages merely to expand keyword coverage.
