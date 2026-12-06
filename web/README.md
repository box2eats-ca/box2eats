# Box 2 Fit — Website (Next.js, Vercel)

Rebuild of box2fit.com as a self-owned Next.js app. Replaces the Shopify theme
and its paid apps (PageFly, Buddha Mega Menu, Code Black Belt, Enorm FAQ). No
store/commerce in this phase; JotForm and Arketa are kept as embeds.

## Run locally

```bash
cd web
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

Node 22+ (see `engines`).

## Structure

- `app/` — routes (one folder per page). `app/api/contact` handles the contact form.
- `components/` — shared UI (Header, Footer, Hero, Section, ClassCard, EmbedFrame, …).
- `content/nav.ts` — menu, contact + social links, Arketa membership URL.
- `content/pages/*.json` — real copy/images scraped from the live site.
- `content/programs.ts` — program catalog used by Home + Classes.
- `public/img/<slug>/` — downloaded page images.
- `../scripts/scrape-live.mjs` — re-run to refresh content from the live site:
  `RESUME=1 PLAYWRIGHT_BROWSERS_PATH=../.playwright-browsers node ../scripts/scrape-live.mjs`

## Kept integrations (embeds, unchanged)

- **JotForm** — Waiver + Cancellation on `/forms`.
- **Arketa** — on-demand library + membership checkout on `/online`.

## Deploy to Vercel

Create a project from this repo with **Root Directory = `web`** (framework:
Next.js, auto-detected). DNS for box2fit.com is cut over only at launch.

Optional env vars for the contact form (otherwise it logs + accepts in dev):

- `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` — email the enquiry, or
- `GHL_WEBHOOK_URL` — POST the enquiry into GoHighLevel.

## Not included / follow-ups

- Store (apparel/gear), customer accounts — out of scope this phase.
- Image optimization (some hero PNGs are large) — convert to `next/image`.
- Old Shopify URL redirects (`/pages/*`, `/collections/*`).
