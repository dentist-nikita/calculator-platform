# System Architecture, Scaling, and Team Plan

## Proposed system

```text
Search / direct visitor ──> CDN + static Next.js assets ──> browser calculator engine
                                                        └─> optional ad/analytics after consent

AI client ──> MCP endpoint ──> schema validation / rate limit ──> shared deterministic engine
       └──> OpenAPI API (same contract/engine; optional at launch)

Git + AI Software Factory task/worktree ──> CI and quality gates ──> static deploy + API deploy
```

The engine is a dependency-free domain package where practical. Next.js pages import its client-safe functions. MCP and HTTP handlers validate inputs and call the same functions. The engine contains no provider keys, network calls, analytics or mutable global state. The data/content catalog records formula version and source metadata. A PostgreSQL database is not required for static content or public calculations; add it only for a clearly scoped persistence/admin need.

## Browser/server engine boundary decision

The current AI Software Factory baseline includes Next.js/TypeScript for web and FastAPI/Python for API/control-plane work. A calculator library introduces a specific tradeoff: server/API/MCP must return the same numeric result as the browser without maintaining two drifting implementations.

**Recommended product baseline:** keep the calculator engine in a shared TypeScript package and run public API/MCP handlers in a Node.js/TypeScript runtime (Next.js route handlers or a small dedicated Node service) so website, API and MCP call the same code. The existing FastAPI service remains the Software Factory control plane and is not required by the public calculator product. This reduces duplicated formulas, avoids per-calculation network calls for web users, and can still be orchestrated through the factory's current setup.

**Alternative if the owner requires a Python product API:** port each calculator to Python from a language-neutral formula spec and maintain cross-runtime golden fixtures, decimal/rounding rules, schema parity and release compatibility checks. Do not claim that a Python service shares TypeScript code. The choice must be resolved before CP-004/CP-008 implementation.

No product endpoint has been built. Compare Node hosting, team familiarity, deploy fit and MCP SDK stability with the alternative before locking the release architecture.

## Load and scalability analysis

### Is a load balancer plus horizontal scaling viable?

**Yes for dynamic app/API/MCP compute, with statelessness and health-based routing. It is not the first or only scaling tool for this product.** Static HTML, JavaScript, CSS, images and sitemap should be CDN-cached. Browser-side calculation eliminates per-keystroke backend load. This is likely to handle the largest share of regular website use without invoking an origin or application load balancer.

Use a managed load balancer in front of multiple stateless application instances only for genuinely dynamic traffic (MCP/API, admin, accounts if later added). Enable horizontal scaling on CPU/request/concurrency and queue/latency indicators, with minimum warm capacity, health/readiness checks, connection draining, deployment rollback and maximum spend/instance limits. Keep sessions out of instance memory; use short-lived tokens or external storage only if user state is introduced.

### Illustrative load arithmetic

One third-party estimate near 40 million visits/month and 3.4 pages per visit would imply roughly 136 million pageviews/month. Averaged over a 30-day month, that is about 52 HTML page requests/second before caching, peaks, crawlers, and static subresources. At a modeled 10× peak it is around 520 requests/second. This is an illustrative capacity scenario based on uncertain competitor estimates, not Calculator.net private telemetry or our forecast.

At a well-configured CDN, edge cache handles repeated static objects; origin request volume depends on cache misses, invalidations, query variants, geography and cache headers. Load-test origin requests at expected miss/uncacheable rates rather than treating all global visits as requests to app containers.

### Scale design by layer

| Layer | Baseline design | Scale and failure behavior |
|---|---|---|
| SEO pages/assets | Static generation, immutable hashed assets, CDN edge cache | CDN scales globally; deploy rollback; origin not needed for the basic calculator |
| Browser calculations | Pure local functions | Scale is the user's device; show validation/errors locally; no API dependency |
| API/MCP | Small stateless service; strict schemas/timeouts; no session affinity | Load balancer plus horizontal replicas or serverless concurrency; autoscale on request/concurrency and p95 latency; rate limit and budget caps |
| Database (optional later) | Avoid for pure calculation calls | Introduce only for accounts/content workflow; connection pool, indexes, backups, read replicas/caches for read-heavy behavior; DB remains a scaling bottleneck to benchmark separately |
| Ad/analytics providers | Asynchronous, consent aware, lazy load | Third-party failures must not block calculator; cap scripts and monitor layout shift |
| Build/indexing | CI-generated sitemap, page inventory, crawl budget checks | Build-time page generation; chunk large builds; verify sitemap and canonical output in deploy preview |

### Autoscaling is not magic

Autoscaling handles variable stateless application concurrency but does not automatically fix a slow formula, unbounded payload, hot database, connection exhaustion, third-party quota, cold start, bot attack or bad cache key. Plan load tests, quotas, WAF/rate limits, alarms, surge behavior, degraded modes and spend ceilings. If the site is static-first, avoid an unnecessary always-on application fleet and load-balancer bill for the consumer calculator pages.

## Operations and reliability

- Environments: local, preview, production; separate production secrets and analytics properties.
- Deploy through CI with immutable artifacts, safe rollback and custom-domain TLS verification.
- CDN cache policy distinguishes HTML, versioned static assets, API/MCP, and user-specific responses. Never publicly cache personalized outputs.
- Monitor uptime, p50/p95 API latency, 4xx/5xx, rate-limit events, cache hit ratio, calculator client errors, Search Console indexing, CWV, and deployment status.
- Use alert routing with named owner, maintenance runbook, rollback steps, provider status links, incident log, and backup/restore procedure if persistent data is added.
- Keep public calculations available if MCP, ads, analytics, database, or AI provider is down.

## Maintenance staffing estimate for our product

These are planning estimates for sustained coverage, not Calculator.net’s headcount. A person can cover several roles at limited scope; fractional subject reviewers may be contractors or advisors.

| Stage | Plausible steady-state capacity | Roles / scope |
|---|---:|---|
| Broad 25–40-tool first public wave | 3–5 people equivalent (roughly 2–4 FTE plus specialist reviewers) | Product/SEO editor, 1–2 full-stack engineers, QA/accessibility capacity, catalog/formula owner; fractional financial, health, math/science/engineering reviewers depending on chosen tools |
| 50–150 quality tools | 4–8 people equivalent | 2–3 engineers, 1–2 editors/SEO, QA/reliability, product owner; domain reviewers across sensitive categories |
| Broad global library with high traffic and integrations | 8–20+ people, depending on scope/automation/coverage | Engineering/platform, content and subject review, search/distribution, support/trust/privacy, ad operations and partnerships |

The minimum credible team is not “one person keeps hundreds of tools correct.” The number is driven by topic breadth, refresh cadence, locale count, uptime/support promises, content review, and product integrations. Hiring can start with a small core and external specialists, but a qualified owner must be accountable for each published calculation.

## Calculator.net public team and maintenance evidence

Calculator.net’s About Us page says it is owned and operated by **Maple Tech International LLC**, describes its builders as a group of IT professionals, says calculators were developed in-house, and states financial descriptions were reviewed by its financial team and health descriptions by local doctors. It does not name founders or publish an employee roster or verified current headcount. Dealroom estimates 2–10 employees; that is a broad, third-party company-directory range and may be stale. Do not present it as confirmed headcount.

Third-party technical scans associate the current IP/network with InterServer and detect CloudFront requests, but hosting attribution is inferred by those vendors and can miss a CDN/origin split. Treat this as an external scan snapshot rather than an owner-confirmed architecture. No public evidence establishes the exact autoscaling, load-balancer, deployment, monitoring, or on-call arrangement.

## Reference hosting cost shape

Start with CDN/static delivery and client-side computation. Cloudflare Pages currently documents free/unlimited static asset requests and bills server functions on Workers quotas; this is one example, not a vendor selection. Dynamic API/MCP monthly cost depends on invocations, CPU time, provider minimums, logs, egress and security add-ons. Model low/expected/peak usage before selecting a provider. Avoid claiming a specific Calculator.net maintenance bill.
