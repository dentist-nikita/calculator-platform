# PRD-03: SEO and Content Strategy

## Search intent model

Research topics by user task and locale. Separate calculator pages only where the calculation, assumptions, input/output, or user intent materially differs. Maintain a keyword-to-canonical-page map to prevent internal competition. No traffic estimates are treated as first-party data.

The 18-family catalog taxonomy and 10 parent navigation groups are the browse architecture baseline. Each catalog entry maps to one primary intent and canonical page, one primary family, optional related groups, and explicit indexation state. Do not promise a fixed final number of pages: coverage is measured by reviewed tools across families, usefulness and query/task success, not raw URL count. Region-specific pages exist only when the underlying rule, data, inputs, and explanatory content materially differ and are properly maintained.

The [Calculator.net sample audit](calculator-net-example-page-audit.md) gives page-level intent hypotheses and tool-specific content requirements for the example list. These hypotheses require validation with keyword research and Search Console after our pages exist; they do not represent measured keyword volume or a promise to rank. Use the actual task language in the title/H1 and make the text explain inputs, method, units, assumptions and examples for that exact tool.

The original sample audit maps 40 initially selected leaf tools and four hubs. The owner has since provided full category inventories containing 191 category placements across Financial (71), Fitness & Health (28), Math (38), and Other (54); see the linked category specs for exact source lists and provisional query intent. Cross-listed tools/routes must be deduplicated before implementation. Treat sample page audits as working contracts, not keyword research. Before a page is approved for indexing, add its selected canonical URL, researched primary and secondary queries, exact task-name title/H1 (e.g., `Calorie Calculator`), meta description, stable calculator-style URL, internal-link targets, input schema/bounds, formula/source, reviewer and evidence date to the catalog record. Use page-specific plans rather than copying a site-wide keyword template.

For each page, the SEO brief must resolve: (1) distinct intent/canonical and overlap review; (2) title, H1, short description and snippet; (3) useful tool-first content including fields/units, formula/data provenance, worked example, assumptions/limits and update/reviewer date; (4) relevant category, family, sibling and full-product links; (5) indexability, canonical, breadcrumbs, sitemap and structured-data eligibility; and (6) first-party measurement. Do not publish a page solely because its formula or URL exists.

Before choosing the public wave, run the page-by-page keyword/SERP and raw-HTML audit described in the sample audit. For competitor URLs, label traffic/position/backlink numbers as third-party estimates. For our site, maintain a canonical page → primary intent/query map and validate it with Search Console after launch.

## Crawlable site requirements

- Pre-render page title, H1, explanatory text, navigation and canonical link as HTML.
- Use stable, descriptive URLs and unique titles/descriptions; human-readable headings and breadcrumbs.
- Category pages link to all important calculators and calculator pages link to relevant peers.
- Every catalog calculator link resolves to either its working calculator or a matching `noindex,follow` placeholder with the exact task-name title/H1 and category breadcrumb. Placeholders are excluded from the XML sitemap and remain noindex until formula, fields, content, and release review are complete; never let a planned URL return 404 from the directory.
- Generate an XML sitemap containing canonical, indexable URLs; maintain correct `lastmod`; publish robots rules that don't substitute for `noindex`.
- Use canonical tags, redirects, pagination/indexation policy, 404/410 handling and structured data only when accurate and appropriate.
- Keep pages useful without client JS for primary explanatory content; interactive calculation may hydrate in browser.
- Add Search Console and privacy-reviewed analytics; monitor indexing, query coverage, CWV, broken links and content freshness.

## Editorial standard

Before publication: verify unique intent, formula and source; test outputs; explain method, variables, units, assumptions and examples; review claims; link related tools; have an editor check clarity and originality; and confirm mobile accessibility. High-impact topics need qualified review. Refresh on source or rule changes, not for cosmetic `lastmod` changes.

## Link acquisition and distribution

Offer genuinely useful tools and attribution-friendly canonical links. Later evaluate embeds, educational resources and relevant partner references. Do not buy spam links, scrape competitors, copy their text, or generate large batches of near-identical pages. Google's official policies on helpful content, doorway abuse, and scaled content abuse are binding references in launch review.

## Evidence loop

Use first-party Search Console and privacy-aware site analytics to decide which tools to improve or add. Use third-party SEO platforms only for hypotheses (query ideas, link discovery, competitor topics); label estimates and validate demand with first-party outcomes.

## Editorial/catalog operations

Maintain a catalog register and keyword-to-page map. Prioritize candidates by task demand, quality gap, formula confidence, source rights, reviewer availability, unique intent, maintenance frequency, and product coverage. Every page has an editorial owner and review-by trigger/date. A scheduled content review must confirm current sources, update/version the calculation, mark `needs-review` and suspend sensitive output, or retire/consolidate the page. Track indexing coverage, clicks/impressions, successful non-sensitive tool use, error reports, stale data, and review SLA by category.
