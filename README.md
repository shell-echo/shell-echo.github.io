# shell-echo.github.io

Unified portal and bilingual documentation site for **shell-echo** open-source projects, built with [VitePress](https://vitepress.dev/) in a **shadcn/ui Neutral** aesthetic and deployed via GitHub Actions to [https://shell-echo.github.io/](https://shell-echo.github.io/).

## Hosted Projects

| Project | Site Route (EN / 中文) | Source Repository |
| :--- | :--- | :--- |
| **Sandbox** | `/sandbox/` · `/zh/sandbox/` | [shell-echo/sandbox](https://github.com/shell-echo/sandbox) |
| **Veronica** | `/veronica/` · `/zh/veronica/` | [shell-echo/veronica](https://github.com/shell-echo/veronica) |
| **Browser Client** | `/browser-client/` · `/zh/browser-client/` | [shell-echo/browser-client-monorepo](https://github.com/shell-echo/browser-client-monorepo) |

> Upstream repositories remain the **single source of truth** for project documentation (`docs/`). Every synced page links its **Edit this page on GitHub** button directly back to its upstream Markdown source file.

## Automatic Upstream Binding

1. **Dynamic Sidebar & Asset Auto-Discovery**:
   - `scripts/sync-docs.mjs` automatically detects added, updated, or removed Markdown files and media assets in each upstream `docs/` folder, extracts `# H1` titles for newly added pages, generates `docs/.vitepress/generated/sidebars.json`, and publishes `/sync-meta.json` with each repo's synced commit SHA.
2. **Smart Scheduled Sync (Zero-Config)**:
   - `.github/workflows/deploy.yml` checks upstream `main` SHAs every **2 hours** against `https://shell-echo.github.io/sync-meta.json` via `git ls-remote`, rebuilding and deploying only when an upstream repo has new commits.
3. **Instant Push-Triggered Sync (Optional PAT)**:
   - Each upstream repository includes `.github/workflows/notify-docs-site.yml` triggered on `main` pushes to `docs/**`.
   - To enable instant (~40s) rebuilds on push, create a GitHub Fine-grained PAT scoped **only** to `shell-echo/shell-echo.github.io` (`Contents: Read and write`) and add it as Actions secret `DOCS_SITE_DISPATCH_TOKEN` in `sandbox`, `veronica`, and `browser-client-monorepo`. Without this secret, the workflow exits cleanly and the 2-hour smart sync handles updates automatically.

## Local Development

```bash
# 1. Install dependencies (Node 22 + pnpm 12)
pnpm install

# 2. Sync docs, dynamic sidebars, metadata & assets
pnpm sync
# Or force fetching latest from GitHub:
pnpm sync:remote

# 3. Start local dev server
pnpm dev

# 4. Production build & preview
pnpm build
pnpm preview
```

> Legacy static content from 2021–2022 is preserved at git tag `archive-2022`.
