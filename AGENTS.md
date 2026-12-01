# Calculator Platform Agent Instructions

- Read this file and `CONTEXT.md` before making project changes.
- Treat `docs/01-product/PRD-v1.0.md` as the parent index. Read shared context and the relevant feature part before product implementation.
- Product and architecture documents are plans until implementation is merged and release gates are complete.
- Calculator results must be deterministic, unit-explicit, explainable, and covered by reviewed examples. Preserve formula provenance and version.
- Keep calculations in the browser by default. Do not collect calculator inputs unless a user-requested feature needs persistence and its privacy contract is approved.
- Keep calculator UIs compact and above-the-fold: place primary results (`.answer-panel`) beside the core inputs via `.calculator-workbench` on desktop and keep optional `<details>` collapsed by default so users see results without scrolling.
- Keep static SEO pages independent of the AI integrations. MCP/OpenAPI integrations must use the same calculation core as the website.
- Do not publish pages, register or purchase a domain, enable paid services, or submit marketplace listings without explicit owner authorization.
- Do not commit credentials, private analytics, personal data, or legal/clinical claims without review.
- Every published calculator needs a page-level SEO intent record plus a reviewed formula/source and field-by-field API/MCP validation contract before indexation or tool exposure.
- AI integrations expose only approved free functionality; do not bypass future paid entitlements or expose account data, write, admin, arbitrary URL or execution tools by default.
- Do not add or run tests unless the owner asks for verification or the relevant implementation task requires it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
