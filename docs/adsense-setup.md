# Google AdSense Setup Guide

How to activate real Google ads on this site. The code is already wired — this
guide is the operational checklist plus the env vars you need.

## TL;DR — does it scale to new tools?

**Yes, automatically.** Ads are placed by **shared** components, not per tool:

- `homepage-bottom` → rendered once on the homepage (`src/app/page.tsx`).
- `tool-rail-left`, `tool-rail-right`, `tool-below`, `seo-mid`, `above-footer`
  → rendered by the shared `ToolLayout` + `tool/[slug]/page.tsx` that **every**
  tool flows through.

When you add a new tool (component + registry entry + one line in
`toolComponents`, per `AGENTS.md`), it inherits `ToolLayout` and therefore
inherits all 5 tool ad slots with **zero extra ad wiring**. You reuse the same
6 ad-unit IDs across every tool — AdSense fully supports reusing one responsive
ad unit across many pages, so you never create new units per tool. Set it up
once now, and every future tool ships with ads on day one.

## How the integration is structured

| Piece | File | Role |
|---|---|---|
| Base script | `src/components/ads/AdSenseScript.tsx` | Loads Google's `adsbygoogle.js` in the root layout. No-ops when the env var is unset. |
| Ad placement | `src/components/ads/AdSlot.tsx` | Renders one `<ins class="adsbygoogle">`. Shows a placeholder until both the publisher ID **and** the slot's numeric ID exist. |
| Slot → ID map | `src/utils/ads/slots.ts` | `AD_SLOTS`: maps each placement key to its numeric ad-unit ID. **This is the only file you edit after approval.** |
| ads.txt | `src/app/ads.txt/route.ts` | Serves `/ads.txt` from the publisher ID. 404 when unset. |
| Publisher ID | `src/libs/Env.ts` | Validates `NEXT_PUBLIC_ADSENSE_CLIENT` (must start with `ca-pub-`). |

The 6 placement keys: `homepage-bottom`, `tool-rail-left`, `tool-rail-right`,
`tool-below`, `seo-mid`, `above-footer`.

## Environment variables

Set in `.env.local` (local) and in your production host (e.g. Vercel) — **never**
commit real values to `.env`.

| Variable | Value | Where |
|---|---|---|
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-XXXXXXXXXXXXXXXX` (your AdSense publisher ID) | `.env.local` + production host |
| `NEXT_PUBLIC_SITE_URL` | `https://toolboxng.site` (already set for prod) | production host |

There are **no** per-slot env vars — numeric ad-unit IDs live in
`src/utils/ads/slots.ts`.

## Step-by-step (fresh / not-yet-approved account)

1. **Deploy this build** with `NEXT_PUBLIC_ADSENSE_CLIENT` set in your host.
   Once set: the base script loads, the preconnect hint activates, and
   `/ads.txt` serves your publisher line. Slots still render the dev
   placeholder (numeric IDs are empty) — that's expected and fine for review.

2. **Create / sign in** to AdSense at <https://adsense.google.com> and add your
   site (`toolboxng.site`). Copy your publisher ID (`ca-pub-...`) — that's the
   value for `NEXT_PUBLIC_ADSENSE_CLIENT` in step 1.

3. **Verify ads.txt**: open <https://toolboxng.site/ads.txt>. It should show:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
   AdSense's "Sites" page should detect it within a day or two.

4. **Wait for approval.** Google reviews the live site (typically days to a
   couple of weeks). The base script being present is what they crawl — no
   action needed from you during this window.

5. **After approval, create 6 ad units** in AdSense →
   *Ads → By ad unit → Display ads*. Name each to match a placement key:
   - `tool-rail-left`, `tool-rail-right` → **Vertical / skyscraper** (they're 600px tall rails)
   - `homepage-bottom`, `tool-below`, `seo-mid`, `above-footer` → **Responsive / auto**

   Each created unit gives you a numeric `data-ad-slot` value.

6. **Fill in `src/utils/ads/slots.ts`** with those 6 numbers, commit, and
   deploy. Real ads now render in every slot — on the homepage, on the current
   tool, and on every tool you add later.

## Adding tools later

Nothing ad-specific to do. Follow the normal "Adding a new tool" steps in
`AGENTS.md`. The shared `ToolLayout` carries the 5 tool ad slots into every new
tool automatically.

## Local verification

- `npm run check:types` — confirms the slot keys and call sites compile.
- Env var **unset**: every `AdSlot` shows the dashed "Ad slot · …" placeholder.
- Env var **set**, slot IDs still empty: placeholders still show, no `<ins>`
  emitted, no console errors. `curl localhost:3000/ads.txt` returns the
  `google.com, pub-..., DIRECT, ...` line (404 when the env var is unset).
- After IDs are filled (set one real numeric ID to spot-check): that slot emits
  `<ins class="adsbygoogle" data-ad-slot="<number>">` plus the init script.
  Real ad fill only happens on the approved production domain — placeholders or
  blank space locally are normal.
