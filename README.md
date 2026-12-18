# shell-echo.github.io

Unified portal and bilingual documentation site for **shell-echo** open-source projects, built with [VitePress](https://vitepress.dev/) and deployed via GitHub Actions to [https://shell-echo.github.io/](https://shell-echo.github.io/).

## Hosted Projects

| Project | Site Route (EN / 中文) | Source Repository |
| :--- | :--- | :--- |
| **Sandbox** | `/sandbox/` · `/zh/sandbox/` | [shell-echo/sandbox](https://github.com/shell-echo/sandbox) |
| **Veronica** | `/veronica/` · `/zh/veronica/` | [shell-echo/veronica](https://github.com/shell-echo/veronica) |
| **Browser Client** | `/browser-client/` · `/zh/browser-client/` | [shell-echo/browser-client-monorepo](https://github.com/shell-echo/browser-client-monorepo) |

> Upstream repositories remain the **single source of truth** for project documentation (`docs/`). This repository syncs, normalizes, and publishes them into one unified portal.

## Local Development

```bash
# 1. Install dependencies (Node 22 + pnpm 12)
pnpm install

# 2. Sync docs & assets (uses sibling local repos if present, otherwise clones from GitHub)
pnpm sync
# Or force fetching latest from GitHub:
pnpm sync:remote

# 3. Start local dev server
pnpm dev

# 4. Production build & preview
pnpm build
pnpm preview
```

## GitHub Pages Setup

In GitHub repository settings (**Settings → Pages → Build and deployment**):
- Set **Source** to **GitHub Actions**.
- Keep GitHub Pages **disabled** on `sandbox`, `veronica`, and `browser-client-monorepo` so their `/<repo>` paths do not shadow the unified routes here.

The workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically rebuilds and deploys on:
- Every push to `main`
- Daily schedule (`02:00 UTC`) to pick up upstream doc updates
- Manual `workflow_dispatch` or cross-repo `repository_dispatch` (`sync-docs`)

> Legacy static content from 2021–2022 is preserved at git tag `archive-2022`.
