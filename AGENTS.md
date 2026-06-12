# AGENTS

## Principles
- Clarity and consistency over cleverness. Minimal changes. Match existing patterns.
- Keep components/functions short; break down when it improves structure.
- TypeScript everywhere; no `any` unless isolated and necessary.
- No unnecessary `try/catch`. Avoid casting; use narrowing.
- Named exports only (no default exports, except Next.js pages).
- Absolute imports via `@/` unless same directory.
- Follow existing ESLint setup; don't reformat unrelated code.
- Zod type-only: `import type * as z from 'zod';`.
- Let compiler infer return types unless annotation adds clarity.
- Options object for 3+ params, optional flags, or ambiguous args.
- Hypothesis-driven debugging: 1-3 causes, validate most likely first.

## Token efficiency
- Skip recaps unless the result is ambiguous or you need more input.

## Commands
Only these scripts: `build`, `build-local`, `lint`, `check:types`, `check:deps`. Use `npm run <script>` (Node 24+).

## Git Commits
Conventional Commits: `type: summary` without scope. The summary should be a short, specific sentence that explains what changed and where or why, not a vague phrase. Types: `feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert`. `BREAKING CHANGE:` footer when needed.

## Env
All env vars validated in `src/libs/Env.ts`; never read `process.env` directly (except inside `proxy.ts`, which intentionally avoids importing Env to keep the middleware bundle small).

## Styling
Tailwind v4 utility classes. Reuse shared components in `src/components/`. Responsive. No unnecessary classes. White background, near-black text (`text-neutral-900`), subtle borders (`border-neutral-200`). No gradients, no glassmorphism - this is a utility site, not a SaaS dashboard.

## React
- No `useMemo`/`useCallback` (React compiler handles it). Avoid `useEffect`.
- Single `props` param with inline type; access as `props.foo` (no destructuring).
- Use `React.ReactNode`, not `ReactNode`.
- Inline short event handlers; extract only when complex.

## Pages
- Default export name ends with `Page` (Next.js pages are the only files that may use default exports).
- Page props: `props: { params: Promise<{ slug: string }> }` → `await props.params`.
- Escape glob chars in shell commands for Next.js paths (e.g., `\[slug\]`).

## Adding a new tool
A tool ships with exactly three touchpoints:

1. **Create the component**: `src/tools/<slug>/Tool.tsx` - a `'use client'` named-export React component. Co-locate `seo.tsx` (named `SeoContent` component) and `faq.ts` (named `faq: FaqItem[]` const) when applicable.
2. **Register the metadata**: add a `ToolConfig` entry to `src/utils/tools/registry.ts` keyed by slug. Tool slug must equal the directory name. Pull the type from `@/utils/tools/types`.
3. **Wire the component**: add one line to the `toolComponents` map in `src/app/tool/[slug]/page.tsx` using `dynamic(() => import('@/tools/<slug>/Tool').then((m) => m.MyTool))`. Add to `toolSeoContent` when the tool has long-form SEO copy.

The registry is keyed by slug (`Record<string, ToolConfig>`), so the type system enforces uniqueness. Sitemap, search, related-tools, and OG image routes all read the registry - no extra wiring needed.

## Analytics
- Use `trackEvent(name, params)` from `@/utils/analytics`. Allowed names live in the `AnalyticsEvent` union - add a new name there before firing it.
- For mount-time events on tool pages (e.g. `tool_viewed`), prefer an inline `<Script id="..." strategy="afterInteractive">` over `useEffect`.
- Click handlers call `trackEvent` directly - no effect, no abstraction.

## SEO
- Tool pages call `buildToolMetadata(tool)` from `@/utils/seo` to produce `Metadata`. Inject JSON-LD via `buildSoftwareApplicationJsonLd(tool)` and (when FAQ exists) `buildFaqJsonLd(tool.faq)`.
- Every tool gets a dynamic OG image via `src/app/tool/[slug]/opengraph-image.tsx`. Tools may override with `ogImage` in the registry.
- Canonical URL is set by `buildToolMetadata`; no manual canonical anywhere else.
- Sitemap and robots are driven by the registry - never hand-edit them when adding a tool.

## Ads
- `AdSlot` from `@/components/ads/AdSlot` is the only way to embed an ad. Pass a `slot` id. Default placements: below tool, mid-SEO, above footer.
- AdSlot reserves space (default `min-h-[250px]`) for CLS safety, with or without an AdSense client configured.
- AdSense base script (`AdSenseScript`) lives in the root layout and no-ops when `NEXT_PUBLIC_ADSENSE_CLIENT` is unset.

## JSDoc
- Start each block with `/**` directly above the symbol.
- Short, sentence-case, present-tense description of intent.
- Order: description → `@param` → `@returns` → `@throws` (only if it can throw).
