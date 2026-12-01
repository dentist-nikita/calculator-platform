# Release Phases and Gates

## Phase 0: Product direction

**Outputs:** all-category taxonomy, 10 parent navigation groups, 18-family coverage rule, initial locale policy, category/task demand evidence, brand/domain shortlist, broad calculator catalog and launch wave, formula sources and reviewer plan.  
**Gate:** owner accepts launch breadth and scope; no domain purchase implied.

## Phase 1: Deterministic core and first web slice

**Outputs:** calculation contract, shared pure engine, golden fixtures, first calculator page, responsive navigation, formula and example content.  
**Gate:** formula owner accepts result behavior; accessible and reproducible vertical slice.

## Phase 2: MVP library and discoverability

**Outputs:** approved tools representing all 10 parent navigation groups and at least one approved representative in each calculator family, except families explicitly deferred by the owner with a recorded safety/locale/review rationale; category structure, substantive pages, technical SEO, sitemap/robots, Search Console and privacy-safe analytics.  
**Gate:** no thin/duplicate/placeholder pages; every published tool has fields, formula/source, examples, reviewer/risk tier and UX; all family deferrals are recorded; crawl and mobile performance review passed.

## Phase 3: Deployment-cycle validation in preview

After a representative vertical slice exists, connect the Git repository to Vercel and use its automatic branch/PR Preview Deployment URL (or an equivalent managed host preview). Vercel's documented workflow creates preview deployments for branches/PRs and a production deployment for the configured production branch ([Git deployment docs](https://vercel.com/docs/git), [environments](https://vercel.com/docs/deployments/environments)). This is a low-friction way to exercise the actual repository → CI build → hosted artifact → browser path without committing to a brand domain. First confirm the project can be linked from a Git repository; if it is not in a Git remote, establish the repository/remote and access controls before relying on automatic previews. Check the selected account's plan, usage and preview access controls before enabling builds; don't assume a free tier or public preview is appropriate.

Keep the preview `noindex`, avoid production credentials and personal data, and do not install ads or public AI integrations. Verify build/install commands, environment-variable handling, route behavior, static generation, client-side calculator use, HTTPS, headers, sitemap/canonical/indexation behavior, observability, deploy failure reporting, rollback, provider limits and an approximate bill. Preview data and integrations stay isolated from production. This validates the deployment cycle and host fit; it does not prove production security, traffic capacity, SEO rankings or domain readiness.

This phase validates deploy mechanics only. It does not prove production security, traffic capacity, SEO rankings, or domain readiness.

## Phase 4: Production readiness and custom domain

**Outputs:** production CDN/hosting, owner-controlled domain, DNS/TLS, redirects/canonicals, support and incident runbook, alarms, rollback, backups if data exists, load/capacity evidence.  
**Gate:** owner authorizes external release; domain and billing are approved; target region legal/privacy and topic reviews complete; no open critical security/correctness issues.

After the domain is selected and the owner explicitly approves registration and any paid services, use a separate production project/environment. Register or transfer the domain through an approved registrar, configure DNS and TLS, redirect alternate hosts to the single canonical host, verify Search Console ownership, submit the production sitemap, configure monitoring/alerts and support, and complete privacy, security, formula, accessibility and release gates. Record the deployment and rollback steps. No purchase, production deploy, indexing request or public AI listing is implied by this plan.

## Phase 5: Optional API and AI integration

**Outputs:** after web contracts stabilize, versioned OpenAPI and remote MCP endpoints, tool docs, current compatibility checks, published free-use quotas, rate limits and redacted logging. Marketplace/client listings are separate and optional; MCP Apps UI is optional if justified.  
**Gate:** endpoint budget/provider approved; website/API/MCP parity fixtures pass; security/privacy review. This phase is not required for web-only production launch.

## Phase 6: Launch and optimization

**Outputs:** verified Search Console sitemap and indexing; real-user performance/quality baseline; review loop for formula corrections and content refresh; MCP client install docs.  
**Gate:** first 30-day review defines next tools using actual data.

## Phase 7: Monetization and expansion (optional)

**Outputs:** ad or sponsorship experiment, only if separately approved; consent and UX impact reviewed; potential additional calculators/locales/embeds.  
**Gate:** maintain task success and performance guardrails; pause monetization if it degrades user experience.

## Definition of “up and running”

The deliverable is live on the approved custom domain over HTTPS; canonical URLs and redirects work; sitemap is accessible and submitted; public calculator pages are indexed or submitted for indexing; website calculations match reviewed fixtures; API/MCP endpoints (if included in the approved launch) are monitored and rate-limited; accessibility, performance, privacy, support and rollback checks are evidenced; and the owner has approved public release. Search ranking or traffic volume is not guaranteed by launch.
