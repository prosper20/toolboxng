# Adding a tool

ToolboxNG is designed so that adding a new tool requires only **three touchpoints**. The architecture handles routing, metadata, OG image generation, sitemap, JSON-LD, search, and "related tools" for you.

## The three touchpoints

1. **Create the component files** in `src/tools/<slug>/`
2. **Register the metadata** in `src/utils/tools/registry.ts`
3. **Wire the component** in `src/app/tool/[slug]/page.tsx`

Each section below shows the full pattern.

## 1. Create the component files

A tool folder looks like this:

```
src/tools/<slug>/
  Tool.tsx          # required — the interactive widget
  index.ts          # required — exports the ToolConfig
  seo.tsx           # optional — long-form SEO body
  faq.ts            # optional — FAQ items
  countries.ts      # optional — tool-local helpers
```

Slug rules:
- Lowercase, kebab-case (`whatsapp-link-generator`, not `WhatsappLinkGenerator`)
- Must match the folder name AND the `slug` field in the ToolConfig

### `Tool.tsx`

```tsx
'use client';

import { useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'word-counter';

export const WordCounter = () => {
  const [text, setText] = useState('');
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <label htmlFor="wc-text" className="mb-2 block text-[13px] font-medium text-ink">
        Paste your text
      </label>
      <textarea
        id="wc-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink shadow-soft transition-all placeholder:text-ink-4 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
      />
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            trackEvent('tool_used', { slug: SLUG });
            void navigator.clipboard?.writeText(String(words));
          }}
          className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all hover:bg-brand-strong hover:shadow-card-hover"
        >
          Copy count
        </button>
      </div>
      <p className="mt-4 text-[15px] text-ink-2">
        <strong className="font-semibold text-ink">{words}</strong> words
      </p>
    </div>
  );
};
```

Rules from `AGENTS.md` to follow:
- **Named export** only (no `export default`). The dynamic-import map handles the wrapping.
- `'use client'` directive on the file.
- No `useEffect`, `useMemo`, or `useCallback` — the React Compiler handles memoization.
- Single `props` param with inline type, accessed as `props.foo` (never destructured).
- Tailwind utility classes using the design tokens — see [architecture.md](./architecture.md#design-tokens).
- Fire `trackEvent` from `onClick` handlers for `tool_used`, `copy_clicked`, `share_clicked` events.

### `faq.ts` (optional)

```ts
import type { FaqItem } from '@/utils/tools/types';

export const faq: FaqItem[] = [
  {
    q: 'Does this count characters with spaces?',
    a: 'Words only. Characters tool coming soon.',
  },
];
```

The `faq` const is consumed by both `FAQSection` (rendered on the page) and `buildFaqJsonLd` (FAQPage JSON-LD). Same source of truth.

### `seo.tsx` (optional)

Named-export React component rendering the long-form body that sits below the interactive tool.

```tsx
export const SeoContent = () => (
  <>
    <p>The word counter helps you stay inside platform character limits…</p>
    <h3>When to use it</h3>
    <ul>
      <li>Tweets, threads, captions</li>
      <li>SEO meta descriptions</li>
    </ul>
  </>
);
```

The wrapping `<ToolSEOContent>` component handles the heading and prose typography — your component only returns the inner content.

### `index.ts`

```ts
import type { ToolConfig } from '@/utils/tools/types';
import { faq } from './faq';

export const wordCounter: ToolConfig = {
  slug: 'word-counter',
  title: 'Word Counter',
  description: 'Count words, characters, and reading time in plain text.',
  category: 'productivity',
  tags: ['count', 'words', 'characters', 'reading time'],
  addedDate: '2026-07-01',         // ISO date — drives Recently Added sort
  featured: false,                  // set true to surface on the homepage
  keywords: ['word count', 'character count'],
  icon: '📝',                       // emoji or single character
  faq,
  jsonLdType: 'WebApplication',     // 'SoftwareApplication' for installable, 'WebApplication' for browser-only
};
```

See `src/utils/tools/types.ts` for the full `ToolConfig` shape.

## 2. Register the metadata

Add the config import and entry to `src/utils/tools/registry.ts`:

```ts
import { whatsappLinkGenerator } from '@/tools/whatsapp-link-generator';
import { wordCounter } from '@/tools/word-counter';

export const TOOLS: Record<string, ToolConfig> = {
  [whatsappLinkGenerator.slug]: whatsappLinkGenerator,
  [wordCounter.slug]: wordCounter,
};
```

The registry is **keyed by slug**, which makes uniqueness a type-system invariant (you can't have two entries with the same slug). `ALL_TOOLS = Object.values(TOOLS)` is exported for iteration (sitemap, search, etc.).

## 3. Wire the component

In `src/app/tool/[slug]/page.tsx`, add a line to the `toolComponents` map:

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

If your tool ships an SEO component, also add it to `toolSeoContent`:

```ts
import { SeoContent as WordCounterSeo } from '@/tools/word-counter/seo';

const toolSeoContent: Record<string, ComponentType> = {
  'whatsapp-link-generator': WhatsAppSeo,
  'word-counter': WordCounterSeo,
};
```

`next/dynamic` code-splits each tool into its own chunk, so the homepage doesn't ship every tool's JS.

## What you get for free

Once those three steps are done, the new tool automatically gets:

- A static page at `/tool/<slug>` (SSG via `generateStaticParams`, `dynamicParams = false`)
- Full metadata (title, description, OG, Twitter, canonical) via `buildToolMetadata`
- A dynamic Open Graph image at `/tool/<slug>/opengraph-image`
- `SoftwareApplication` (or `WebApplication`) JSON-LD
- `FAQPage` JSON-LD when `faq` is set
- A sitemap entry — driven by `ALL_TOOLS`, no manual sitemap edit needed
- Inclusion in homepage search results (live, fuzzy match across title, description, tags, keywords)
- Inclusion in "Recently added" (sorted by `addedDate` desc)
- Inclusion in "Featured tools" if `featured: true`
- "Related tools" links from sibling tools in the same category
- Both vertical ad rails on desktop tool pages and all three horizontal ad slots in the tool page chrome

## Categories

If your tool fits an existing category, just set `category: '<slug>'`. Existing categories live in `src/utils/tools/categories.ts`.

To add a new category:

1. Add the literal to `CategorySlug` in `src/utils/tools/types.ts`:
   ```ts
   export type CategorySlug = 'business' | 'productivity' | … | 'finance';
   ```
2. Add the entry in `src/utils/tools/categories.ts`:
   ```ts
   finance: {
     slug: 'finance',
     label: 'Finance',
     description: 'Money tools — invoices, conversions, calculators.',
     icon: '💰',
     order: 7,
   },
   ```

The homepage's "Browse by category" section auto-includes the new category — no further changes.

## Verifying

After adding a tool, run:

```bash
npm run check:types
npm run check:deps
npm run build
```

Then in dev:

```bash
npm run dev
# visit http://localhost:3000/tool/<your-slug>
# visit http://localhost:3000/tool/<your-slug>/opengraph-image
# visit http://localhost:3000/sitemap.xml — confirm your slug appears
```

Optional: paste the live tool URL into Google's [Rich Results Test](https://search.google.com/test/rich-results) to validate the JSON-LD.

## Common patterns

### Tracking copy/share actions

```ts
onClick={async () => {
  trackEvent('copy_clicked', { slug: SLUG });
  await navigator.clipboard?.writeText(value);
}}
```

Allowed event names are the `AnalyticsEvent` union in `src/utils/analytics.ts`. Add a new name there before firing it.

### Heavy dependencies

If your tool needs a large library (e.g. an image library, a PDF parser), import it **inside** `Tool.tsx`. The dynamic import in the component map ensures that library only loads when a user actually visits the tool's page.

### Reading the user's clipboard

Always check `navigator.clipboard` exists — it's gated by HTTPS and isn't available everywhere.

```ts
if (typeof navigator !== 'undefined' && navigator.clipboard) {
  await navigator.clipboard.writeText(value);
}
```

### Sharing via the native share sheet

```ts
if (typeof navigator !== 'undefined' && navigator.share) {
  await navigator.share({ title, text, url });
} else {
  // fallback — copy the URL
  await navigator.clipboard?.writeText(url);
}
```

The WhatsApp Link Generator (`src/tools/whatsapp-link-generator/Tool.tsx`) demonstrates all of these patterns. Use it as a reference.
