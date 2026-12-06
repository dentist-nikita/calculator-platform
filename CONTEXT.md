# Calculator Platform Context

## Intent

Build an original, search-friendly directory spanning the major kinds of calculators, with staged launches across its category families. The product should be publicly available on a custom domain and provide calculator capabilities to people and compatible AI tools.

## Project state

Planning baseline created 1 December 2026. The CalculatorVerse site is live at [www.calculatorverse.net](https://www.calculatorverse.net) on AWS EC2. On 6 December 2026, read-only checks verified Cloudflare DNS/proxy responses, HTTPS responses for sample routes, and production robots/sitemap indexability. Google/Bing webmaster registration and actual indexing, AWS security-group reachability, monitoring, and rollback operations remain to be verified. The local Next.js/TypeScript app includes the homepage calculator, all 191 calculator routes and four category directories, plus Docker packaging. The current repository does not establish whether an AdSense account/site is approved or whether production has live ad code; local ad blocks are visual placeholders only. Research on Calculator.net is in `C:\AI-Projects\research\calculator-net-business-seo-and-build-analysis.md`.

## Provisional architecture

- Public site: Next.js App Router, TypeScript, Tailwind; static generation/SSG for indexable pages.
- Calculation engine: shared pure TypeScript functions, browser-first and deterministic. D-09 is resolved for the web slice and future API/MCP baseline: TypeScript/Node, with remote endpoints deferred.
- Integration boundary: versioned REST/OpenAPI API plus a remote MCP server that wraps the same engine and exposes a small, safe set of calculator tools.
- Optional persistence: no user account or calculation-history database in MVP. Add FastAPI/PostgreSQL only after a confirmed need.
- Hosting: the owner reports the website currently runs on AWS EC2; verify TLS, reverse proxy, origin exposure, release/rollback and monitoring before relying on production assumptions. A static/CDN front remains an option for web delivery; serverless or managed container is deferred for remote MCP/API.
- Orchestration: register as a separate project in the AI Software Factory; use its Next.js conventions and task/worktree workflows.

## Product-wide invariants

- The calculator works without an AI provider, login, or backend round trip.
- Search pages must be genuinely useful, distinct, crawlable, quick, and accessible; no mass-produced near-duplicate doorway pages.
- Formula sources, definitions, units, precision, rounding, limitations, and effective version are recorded for each calculator.
- A tool response contains both machine-readable fields and a concise explanation of assumptions; it never fabricates missing data.
- Never use an LLM as the arithmetic authority. LLMs may interpret a user's request into typed inputs or explain a deterministic result, but the deterministic function owns the result.
- User inputs are minimized, not retained by default, and not passed to analytics or ad systems.
- Ads are optional and are added only after usability, privacy, consent, and performance review.
- AI chat/plugin tools expose only explicitly approved free functionality, never a path to bypass future paid entitlements; keep private account data and write/admin operations out by default.
- Every public page has its own task/SEO/content/canonical plan; no indexable page is published until its formula and API input constraints are specified and reviewed.
- Public launch requires an owner-controlled domain and verified deployment, security, SEO, accessibility, and operational gates.

## Owner decisions and open gates

1. Choose the launch geographies/languages, coverage milestone and wave-1 calculator list from the broad catalog.
2. The owner reports brand/domain selection and launch at `www.calculatorverse.net`; confirm canonical host, domain-account control and production configuration as part of post-launch verification.
3. Approve MVP calculator list, authoritative formula sources, and qualified reviewers for regulated/high-impact calculations.
4. Choose static/CDN and remote MCP hosting providers after cost, privacy, and recovery validation.
5. Ads are not enabled by this decision: review the proposed [CalculatorVerse Ads and Monetization Strategy](docs/09-planning/ads-and-monetization-strategy.md), confirm AdSense and consent readiness, and approve a measured pilot before adding live ad tags.
6. Define which AI marketplaces/registries to submit to first and approve their terms and required disclosures.
7. The domain shortlist is historical and superseded by the owner-reported CalculatorVerse launch; retain it only as screening history, not as an active selection task.
8. D-09 resolved 1 December 2026: shared TypeScript engine and Node.js API/MCP adapters; any change requires a new recorded architecture decision.

## Cross-project web and AI requirements

- Website/web-app projects include a task-specific technical SEO plan and page-to-intent/content/canonical register. Do not treat this as a promise to rank or substitute formula/product quality with SEO copy.
- App projects include a provider-neutral plan for useful, safe AI-tool integration where relevant. Expose only an explicitly approved free-functionality subset in AI chat integrations; keep paid entitlements, private account data and admin/write actions behind the appropriate product boundary.
- See the factory-wide project scaffold rules in `C:\AI-Projects\ai-software-factory\AGENTS.md` and `templates/AGENTS.md`.

## Reference systems

Calculator.net is a reference for breadth, navigation, and page-level usefulness, not a target for copied content, identity, source code, or a guaranteed ranking. See the research report and linked official source documents.
