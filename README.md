<img src="public/favicon.svg" width="64" height="64" alt="">

# SAFAR — Grand Touring Maroc

> **© 2026 Chaymae Belamkadem (CraftCode) — All rights reserved.**
> This code is shared for portfolio viewing only. Copying, reuse, modification or redistribution is not permitted without written permission — see [LICENSE](LICENSE).
> Live demo: https://safar-car-rental.netlify.app · Portfolio: https://chaymae-bela-portfolio.netlify.app


A premium car-rental experience for a **fictional** Moroccan brand, built as a portfolio showcase.

> *Safar* (سفر) — Arabic for *journey*.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

`public/_redirects` (Netlify) and `vercel.json` provide the SPA fallback so deep links such as `/fleet/porsche-911-gt3` work when deployed.

## Brand system

| | |
|---|---|
| **Name** | SAFAR — Grand Touring Maroc |
| **Mark** | Two interlaced squares forming the eight-pointed zellige star, crossed by a single terracotta horizon line — the road ahead |
| **Personality** | Quietly confident, hospitable, editorial, obsessive about detail |
| **Palette** | Nuit `#0C0B0A` · Sable `#E9DFCD` · Terre `#B5502E` · Laiton `#C9A26B` · Majorelle `#3B4FD8` (accent) |
| **Type** | Montserrat (display, UI & labels) · Open Sans (reading text) |
| **Art direction** | Golden-hour automotive photography, letterbox reveals, oversized light Montserrat headlines, hairline grids, sand/terracotta section shifts |

## What’s inside

- **Home** — preloader, letterbox-reveal hero with parallax and an integrated search, scroll-lit manifesto, sticky-showcase vehicle index, GT3 spotlight, “Why SAFAR” with hand-drawn line icons, a pinned horizontal *Discover Morocco* journal, cursor-trailing services index, auto-advancing testimonials and a cinematic final CTA.
- **Fleet** — 17 vehicles across Luxury, SUV, Sports, Premium and Economy, with search, category, brand, price range, transmission and fuel filters, availability for your dates, sorting, URL-synced state and a mobile filter drawer.
- **Vehicle details** — swipeable gallery and fullscreen lightbox, performance figures, specifications, a clickable availability calendar and a live booking panel with extras and a price breakdown.
- **Booking** — five-step flow (vehicle → itinerary → extras → driver → review) with validation, long-rental discounts, one-way and delivery fees, a confirmation screen and an `.ics` calendar download.
- **Services, About, Contact, Legal, 404** — all fully designed; the forms validate and show success states.

Respects `prefers-reduced-motion`: smooth scrolling, the preloader, pinned scroll sequences and autoplay are all turned off.

## Stack

React 18 · TypeScript · Vite 6 · React Router 7 · Framer Motion 11 · Lenis · self-hosted fonts via Fontsource. No backend: all data is mock data in `src/data`, and trip state lives in session storage.

```
src/
  components/  layout · ui · home · fleet · vehicle
  data/        vehicles, locations, destinations, services, testimonials
  lib/         pricing & availability, trip context, image CDN helpers, hooks
  pages/       one file per route
  styles/      tokens + per-area stylesheets
```

## Credits

Photography is by the photographers of [Unsplash](https://unsplash.com), served through the Unsplash CDN. Contact details, prices and reviews are fictional.
