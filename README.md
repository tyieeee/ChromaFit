# ChromaFit

> Pick a palette, get curated outfits matched to your colors.

A Next.js 14 (App Router) + TypeScript + Tailwind app. Deploys to Vercel out of
the box.

## Features

- **Palette Studio** — `react-colorful` picker, live HSL harmony rules
  (complementary, analogous, triadic, split-complementary, monochromatic)
- **Trending palettes** — pre-curated seasonal palettes
- **Image color extraction** — upload a photo, pull 5 dominant colors via a
  client-side canvas sampler (no server required)
- **Outfit generation** — 5 looks across Outerwear / Top / Bottoms / Shoes /
  Accessories with color-match scoring (LAB distance via `chroma-js`)
- **Live search proxy** — `/api/search-items` integrates Google Custom Search
  JSON API or SerpAPI; falls back to curated Unsplash imagery if no key is set
- **Affiliate-ready** — outbound links pass through `appendAffiliateTag`
- **Shareable** — palette encoded into URL query (`/outfits?colors=...`)
- **Persistent** — localStorage via Zustand `persist`
- **A11y** — WCAG contrast ratio + level badge per swatch
- **Responsive** — masonry-style grid on category filter, dark mode by default

## Getting started

```bash
npm install
cp .env.local.example .env.local   # optional: add Google CSE keys
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Var | Purpose |
| --- | --- |
| `GOOGLE_API_KEY` | Google Custom Search JSON API key |
| `SEARCH_ENGINE_ID` | Programmable Search Engine `cx` |
| `SERPAPI_KEY` | Optional SerpAPI fallback for Google Shopping |
| `NEXT_PUBLIC_AFFILIATE_TAG` | Optional `?tag=` appended to outbound links |

When no provider is configured, the API route still returns 200 with a curated
Unsplash fallback so the UI never breaks.

## Project structure

```
app/
  page.tsx                     # Hero + compact studio
  studio/page.tsx              # Full-screen palette builder
  outfits/page.tsx             # Generated outfit grid (reads ?colors=)
  outfits/loading.tsx
  outfits/error.tsx
  api/search-items/route.ts    # Edge runtime search proxy
components/
  palette-picker.tsx
  color-harmony.tsx
  outfit-card.tsx
  trending-palettes.tsx
  image-color-extractor.tsx
  palette-studio.tsx
  outfits-view.tsx
  site-header.tsx
  ui/button.tsx
lib/
  colors.ts                    # harmonies, contrast, distance, encoding
  mock-outfits.ts              # curated fallback data
  store.ts                     # Zustand palette store
  types.ts
  utils.ts
```

## Deploying to Vercel

1. Push to a GitHub repo.
2. Import in Vercel, accept defaults (Next.js auto-detected).
3. Add env vars under **Project → Settings → Environment Variables**.
4. Done — the API route runs on the Edge runtime.
