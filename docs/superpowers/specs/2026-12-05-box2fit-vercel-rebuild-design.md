# Box2Fit — Vercel Rebuild (Design)

**Date:** 2026-12-05
**Status:** Awaiting approval

## Intent / why
Move box2fit.com off Shopify + its stack of paid apps (PageFly, Buddha Mega
Menu, Code Black Belt, Enorm FAQ) onto a self-owned Next.js site on Vercel.
Goal: full design control, lower monthly cost, and a faster site we own and
edit directly in code.

## Scope decisions (confirmed with owner)
- **No online store in this rebuild.** Build the gym/classes/membership/forms
  marketing site only. Apparel/boxing-gear commerce can be added later as a
  separate module (Shopify-headless or Stripe) — out of scope now.
- **Content edited in code by devs.** No CMS. Page copy/images live in the repo.
- **Stack is the owner's "how" handed to the builder:** Next.js (App Router) +
  Tailwind CSS, deployed on Vercel. (Builder's call.)

## Goals
- Pixel-reasonable rebuild of the live gym/content pages as React components.
- Keep the two real third-party integrations working, unchanged, via embed:
  - **JotForm** — Waiver + Cancellation/intake forms (on the Forms page).
  - **Arketa** — on-demand video library + membership pricing/checkout
    (`app.arketa.co/box2fitcom/...`).
- Native nav (desktop + mobile) replacing the Buddha Mega Menu app.
- Native FAQ accordion + video-background hero (replacing Enorm / Code Black Belt).
- Runs on `localhost:3000`; deploys cleanly to Vercel.

## Non-goals
- No cart, checkout, product pages, or customer accounts.
- No Shopify Storefront API integration.
- No CMS.
- Not touching the separate Base44 "box2eats" food-ordering app in `src/`.
- Not migrating the Shopify blog (confirm if any posts matter — assumed no).

## Anti-goals (would make this a failure even if it "works")
- Re-introducing a dependency on a paid page-builder/menu/FAQ app.
- Breaking the JotForm or Arketa flows (those are live revenue/intake paths).
- Losing the existing content/copy — the rebuild must preserve real page text,
  pulled from the live site, not placeholder lorem.

## Current state (what exists today)
Shopify store `punch-out-parkinson`, theme "Box2Fit - New Site (Jan2026)"
(Dawn-based). Live third parties: JotForm (forms), Arketa (on-demand page only),
YouTube (bg video on on-demand page), PageFly (on-demand page is PageFly-built;
snippet site-wide), Buddha Mega Menu (header/mobile menu), Code Black Belt
(video background, site-wide), Enorm (FAQ, site-wide), Shop Pay. Loyalzoo/Clover
are in-store POS only — not on the website.

## Pages to build (from live theme templates)
Content/marketing:
- Home
- Classes · All Classes · Single Class (class detail)
- Fitness Boxing
- Kids Boxing
- Youth Program
- Technical Training
- Personal Training
- Beast Camp (+ Beast Camp 2 variant — confirm if both still needed)
- She Hits
- Punch Out Parkinson's
- Our Schedule (currently static timetable images)
- Contact (contact form → email/leads)
- Box 2 Eats (marketing page for the food offshoot)

Integration pages (keep embeds):
- Forms — JotForm Waiver + Cancellation/intake (tabbed)
- Box 2 Fit Online / On-Demand — Arketa video library + membership checkout +
  YouTube background

Global: header/nav (desktop + mobile drawer), footer, 404.

## Approaches considered
1. **Marketing site on Vercel, store stays on Shopify** — rejected for now:
   owner chose no store in this phase.
2. **Headless Shopify** — rejected for now: no store in scope.
3. **Full Next.js marketing site, no commerce (CHOSEN)** — matches the "no
   store, edit in code" decision; lightest, fastest, lowest running cost.

## How it gets built (builder's calls)
- **Framework:** Next.js App Router, TypeScript, Tailwind. Static/SSG pages.
- **Components:** small shared UI kit (Header, Nav, MobileDrawer, Footer, Hero,
  VideoBackground, FaqAccordion, ClassCard, PricingCTA, EmbedFrame).
- **Content:** real copy/images pulled from each live page via Playwright during
  implementation; stored as local content (MDX or per-page data files) + assets
  in `/public`.
- **Embeds:** JotForm and Arketa dropped in via their existing iframe/script
  snippets, wrapped in an `EmbedFrame` component.
- **Contact form:** native React form; submission target TBD (plain email via a
  Vercel function, or route leads into GoHighLevel — owner uses GHL). Flagged.
- **Nav source of truth:** reconstruct link structure from the live Buddha menu.
- **Deploy:** Vercel project; `box2fit.com` DNS cut over at launch (not before).

## Left to the builder / open flags
- Contact-form destination: email vs GoHighLevel CRM. (Default: start with email
  via a Vercel function; wire GHL when owner confirms.)
- Whether Beast Camp 2 and the Box 2 Eats page are still wanted.
- Any live blog posts worth preserving (assumed none).
- Exact design treatment — rebuild faithfully first, then polish.
