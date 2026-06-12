# Environment variables

Every variable is **optional**. ToolboxNG builds and runs with none of them set - features just disable themselves gracefully.

All public vars are validated in `src/libs/Env.ts` via `@t3-oss/env-nextjs`. Never read `process.env` directly inside `src/` - import `Env` from `@/libs/Env` instead. The two exceptions (where importing Env would bloat the middleware bundle or be circular) are `src/proxy.ts`, `src/instrumentation.ts`, and `src/instrumentation-client.ts`.

## Public - exposed to the browser

These are prefixed `NEXT_PUBLIC_` and inlined into the client bundle at build time.

### `NEXT_PUBLIC_SITE_URL`

**Required for production.** Public base URL used for canonical tags, OG URLs, sitemap entries, and JSON-LD.

| Example | When unset |
|---|---|
| `https://toolboxng.site` | Falls back to `NEXT_PUBLIC_APP_URL`, then `http://localhost:3000` |

### `NEXT_PUBLIC_APP_URL`

Legacy fallback for `NEXT_PUBLIC_SITE_URL`. Use one or the other; prefer `NEXT_PUBLIC_SITE_URL`.

### `NEXT_PUBLIC_GA_ID`

Google Analytics 4 measurement ID.

| Example | When unset |
|---|---|
| `G-XXXXXXXXXX` | No gtag script loaded, `trackEvent` is a no-op for GA4 |

Enables `gtag('event', …)` calls inside `trackEvent`.

### `NEXT_PUBLIC_CLARITY_ID`

Microsoft Clarity project ID.

| Example | When unset |
|---|---|
| `abcdef1234` | No Clarity script loaded |

Enables `clarity('event', …)` and `clarity('set', …)` inside `trackEvent`.

### `NEXT_PUBLIC_ADSENSE_CLIENT`

Google AdSense publisher ID.

| Example | When unset |
|---|---|
| `ca-pub-1234567890123456` | AdSlots render a dashed placeholder showing the slot id; no AdSense script loaded |

### `NEXT_PUBLIC_SENTRY_ENABLED`

Sentry is **opt-in**. Set this to the literal string `'true'` to enable.

| Example | When unset |
|---|---|
| `true` | Sentry never initializes, no DSN errors in console |

Requires `NEXT_PUBLIC_SENTRY_DSN` to be useful.

### `NEXT_PUBLIC_SENTRY_DSN`

Sentry DSN. Only consumed when `NEXT_PUBLIC_SENTRY_ENABLED=true`.

| Example |
|---|
| `https://abc123@oXXXX.ingest.sentry.io/XXXX` |

## Server-only - never exposed to the browser

### `ARCJET_KEY`

Arcjet API key for bot protection (in `src/proxy.ts`). Must start with `ajkey_`.

| Example | When unset |
|---|---|
| `ajkey_xxxxxxxxxxxxxxxxxxxx` | Middleware skips bot detection entirely; all traffic passes |

### `SENTRY_ORGANIZATION` · `SENTRY_PROJECT` · `SENTRY_AUTH_TOKEN`

Only used by the Sentry webpack plugin during build, when `NEXT_PUBLIC_SENTRY_ENABLED=true`. They control source-map upload.

```
SENTRY_ORGANIZATION=your-org
SENTRY_PROJECT=toolboxng
SENTRY_AUTH_TOKEN=sntrys_xxx
```

## Build-time only

### `ANALYZE`

Set to `'true'` and run `npm run build-stats` to open a bundle-size HTML report.

### `BROWSER_TO_TERMINAL_DISABLED`

Set to `'true'` to disable Next.js's browser → terminal log forwarding (dev only).

### `NEXT_TELEMETRY_DISABLED`

Set to `1` to disable Next.js anonymous telemetry. Pre-set in the bundled `.env`.

### `CI`

Auto-set by GitHub Actions. Silences Sentry source-map upload logs in CI.

## Recommended values

### `.env.local` (dev - gitignored)

Usually empty. Optionally:

```env
ARCJET_KEY=ajkey_xxxxxxxxxxxxxxxxxxxx
```

### Production (hosting provider env panel)

```env
NEXT_PUBLIC_SITE_URL=https://toolboxng.site
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_ID=xxxxxxxxxx
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
ARCJET_KEY=ajkey_xxxxxxxxxxxxxxxxxxxx
```

Add only if Sentry is desired:

```env
NEXT_PUBLIC_SENTRY_ENABLED=true
NEXT_PUBLIC_SENTRY_DSN=https://abc@sentry.io/123
SENTRY_ORGANIZATION=your-org
SENTRY_PROJECT=toolboxng
SENTRY_AUTH_TOKEN=sntrys_xxx
```

## Adding a new env var

1. Add it to the appropriate block (`server`, `client`, or `shared`) in `src/libs/Env.ts` with a Zod schema.
2. Add the corresponding line under `runtimeEnv` so Next.js can serialize it.
3. Import `Env` (not `process.env`) wherever you need it.
4. Document it in this file under the right section.
