# ToolboxNG

A static utility-tools site built with Next.js. Every tool runs in the browser, no sign-up, no database, no tracking unless you opt in. Designed to scale to hundreds of tools where each one is added with three file touchpoints.

Live: **[toolboxng.site](https://toolboxng.site)**

## Stack

- **Next.js 16** (App Router) — SSG-first, dynamic OG images, edge-friendly
- **React 19** with the React Compiler
- **TypeScript** (strict mode, `noUncheckedIndexedAccess`, no `any`)
- **Tailwind CSS v4** (utility-first, white-bg / black-type aesthetic)
- **t3-env + Zod** for env validation
- **Arcjet** for bot protection (optional, env-gated)
- **Sentry** for error tracking (optional, env-gated)
- **GA4 + Microsoft Clarity + Google AdSense** (all optional, env-gated)
- **Ultracite + Oxlint** for linting, **Knip** for unused-deps detection

## Local development

Requires Node.js >= 24.

```bash
npm install
npm run dev
# → http://localhost:3000
```

Build:

```bash
npm run build && npm start
```

Static checks:

```bash
npm run check:types    # TypeScript
npm run lint           # Ultracite
npm run check:deps     # Knip
```

## Environment variables

All env vars are optional. The site builds and runs with none of them set.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public base URL (e.g., `https://toolboxng.site`). Used for canonical URLs, OG, sitemap. Falls back to `NEXT_PUBLIC_APP_URL`, then `http://localhost:3000`. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXX`). Script is omitted entirely when unset. |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID. Script omitted when unset. |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense client ID (`ca-pub-...`). Slots render a debug placeholder in dev when unset. |
| `NEXT_PUBLIC_SENTRY_ENABLED` | `'true'` to enable Sentry. Default is disabled. |
| `ARCJET_KEY` | Arcjet API key (`ajkey_...`). Middleware skips Arcjet entirely when unset. |

## Adding a new tool

A tool ships with **three** touchpoints:

### 1. Create the component

```
src/tools/<slug>/
  Tool.tsx        # 'use client' named-export React component
  seo.tsx         # optional — named `SeoContent` component
  faq.ts          # optional — named `faq: FaqItem[]` const
  index.ts        # exports the ToolConfig
```

Example `Tool.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

export const WordCounter = () => {
  const [text, setText] = useState('');
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-md border border-neutral-300 p-3"
      />
      <button
        type="button"
        onClick={() => trackEvent('tool_used', { slug: 'word-counter' })}
        className="mt-3 rounded-md bg-neutral-900 px-4 py-2 text-sm text-white"
      >
        Count
      </button>
      <p className="mt-3 text-sm">Words: {text.trim().split(/\s+/).filter(Boolean).length}</p>
    </div>
  );
};
```

### 2. Register the metadata

`src/tools/<slug>/index.ts`:

```ts
import type { ToolConfig } from '@/utils/tools/types';

export const wordCounter: ToolConfig = {
  slug: 'word-counter',
  title: 'Word Counter',
  description: 'Count words, characters, and reading time in plain text.',
  category: 'productivity',
  tags: ['count', 'words', 'characters'],
  addedDate: '2026-07-01',
  featured: false,
  icon: '📝',
};
```

Then add it to `src/utils/tools/registry.ts`:

```ts
import { wordCounter } from '@/tools/word-counter';

export const TOOLS: Record<string, ToolConfig> = {
  [whatsappLinkGenerator.slug]: whatsappLinkGenerator,
  [wordCounter.slug]: wordCounter,
};
```

### 3. Wire the component

`src/app/tool/[slug]/page.tsx`:

```ts
const toolComponents: Record<string, ComponentType> = {
  'whatsapp-link-generator': dynamic(() =>
    import('@/tools/whatsapp-link-generator/Tool').then((m) => m.WhatsAppLinkGenerator),
  ),
  'word-counter': dynamic(() =>
    import('@/tools/word-counter/Tool').then((m) => m.WordCounter),
  ),
};
```

That's it. The new tool gets:

- A static page at `/tool/word-counter` (SSG via `generateStaticParams`)
- Title, description, OG, Twitter, canonical metadata
- A dynamic Open Graph image
- `SoftwareApplication` JSON-LD (+ `FAQPage` when `faq` is present)
- A sitemap entry
- An entry in homepage search and "Recently added"
- Related-tools links from sibling tools in the same category

## Architecture

```
src/
  app/
    layout.tsx                       # root: <html>, analytics + AdSense scripts (env-gated)
    page.tsx                         # homepage: search + featured + categories + recently added + SEO
    tool/[slug]/
      page.tsx                       # SSG dynamic route, dynamicParams=false
      opengraph-image.tsx            # ImageResponse per tool
    sitemap.ts, robots.ts, global-error.tsx
  components/
    layout/{Header,Footer,Container}.tsx
    tools/{ToolLayout,ToolHeader,ToolHero,ToolCard,ToolGrid,
           ToolSearch,ToolSEOContent,FAQSection,RelatedTools,Breadcrumbs}.tsx
    ads/{AdSlot,AdSenseScript}.tsx
    analytics/{Analytics,SentryGate}.tsx
  tools/
    whatsapp-link-generator/         # one folder per tool
  utils/
    tools/{types,categories,registry,lookup}.ts
    {seo,analytics,site}.ts
  libs/{Arcjet,Env}.ts
  styles/global.css
  proxy.ts                           # middleware: Arcjet only
```

### Key design decisions

- **Registry is keyed by slug, not array.** `Record<string, ToolConfig>` enforces unique slugs at the type level and makes lookup O(1).
- **The component map is separate from the registry.** Sitemap, search, and OG routes consume registry metadata only — they never pull tool components into their bundles. Each tool gets its own code-split chunk via `next/dynamic`.
- **`dynamicParams = false`** in `[slug]/page.tsx` means unknown slugs return 404 instead of attempting dynamic render — guarantees SSG.
- **AdSlot reserves vertical space** (default 250px) even when no AdSense client is configured, preventing CLS.
- **Analytics events are typed.** `AnalyticsEvent` union in `src/utils/analytics.ts` is the source of truth for tracked event names.
- **No `useEffect` for analytics.** Mount-time events use inline `<Script strategy="afterInteractive">`; click events call `trackEvent` from `onClick` handlers.

## Categories

Defined in `src/utils/tools/categories.ts`. To add a category, add a `CategorySlug` literal in `src/utils/tools/types.ts` and a matching `CATEGORIES` entry.

## Tools shipped

| Slug | Title | Category |
|---|---|---|
| `whatsapp-link-generator` | WhatsApp Link Generator | business |

## License

MIT.
