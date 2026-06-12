# Getting started

## Requirements

- **Node.js >= 24** (see `package.json` `engines` field)
- npm

## Install

```bash
git clone <repo-url> toolboxng
cd toolboxng
npm install
```

## Run the dev server

```bash
npm run dev
# → http://localhost:3000
```

The dev server uses Turbopack. Hot reload works for every file under `src/`.

## Production build

```bash
npm run build
npm start
```

The build emits a fully static site (SSG) for every tool slug plus the homepage. `next start` serves it; in real deploys (Vercel, Netlify, Cloudflare) the platform serves the static output directly.

## Static checks

These run in CI and via `lefthook` pre-commit hooks. Run them locally before pushing:

```bash
npm run check:types    # tsc --noEmit
npm run lint           # ultracite (oxlint + ts checks)
npm run check:deps     # knip — unused files/deps
```

There are no tests in v1. The static checks plus the production build together catch all the regressions a small utility-site needs.

## Clean

```bash
npm run clean          # removes .next/, out/, coverage/
```

Useful when stale type generation from `.next/dev/types/` interferes with `check:types`.

## Bundle analysis

```bash
npm run build-stats    # opens a bundle-size HTML report
```

## Deploying

ToolboxNG is a fully static Next.js site, deployable to any Next.js-compatible host. The recommended path:

1. Push to a Git repo.
2. Import the repo on your host (Vercel/Netlify/Cloudflare/etc.).
3. Set the environment variables — see [environment-variables.md](./environment-variables.md).
4. Build command: `npm run build`. Output: handled by the host automatically.
5. After the first deploy, submit `https://<your-domain>/sitemap.xml` to Google Search Console.

### Vercel-specific notes

- The default Vercel project settings work as-is.
- Set the env vars in **Project → Settings → Environment Variables**.
- If you enable Sentry, set `NEXT_PUBLIC_SENTRY_ENABLED=true` AND provide `SENTRY_AUTH_TOKEN` so source maps upload during build.

### Custom domain

Set `NEXT_PUBLIC_SITE_URL=https://your-domain.example` so canonical URLs, OG tags, and the sitemap point at the right place. Without this they default to `http://localhost:3000`, which breaks social previews.

## Next steps

- [Environment variables](./environment-variables.md)
- [Adding a tool](./adding-a-tool.md)
- [Architecture](./architecture.md)
