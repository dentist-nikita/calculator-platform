# Calculator Product Specifications Directory

This directory is the per-section, per-subsection, and per-calculator specification tree for the Calculator Platform PRD, aligned 1-to-1 with [`src/lib/category-catalog.ts`](../../../src/lib/category-catalog.ts).

## Sections

| Section | Code ID | Route | Subsections | Calculators | Category Spec |
|---|---|---|---:|---:|---|
| [Maths](maths/README.md) | `math` | `/math` | 3 | 38 | [math-category-page-spec.md](../math-category-page-spec.md) |
| [Finance](finance/README.md) | `financial` | `/financial-calculator.html` | 6 | 71 | [finance-category-page-spec.md](../finance-category-page-spec.md) |
| [Health and Fitness](health-and-fitness/README.md) | `health` | `/fitness-and-health-calculator.html` | 3 | 28 | [health-fitness-category-page-spec.md](../health-fitness-category-page-spec.md) |
| [Others](others/README.md) | `other` | `/other-calculator.html` | 9 | 54 | [other-reference-inventory.md](../other-reference-inventory.md) |

**Totals:** 4 sections, 21 subsections, 191 calculator specification files.

## Conventions

- Folder structure: `docs/01-product/calculators/<section>/<subsection>/<calculator-slug>.md`
- Each calculator file uses the sections defined in [`calculator-spec-template.md`](../calculator-spec-template.md).
- A calculator marked `Planned` must complete its formula verification, golden fixtures, accessibility/UX review, and SEO/privacy checks before implementation or public indexing.
