# Calculator.net Crawled Reference Source Data

**Crawled:** 1 December 2026  
**Scope:** 5 hub pages (`hubs/`) and 191 calculator pages (`calculators/<section>/<subsection>/<slug>.json`) from `https://www.calculator.net/`.

## Purpose and policy

This directory stores structured reference metadata, observed form fields/defaults/options, section headings, and related-link graphs from `calculator.net` for **product inspiration and requirement drafting only**.

- **Do not clone** `calculator.net` brand, prose, HTML, CSS, or JavaScript.
- **Do not treat observed fields as final contracts:** Every calculator's inputs, bounds, units, and formulas must be independently verified against authoritative primary sources before implementation (see `docs/01-product/calculator-spec-template.md`).
- **Do not treat reference titles/descriptions as SEO demand proof:** Validate target queries with actual keyword/SERP research before publication.

## Structure

- `hubs/` — Individual JSON files for the homepage and 4 category hubs:
  - [`hubs/home.json`](hubs/home.json)
  - [`hubs/finance.json`](hubs/finance.json)
  - [`hubs/health-and-fitness.json`](hubs/health-and-fitness.json)
  - [`hubs/maths.json`](hubs/maths.json)
  - [`hubs/others.json`](hubs/others.json)
- [`calculators/index.json`](calculators/index.json) — Index mapping all 4 sections, 21 subsections, and 191 calculator JSON files.
- `calculators/<section>/<subsection>/<calculator-slug>.json` — Per-calculator reference JSON matching the exact folder structure of `docs/01-product/calculators/`.
