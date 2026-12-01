# Product Requirements Document v1.0
## Search-first Calculator Platform

- **Status:** Draft for owner review
- **Product:** Public web directory of practical calculators, plus optional integrations for AI assistants and developer tools
- **Platforms:** Responsive web first; MCP/API integrations second
- **Stage:** Greenfield planning
- **Outcome target:** A useful, fast, SEO-ready site running on an owner-approved custom domain, with a sustainable release and maintenance process.

## Product vision

Help people get trustworthy answers across the major kinds of everyday, academic, professional, financial, health, science, engineering, home, travel and digital calculation tasks with tools that are easy to find, understand, and use. Build an all-category destination with a maintained, growing catalog rather than stopping at one niche. Use the same deterministic calculation definitions to support the website and compatible AI tools while keeping the website independently useful.

## Proposed MVP boundary

1. Maintain a broad, explicit taxonomy and master catalog spanning the 18 proposed calculator families and 10 parent navigation groups in the [calculator catalog and formula/UX map](calculator-catalog-and-formula-ux-map.md).
2. Launch in waves, with an initial public-breadth target of approximately 25–40 reviewed tools representing all 10 parent groups and each launch-approved calculator family. The target is one representative in each of the 18 proposed families; a family may be deferred only by explicit owner decision when no safe, locale-supported, reviewed tool is ready. No empty placeholder pages are indexed. Expand toward a 100+ candidate catalog over subsequent waves; these are coverage targets, not an SEO page quota.
3. Provide a homepage, category hubs, one canonical page per calculator, explanations, assumptions, formula/source information, examples, and related tools.
4. Run calculations locally in the browser using a reviewed deterministic engine. No sign-in or saved history is required for MVP.
5. Provide accessibility, responsive behavior, crawlable HTML, page metadata, internal linking, XML sitemap, canonical URLs, robots policy, analytics/Search Console, uptime monitoring, privacy/about/contact/legal pages.
6. Plan a versioned API and remote MCP endpoint for deterministic calculations as the follow-on integration milestone after the website engine and contracts have stable fixtures. A website-only preview and initial website launch do not depend on public API/MCP. Deliver the remote endpoints as a separate release gate; AI marketplace/client listings are a later distribution gate and are not required for endpoint release.
7. Deploy to an owner-approved static/CDN host and custom domain. Use autoscaled managed compute only for dynamic API/MCP routes; avoid a server round trip for browser input changes.
8. Treat advertising as a post-validation monetization experiment unless the owner explicitly approves it for MVP.

## Non-goals for MVP

- Cloning Calculator.net’s brand, text, formula presentation, source code, or URL catalog.
- Publishing hundreds of automatically generated pages to create a page-count signal.
- Accounts, saved calculations, personal profiles, payment plans, or a central user-input database.
- LLM-generated arithmetic, unsourced financial or medical advice, or a promise of professional-grade results without review.
- A separate proprietary connector for each AI provider where a standard MCP/API interface is sufficient.
- Paid functionality or private account access through the free AI-tool surface. Public calculator calls may be subject to published fair-use/rate limits; they remain free unless a separately approved product decision introduces a paid API tier.
- Guaranteed search rankings, traffic, ad RPM, or revenue.

## User value and measurable outcomes

- A user can locate a relevant calculator, enter inputs with clear units, and understand the result without an account or AI tool.
- Calculation outputs match owner-approved golden examples and documented edge-case behavior.
- Pages are indexable, fast, mobile-friendly, accessible, and discoverable via site navigation and sitemap.
- AI clients can discover/call the same calculator engine and return reproducible structured results with provenance.
- Launch metrics track organic impressions/clicks, engagement/task completion, errors, performance, API/MCP availability, and privacy-safe ad performance if ads are enabled.

## Document map

| Part | Requirements |
|---|---|
| [PRD-00](PRD-00-context-and-decisions.md) | Cross-cutting product invariants and open decisions |
| [PRD-01](PRD-01-vision-and-users.md) | Vision, audience, needs, measures |
| [PRD-02](PRD-02-calculator-library-and-ux.md) | Calculator library, interactions, content unit |
| [PRD-03](PRD-03-seo-and-content.md) | Information architecture and SEO operating system |
| [PRD-04](PRD-04-ai-integrations.md) | OpenAI Apps/MCP and other compatible tools |
| [PRD-05](PRD-05-monetization-and-privacy.md) | Advertising, privacy and monetization gates |
| [Catalog map](calculator-catalog-and-formula-ux-map.md) | Broad inventory, formula families, category UX and rollout |
| [Category hub experience plan](category-hub-experience-plan.md) | Shared category page layout and provisional section plan across all 10 parent categories |
| [Finance category specification](finance-category-page-spec.md) | Owner-provided Financial Calculators sections, 71-page reference inventory, formula families and page-spec gates |
| [Fitness & Health category specification](health-fitness-category-page-spec.md) | Owner-provided Fitness/Pregnancy/Other sections, 28-page inventory and safety/privacy gates |
| [Other reference inventory](other-reference-inventory.md) | Owner-provided 54-page Other inventory and crosswalk into our categories |
| [Calculator.net sample audit](calculator-net-example-page-audit.md) | User-listed examples, observed fields, formula families, search intent hypotheses, page/UX notes |
| [Page SEO/input/security register](page-seo-input-security-register.md) | Page-level SEO mapping and publication/API input security contract |
| [Domain shortlist](domain-shortlist-and-availability.md) | Preliminary registry checks and owner domain-selection gate |
| [Cross-product plan](cross-product-and-adjacent-products.md) | Related product links and adjacent-app hypotheses |
| [Final pre-implementation review](final-preimplementation-review.md) | Cross-document coherence, blockers, and readiness conclusion |
| [Calculator spec template](calculator-spec-template.md) | Required inputs, sources, SEO, UX, review, quality and AI exposure for each tool |
| [Calculator specifications tree](calculators/README.md) | Per-section, per-subsection, and per-calculator specification files across all 4 sections and 21 subsections |
| [Percentage Calculator implementation spec](percentage-calculator-spec.md) | Implemented first vertical slice; formula, bounds, SEO and publication gates |
| [Math category page specification](math-category-page-spec.md) | Current Math directory groups, right rail, tool statuses and publication rules |
| [Homepage specification](homepage-spec.md) | Advanced calculator, category navigation, curated links, parser limits and privacy contract |

Read PRD-00, the catalog map, sample page audit, and relevant feature part together. The UX, system, API, quality, security, and release documents refine the product contract. Owner decisions recorded in `prd-review.md` supersede this draft.
