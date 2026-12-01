# Calculator Platform

Planning project for an SEO-focused, static-first calculator website with deterministic calculation tools and an optional MCP/API layer for AI clients.

## Current status

First local vertical slice is implemented: a local Git repository, CI workflow, Next.js/TypeScript scaffold and browser-only Percentage Calculator. Clean `npm ci --ignore-scripts`, `npm run typecheck`, `npm test` (8 cases), and `npm run build` pass. No Git remote, hosted preview, production domain, or production hosting account is configured. The public outcome remains gated by the decisions and release steps in `docs/13-release/phases-and-gates.md`.

## Local development

The web stack is Next.js App Router, TypeScript, and Tailwind CSS. The public pages should be statically generated where possible. Keep calculator logic in pure, shared TypeScript modules. A backend is optional and is not required for ordinary browser calculations.

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`. The site defaults to `noindex`. A production build should set `NEXT_PUBLIC_SITE_URL` and only set `NEXT_PUBLIC_SITE_INDEXABLE=true` after the approved custom-domain release gate. Do not use that switch for preview URLs.

Available checks: `npm test`, `npm run typecheck`, and `npm run build`.

## Documents

Start with [`CONTEXT.md`](CONTEXT.md), then [`docs/README.md`](docs/README.md). Product requirements are indexed by [`PRD-v1.0.md`](docs/01-product/PRD-v1.0.md). Implementation and launch remain gated by owner decisions and formula/domain/provider reviews.
