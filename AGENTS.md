<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

Keep these rules outside the auto-generated Next.js block above.

- Verify with `npm run verify` (lint, unit tests, build, smoke test; the same steps as CI). Node version is in `.nvmrc`.
- This site uses the Pages Router: pages and API routes live under `src/pages`.
- Basic authentication protects all routes except static assets. Do not weaken or bypass `src/proxy.js` or `src/lib/basic-auth.mjs`; missing credentials must keep denying access.
- Secrets are configured per `.env.example` in `.env.local` and are never committed.
- This repository is public. Do not add business plans, pricing, customer information or references to private repositories to code, docs, commits or PR text.
- Pushes and merges need the owner's explicit approval.
