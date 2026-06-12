# ToolboxNG

A static utility-tools site built with Next.js. Every tool runs in the browser, no sign-up, no database, no tracking unless you opt in. Designed to scale to hundreds of tools where each new one is added with three file touchpoints.

Live: **[toolboxng.site](https://toolboxng.site)**

## Stack

- **Next.js 16** (App Router) - SSG-first, dynamic OG images
- **React 19** with the React Compiler
- **TypeScript** (strict, `noUncheckedIndexedAccess`, no `any`)
- **Tailwind CSS v4** with an Apple-Support-inspired design system on emerald + deep navy
- **t3-env + Zod** for env validation
- **Arcjet** for bot protection · **Sentry** for errors · **GA4 + Microsoft Clarity + AdSense** - all optional and env-gated
- **Ultracite + Oxlint** for linting · **Knip** for unused-deps detection

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Node.js 24+ required.

## Documentation

| Topic | Read |
|---|---|
| Install, dev, build, deploy | [docs/getting-started.md](./docs/getting-started.md) |
| Environment variables - full reference | [docs/environment-variables.md](./docs/environment-variables.md) |
| Adding a new tool - 3-step workflow | [docs/adding-a-tool.md](./docs/adding-a-tool.md) |
| Architecture - registry, routing, SEO, ads, design tokens | [docs/architecture.md](./docs/architecture.md) |

For day-to-day codebase conventions (linting rules, JSX patterns, JSDoc style, etc.) see [AGENTS.md](./AGENTS.md).

## Tools shipped

| Slug | Title | Category |
|---|---|---|
| `whatsapp-link-generator` | WhatsApp Link Generator | business |

## Static checks

```bash
npm run check:types
npm run lint
npm run check:deps
npm run build
```

These run in CI and on pre-commit. There are no tests in v1; the static checks plus the production build cover regressions.

## License

MIT.
