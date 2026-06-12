# Architecture

## Folder map

```
src/
  app/
    layout.tsx                       # root layout: analytics + AdSense scripts (env-gated), preconnects, fonts
    page.tsx                         # homepage: hero + search + featured + categories + recently added + SEO + ad
    tool/[slug]/
      page.tsx                       # SSG dynamic route, dynamicParams=false; left/right ad rails on lg+
      opengraph-image.tsx            # ImageResponse per tool, also SSG
    sitemap.ts                       # driven by ALL_TOOLS
    robots.ts
    global-error.tsx                 # lang="en", env-gated Sentry capture
  components/
    layout/{Header,Footer,Container}.tsx
    tools/
      ToolLayout.tsx                 # composes: Breadcrumbs → Header → tool → ad → SEO → mid ad → FAQ → above-footer ad → Related
      ToolHeader.tsx                 # category pill + title + description
      ToolHero.tsx                   # homepage hero only
      ToolCard.tsx                   # grid card
      ToolGrid.tsx                   # responsive ToolCard grid
      ToolSearch.tsx                 # client search input + live results
      ToolSEOContent.tsx             # wrapper for long-form prose
      FAQSection.tsx                 # native <details> FAQ
      RelatedTools.tsx               # same-category siblings, max 4
      Breadcrumbs.tsx
    ads/
      AdSlot.tsx                     # CLS-safe slot, dev placeholder when no AdSense client
      AdSenseScript.tsx              # loads adsbygoogle.js once (root)
    analytics/
      Analytics.tsx                  # GA4 + Clarity scripts, env-gated
      SentryGate.tsx                 # `isSentryEnabled()` helper
  tools/
    whatsapp-link-generator/         # one folder per tool - see ./adding-a-tool.md
  utils/
    tools/
      types.ts                       # ToolConfig, Category, FaqItem, CategorySlug
      categories.ts                  # CATEGORIES record + ALL_CATEGORIES sorted
      registry.ts                    # TOOLS record + ALL_TOOLS iterable
      lookup.ts                      # getToolBySlug, getRelated, getByCategory, getFeatured, getRecentlyAdded, searchTools
    seo.ts                           # buildToolMetadata, buildSoftwareApplicationJsonLd, buildFaqJsonLd
    analytics.ts                     # trackEvent + AnalyticsEvent union
    site.ts                          # SITE constants, getSiteUrl
  libs/
    Arcjet.ts                        # Arcjet client; only imported by proxy.ts
    Env.ts                           # validated env vars via @t3-oss/env-nextjs
  styles/global.css                  # Tailwind v4 import + @theme design tokens
  proxy.ts                           # middleware: Arcjet bot detection only, env-gated
```

## Design tokens

All design tokens live in `src/styles/global.css` inside a `@theme` block. Tailwind v4 reads `--color-*`, `--font-*`, `--shadow-*` and generates utility classes automatically.

| Token | Value | Usage |
|---|---|---|
| `--color-page` | `#fbfbfd` | Body background, header (with backdrop blur) |
| `--color-surface` | `#ffffff` | Cards, inputs |
| `--color-surface-2` | `#f5f5f7` | Read-only fields, footer tint, hover surfaces |
| `--color-ink` | `#0f172a` | Primary text - deep navy |
| `--color-ink-2` | `#334155` | Long-form prose body |
| `--color-ink-3` | `#64748b` | Secondary text, captions |
| `--color-ink-4` | `#94a3b8` | Tertiary text, placeholders, icons |
| `--color-line` | `rgba(15, 23, 42, 0.07)` | Default border - near-invisible |
| `--color-line-strong` | `rgba(15, 23, 42, 0.12)` | Hover border |
| `--color-brand` | `#22c55e` | Emerald accent |
| `--color-brand-strong` | `#16a34a` | Primary CTA hover, links in prose |
| `--color-brand-soft` | `rgba(34, 197, 94, 0.08)` | Pill backgrounds, focus rings, selection |
| `--shadow-soft` | very ambient | Resting elevation on cards/buttons |
| `--shadow-card` | ambient + 1px | Default card shadow |
| `--shadow-card-hover` | larger ambient | Hover elevation |

Use the generated Tailwind classes: `bg-page`, `bg-surface`, `text-ink`, `text-ink-3`, `border-line`, `bg-brand`, `shadow-card`, etc.

## The registry pattern

The catalogue of tools lives in **two** related but separate places:

### Metadata - `src/utils/tools/registry.ts`

```ts
export const TOOLS: Record<string, ToolConfig> = {
  'whatsapp-link-generator': whatsappLinkGenerator,
  // …
};
export const ALL_TOOLS: ToolConfig[] = Object.values(TOOLS);
```

Pure serializable data. Imported by:

- `src/app/sitemap.ts` (iterates `ALL_TOOLS`)
- `src/app/tool/[slug]/page.tsx` (`generateStaticParams`, `getToolBySlug`)
- `src/app/tool/[slug]/opengraph-image.tsx` (same)
- `src/utils/tools/lookup.ts` (search, related, by-category)
- `src/app/page.tsx` (featured, recent, categories)
- `src/components/tools/ToolSearch.tsx` (homepage search)

### Component map - inside `src/app/tool/[slug]/page.tsx`

```ts
const toolComponents: Record<string, ComponentType> = {
  'whatsapp-link-generator': dynamic(() =>
    import('@/tools/whatsapp-link-generator/Tool').then((m) => m.WhatsAppLinkGenerator),
  ),
};
```

This is where the actual React components live. **Kept separate** from the registry so:

- The metadata registry stays serializable and lightweight
- Sitemap and OG routes don't drag every tool component into their bundle
- Each tool gets its own code-split chunk via `next/dynamic`
- `next/dynamic` requires statically-analyzable `import('...')` calls - keeping the map literal in the route file gives the bundler exactly that

The tradeoff is two touchpoints when adding a tool (the config in the registry, the component in the map) instead of one. That's intentional - see [adding-a-tool.md](./adding-a-tool.md).

## Static generation

Tool pages are pre-rendered at build time via `generateStaticParams` + `dynamicParams = false`. Requesting an unknown slug returns 404 instead of attempting a dynamic render. This guarantees:

- 100% SSG (verified by `npm run build` route table)
- No runtime crashes on typo'd URLs
- Predictable hosting bills

The homepage, `/robots.txt`, `/sitemap.xml`, and `/_not-found` are also fully static.

## SEO pipeline

For each tool, `src/app/tool/[slug]/page.tsx` does three things:

1. **`generateMetadata`** calls `buildToolMetadata(tool)` to produce a Next.js `Metadata` object - title, description, keywords, OG, Twitter, canonical, `metadataBase`.

2. **JSON-LD scripts** are emitted inline:
   - `buildSoftwareApplicationJsonLd(tool)` → always
   - `buildFaqJsonLd(tool.faq)` → only when `faq` is set

3. **Dynamic OG image** lives at `src/app/tool/[slug]/opengraph-image.tsx`. Next.js automatically registers this as `/<route>/opengraph-image` and references it in OG tags. The image renders via `ImageResponse` (Satori) - Apple-Support-style off-white card with deep navy headline and emerald category pill.

### Sitemap

`src/app/sitemap.ts` iterates `ALL_TOOLS` and emits one entry per tool plus the homepage. Featured tools get `priority: 0.8`, others `0.6`. `lastModified` comes from each tool's `addedDate` - no manual sitemap edits when adding a tool.

### Robots

Allows everything. No `/dashboard` or other private routes to exclude (the site has none).

## Analytics

`src/utils/analytics.ts` exports a typed `trackEvent(name, params)` function. The `AnalyticsEvent` union is the source of truth for valid event names:

```ts
'tool_viewed' | 'tool_used' | 'copy_clicked' | 'share_clicked' | 'search_submitted'
```

The function checks `window.gtag?` and `window.clarity?` - both no-op if the corresponding analytics script wasn't loaded.

### No `useEffect` for tracking

Mount-time events (`tool_viewed`) use an inline `<Script id="view-..." strategy="afterInteractive">` rendered server-side in `[slug]/page.tsx`. This:

- Runs once after analytics scripts are ready
- Doesn't require a client component
- Avoids `useEffect` (per `AGENTS.md` conventions)

Click-handler events (`copy_clicked`, `share_clicked`, `tool_used`, `search_submitted`) call `trackEvent` directly from `onClick`.

## Ad placements

Four placements ship in v1:

| Slot id | Location | Format | Notes |
|---|---|---|---|
| `tool-rail-left` | Tool page, left rail on `lg+` | vertical, 600px | Sticky (`top-20`), hidden on mobile/tablet |
| `tool-rail-right` | Tool page, right rail on `lg+` | vertical, 600px | Sticky, hidden on mobile/tablet |
| `tool-below` | Tool page, below the interactive widget | auto, 250px | Renders on all breakpoints |
| `seo-mid` | Tool page, between SEO content and FAQ | auto, 250px | Renders on all breakpoints |
| `above-footer` | Tool page, below FAQ + Related, above footer | auto, 250px | Renders on all breakpoints |
| `homepage-bottom` | Homepage, after the SEO section | auto, 250px | Renders on all breakpoints |

The horizontal slots are owned by `ToolLayout`. The vertical rails are owned by `src/app/tool/[slug]/page.tsx` so they can sit outside the layout column on desktop.

### How AdSlot works

- **Wrapper div** always renders with `min-height` (default 250px, 600px on rails) → CLS-safe regardless of whether AdSense fills.
- **When `NEXT_PUBLIC_ADSENSE_CLIENT` is set**: renders the `<ins class="adsbygoogle">` element. A deferred `<Script strategy="lazyOnload">` calls the AdSense push.
- **When unset (dev / preview without AdSense)**: renders a dashed-border placeholder showing the slot id, useful for layout debugging.

The base AdSense script (`AdSenseScript`) loads once in the root layout, also env-gated.

## Tool page layout on desktop

```
┌───────────┬─────────────────────────┬───────────┐
│  Vertical │   Breadcrumbs           │  Vertical │
│   ad      │   Header                │   ad      │
│  (sticky) │   Interactive widget    │  (sticky) │
│   600px   │   ─────────────────────│   600px   │
│           │   AdSlot (tool-below)   │           │
│           │   SEO content           │           │
│           │   AdSlot (seo-mid)      │           │
│           │   FAQ                   │           │
│           │   Related tools         │           │
│           │   AdSlot (above-footer) │           │
└───────────┴─────────────────────────┴───────────┘
```

CSS Grid: `lg:grid-cols-[160px_minmax(0,1fr)_160px] lg:gap-8`. Below `lg:`, the grid collapses to a single column and the rails are `hidden`.

## Middleware

`src/proxy.ts` runs Arcjet bot detection. The middleware:

- Reads `process.env.ARCJET_KEY` directly (not `Env`) to avoid bloating the middleware bundle.
- Skips Arcjet entirely when the key is unset - no calls, no overhead.
- Allows search engines, preview crawlers, and uptime monitors (Arcjet's `CATEGORY:SEARCH_ENGINE`, `CATEGORY:PREVIEW`, `CATEGORY:MONITOR`).

## What's intentionally NOT here

- **No tests in v1.** Static checks (`tsc`, `ultracite`, `knip`) plus the production build cover regressions for a small static site.
- **No i18n.** The codebase shipped with `next-intl` and a `[locale]` segment; both were removed. The architecture supports re-adding i18n later via a per-locale `ToolConfig` extension.
- **No database, no auth, no API routes.** The whole site is static. Tool widgets that need server work would either run on edge functions or be reconsidered as fully client-side.
- **No Storybook.** Removed in Phase 3.
