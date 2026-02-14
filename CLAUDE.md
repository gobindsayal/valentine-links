# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint (flat config, Next.js core-web-vitals + TypeScript)
```

No test framework is configured.

## Environment Variables

Required in `.env.local`:
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — server-side payment processing
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` — client-side Razorpay checkout
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — Supabase PostgreSQL

## Architecture

**Next.js 16 App Router** with React 19, TypeScript (strict), Tailwind CSS v4.

### Route Map

| Route | Type | Purpose |
|-------|------|---------|
| `/` | Server | Landing page |
| `/create` | Client | Valentine creation form + Razorpay payment flow |
| `/preview` | Client | Theme preview/testing |
| `/v/[slug]` | Server | Public valentine display (fetches from Supabase by slug) |
| `/api/orders` | POST | Creates a Razorpay order |
| `/api/confirm` | POST | Verifies Razorpay HMAC signature, sanitizes input, generates nanoid slug, inserts into Supabase |

### Payment Flow

User submits form → `POST /api/orders` creates Razorpay order → Razorpay checkout modal → on success, `POST /api/confirm` verifies signature + saves to DB → redirect to `/v/[slug]`.

### Theme System

Five color themes defined in `src/lib/themes.ts` (rose, lavender, sunset, midnight, blush) — each specifies bg, card, text, and accent Tailwind classes. The `/v/[slug]` page renders a simple card layout using these classes.

Two interactive theme components live in `src/themes/`:
- **CatTheme** (`CatTheme.tsx` + `CatTheme.module.css`) — 3-screen envelope→letter→celebration flow
- **BearTheme** (`BearTheme.tsx` + `BearTheme.module.css`) — 2-screen question→celebration flow

These use CSS Modules for scoped styling and are client components with local state only.

New interactive themes are registered in `src/themes/index.ts` (a `THEMES` map keyed by theme name). Each theme component receives `{ to, from, message, songUrl }` props.

### Validation Constraints

Client-side (`/create`): names max 30 chars, message max 200 chars. Server-side (`/api/confirm`): names max 100, message max 2000, theme must be in `themeKeys`, song URL validated against Spotify/YouTube whitelist.

### Key Libraries

- `src/lib/supabase.ts` / `src/lib/razorpay.ts` — singleton clients
- `src/lib/sanitize.ts` — `escapeHtml()`, `validateSongUrl()` (Spotify/YouTube whitelist), `buildEmbedUrl()` (converts to embed iframes)
- `src/lib/themes.ts` — theme config objects and `themeKeys` array

### Database

Single `valentines` table: slug, recipient, sender, message, song_url, theme, razorpay IDs, amount_paise, created_at. Indexed on slug. Note: `supabase-schema.sql` is outdated (uses `valentine_pages` with different columns) — the actual table schema is defined by what `/api/confirm` inserts.

### Import Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

### Legacy Themes

The top-level `themes/` directory contains standalone prototypes (`bear-react/`, `cat-static/`) that are **not** part of the Next.js build — they're excluded in tsconfig.json.
