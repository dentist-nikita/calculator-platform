# Final Pre-Implementation Documentation Review

**Review date:** 1 December 2026  
**Status:** Planning pack passed final document review; the initial implementation slice has begun. Repository bootstrap remains partial and broader calculator implementation still follows its per-tool gates.  
**Review method:** Cross-document consistency/readiness review by the primary agent plus an independent review agent; documents only, no code, deployment, tests, account changes or external spend.

## Coverage reviewed

Project entry/context/instructions; PRD index and shared decisions; vision and calculator UX; the 18-family candidate inventory; the 40 calculator.net reference pages and 4 hubs; formula/spec/SEO/input contract; AI integrations and monetization; architecture, scale, API/MCP, UX, security/privacy, validation, dependencies/risks, implementation stories, deployment, release gates and progress tracking.

## Findings and disposition

| Finding | Severity | Resolution / remaining status |
|---|---|---|
| Scientific Calculator accepts expression text while arbitrary evaluation is prohibited. | High | The homepage advanced calculator now uses a bounded, allowlisted tokenizer/parser with size/depth/magnitude limits and no language `eval` or code execution. Its parser limits are recorded in the security/privacy doc; the dedicated Scientific Calculator page/API remains gated for separate implementation and review. |
| Stories assumed a Git repository, app scaffold and preview pipeline without a bootstrap task. | High | Added CP-000 for repository/project registration, Next.js scaffold, CI and minimal non-indexed preview proof. Requires owner-approved repository/provider access; no domain purchase or paid production setup. |
| PRD implied API/MCP in MVP while other docs made them optional or conditional. | High | Defined web-only preview/initial launch as independent; API/MCP is a free, separately gated follow-on; AI marketplace/client listing is separately optional distribution. |
| Preview sequence appeared after the production heading. | Medium | Reordered release phases: product direction → core/web slice → library/SEO → deployment preview → custom-domain production → optional API/MCP → optimization. |
| “Free functionality” could be confused with unlimited compute or a paid plugin tier. | Medium | Defined plugin calls as free subject to fair-use/rate/abuse limits; paid API access requires a separate owner decision and entitlement design. |
| Launch target and breadth might be read as a final tool list. | Medium | Kept 25–40 tools as a target across 18 families with explicit owner-approved deferrals; the actual launch wave remains a required product decision. |
| Domain/hosting/service decisions are not yet finalized. | Owner gates | Retained in the decision register; planning docs do not authorize purchase, external deployment, public indexing or marketplace submission. |

## Cross-document contract after review

- **Public calculator:** static-first Next.js website; local, deterministic browser calculation is the primary path.
- **Formula authority:** shared TypeScript engine is selected for the site and future Node API/MCP adapter; FastAPI remains the separate Software Factory control plane.
- **Page publication:** one page-to-intent/canonical record linked to a reviewed formula/source, per-field input bounds, example, UX, privacy/risk tier, reviewer and indexation decision. The 40 reference audit rows are observations and hypotheses, not final schemas or measured search demand.
- **AI:** no model owns arithmetic. Free read-only tools only; no private data, accounts, writes, admin, arbitrary URL or execution tools by default. API/MCP and provider listings have distinct gates.
- **Deployment:** CP-000 proves the project pipeline minimally; CP-009 verifies a real calculator preview. Production domain/DNS/TLS and indexing happen later, after explicit owner approval and release evidence.
- **Scale/security:** CDN/static caching for pages, bounded stateless API/MCP workloads, strict shared schemas, no raw-input telemetry, security/privacy/abuse and spend controls before public endpoints.

## Decisions required before their dependent work

These do not all block repository scaffolding, but must be resolved before the listed dependent work:

| Decision | Required before |
|---|---|
| D-01 initial locale/geography | Formula/data-source selection and locale-specific content |
| D-03 launch-wave tools/coverage | Calculator-specific requirements and implementation scope |
| D-04 qualified reviewers | Any high-impact calculator publication |
| D-06 preview/production host, budget and access | Preview pipeline account connection; production service provisioning |
| D-08 launch SLO/region | Capacity sizing, alarms and production budget |
| D-09 TypeScript/Node vs Python adapter | Resolved: TypeScript shared engine and Node API/MCP follow-on |
| D-10 public service budget/SLO | Public API/MCP capacity and provider provisioning; web-only launch can proceed without this service |
| D-11 sensitive-category release policy | Tax/health/engineering and similar sensitive page publication |
| D-12 UI direction | No longer open: owner confirmed minimal visual styling with a complete basic UI |
| D-13 family deferral | Any actual family deferral; otherwise the all-family coverage target applies |
| D-14 brand/domain | Registrar checkout, production domain configuration and launch identity |

The canonical owner decision register is [`prd-review.md`](prd-review.md); this review summarizes implementation dependencies and does not replace it. Local scaffold work and the Percentage Calculator slice have begun. Remote Git registration/hosted preview still requires provider access. Broader calculator coding still requires the affected formula, schema, locale and reviewer gates.

## Readiness conclusion

The planning pack is **ready for staged implementation**. The first browser-only calculator is implemented locally and has passed its current unit/type/build checks. Broad catalog rollout, hosted preview, API/MCP and public launch remain gated as recorded in the progress plan. Re-open this review if scope, locale, engine language, privacy model, or launch requirements change.

