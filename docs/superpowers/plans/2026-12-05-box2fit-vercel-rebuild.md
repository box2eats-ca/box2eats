# Box2Fit Vercel Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the box2fit.com gym/classes/membership/forms site as a Next.js app on Vercel, dropping Shopify and its paid apps, keeping JotForm and Arketa as embeds.

**Architecture:** Next.js App Router, statically generated marketing pages built from local content/data files. A small shared component kit renders every page. The two live integrations (JotForm forms, Arketa on-demand/membership) are wrapped in an `EmbedFrame`. Real copy/images are pulled from the live Shopify site with Playwright during the content task, not authored as placeholder.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Playwright (route smoke tests, already configured), Vercel (deploy).

**Spec:** `docs/superpowers/specs/2026-12-05-box2fit-vercel-rebuild-design.md`

## Global Constraints
- No store/cart/checkout/accounts; no Shopify Storefront API; no CMS. (spec)
- Do not modify or depend on the existing Base44 `src/` box2eats app. New app lives in its own directory (`web/`). (spec)
- Preserve real page copy/images from the live site — no lorem placeholder in shipped pages. (spec)
- Keep JotForm (`form.jotform.com/212646182016248`, `…212646719362258`) and Arketa (`app.arketa.co/iframe/box2fitcom/videos?showFeatured=true`, `app.arketa.co/scripts/embed.js`, checkout `app.arketa.co/box2fitcom/pricing/checkout/LEd8fbBNzE5imrY7MldM`) embeds unchanged. (spec)
- `box2fit.com` DNS is cut over only at launch, never during the build. (spec)

## Review Focus
- **Mobile nav:** hamburger drawer opens/closes and links work at <768px — the old Buddha menu was the mobile menu; its loss must not strand mobile users. (Task 2)
- **Embed load failure:** if JotForm/Arketa fails or is slow, the page still renders with a visible fallback/link, not a blank box. (Task 6)
- **Missing assets:** a page whose live image failed to download must not ship a broken `<img>`; build should surface it. (Task 4)
- **Unknown routes:** any old Shopify URL not rebuilt (e.g. `/collections/*`) resolves to the custom 404, not a server error. (Task 1)
- **Contact submit failure:** a failed contact-form send shows the user an error and does not silently drop the lead. (Task 7)

---

### Task 1: Scaffold Next.js app + base layout, running on localhost

**Files:**
- Create: `web/` (Next.js App Router app, TypeScript, Tailwind)
- Create: `web/app/layout.tsx`, `web/app/page.tsx` (temp), `web/app/not-found.tsx`
- Modify: root `vercel.json` (point Vercel at `web/`)
- Test: `web/tests/smoke.spec.ts`

**Interfaces:**
- Produces: dev server on `http://localhost:3000`; `RootLayout` wrapping all pages; a custom 404.

- [ ] **Step 1:** Write failing Playwright test: `GET /` returns 200 and body contains a known string; `GET /collections/apparel` renders the custom 404 ("not found" marker).
- [ ] **Step 2:** Run it — expect FAIL (no server/app yet).
- [ ] **Step 3:** `create-next-app` in `web/` (App Router, TS, Tailwind, no src dir conflict). Add `RootLayout` and a minimal `not-found.tsx` with a marker. Set `vercel.json` root/`rootDirectory` to `web`.
- [ ] **Step 4:** Run `npm run dev` in `web/`; run the Playwright test against `localhost:3000` — expect PASS.
- [ ] **Step 5:** `npm run build` in `web/` — expect clean build. Commit.

---

### Task 2: Global chrome — Header, desktop nav, mobile drawer, Footer

**Files:**
- Create: `web/components/Header.tsx`, `Nav.tsx`, `MobileDrawer.tsx`, `Footer.tsx`
- Create: `web/content/nav.ts` (link structure reconstructed from the live Buddha menu + footer menu)
- Modify: `web/app/layout.tsx` (mount Header/Footer)
- Test: `web/tests/nav.spec.ts`

**Interfaces:**
- Consumes: `RootLayout` (Task 1).
- Produces: `<Header/>`, `<Footer/>`, `nav` data `{ label, href, children? }[]`.

- [ ] **Step 1:** Write failing test: desktop viewport shows top-level nav links; at 375px the drawer is hidden until the hamburger is clicked, then links are visible and a click navigates.
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Capture the live header/mobile menu structure with Playwright; encode into `nav.ts`. Implement Header/Nav/MobileDrawer/Footer with Tailwind; mount in layout.
- [ ] **Step 4:** Run test — expect PASS.
- [ ] **Step 5:** Build clean. Commit.

---

### Task 3: Reusable page building blocks

**Files:**
- Create: `web/components/Hero.tsx`, `VideoBackground.tsx`, `FaqAccordion.tsx`, `ClassCard.tsx`, `PricingCTA.tsx`, `EmbedFrame.tsx`, `Section.tsx`
- Test: `web/tests/components.spec.ts`

**Interfaces:**
- Produces:
  - `EmbedFrame({ src, title, type: 'iframe'|'script', scriptSrc?, fallbackHref })`
  - `VideoBackground({ src, poster, children })`
  - `FaqAccordion({ items: {q,a}[] })`
  - `Hero`, `ClassCard`, `PricingCTA`, `Section` (presentational, typed props)

- [ ] **Step 1:** Write failing test: `EmbedFrame` renders an iframe with the given `src` and a visible fallback link to `fallbackHref`; `FaqAccordion` toggles an item open/closed on click.
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Implement the components. `EmbedFrame` lazy-loads and always renders the fallback link.
- [ ] **Step 4:** Run test — expect PASS.
- [ ] **Step 5:** Build clean. Commit.

---

### Task 4: Content pipeline — pull real copy/images from the live site

**Files:**
- Create: `web/content/pages/*.ts` (one data file per page: heading, sections, copy, image refs)
- Create: `web/public/img/...` (downloaded live assets)
- Create: `scripts/scrape-live.mjs` (Playwright: for each live URL, extract text + image URLs, download images)
- Test: `web/tests/content.spec.ts`

**Interfaces:**
- Consumes: live site URLs.
- Produces: typed `PageContent` objects imported by the page tasks; local assets under `/img`.

- [ ] **Step 1:** Write failing test: `home` content object exists, has a non-empty `heading`, and every referenced image path exists on disk under `web/public`.
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Script the Playwright scrape for all in-scope URLs; save copy into `content/pages/*.ts` and images into `/public/img`. Define the `PageContent` type.
- [ ] **Step 4:** Run test — expect PASS (fails loudly on any missing asset — Review Focus: missing assets).
- [ ] **Step 5:** Commit (content + assets).

---

### Task 5: Content/marketing pages (template-driven)

**Files:**
- Create routes under `web/app/`: `page.tsx` (home), `classes/`, `classes/[slug]/` (single class), `fitness-boxing/`, `kids-boxing/`, `youth-program/`, `technical-training/`, `personal-training/`, `beast-camp/`, `she-hits/`, `punch-out-parkinsons/`, `our-schedule/`, `box-2-eats/`
- Test: `web/tests/pages.spec.ts`

**Interfaces:**
- Consumes: component kit (Task 3), content objects (Task 4), nav (Task 2).

- [ ] **Step 1:** Write failing test: each route returns 200 and renders its real `heading` from the content object.
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Build each page by composing `Hero`/`Section`/`ClassCard`/`PricingCTA` from its content object. Our-Schedule uses the live timetable images.
- [ ] **Step 4:** Run test — expect PASS.
- [ ] **Step 5:** Build clean. Commit.

---

### Task 6: Integration pages — Forms (JotForm) + On-Demand/Online (Arketa)

**Files:**
- Create: `web/app/forms/page.tsx` (tabbed Waiver + Cancellation JotForms), `web/app/online/page.tsx` (Arketa video + membership checkout + YouTube bg)
- Test: `web/tests/embeds.spec.ts`

**Interfaces:**
- Consumes: `EmbedFrame`, `VideoBackground` (Task 3).

- [ ] **Step 1:** Write failing test: `/forms` renders two tabs; switching tab shows the second JotForm iframe (src contains `form.jotform.com`). `/online` renders the Arketa iframe (`app.arketa.co`) and a visible membership CTA linking to the Arketa checkout; each embed has a fallback link (Review Focus: embed failure).
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Build both pages with `EmbedFrame`; tabbed JotForms; Arketa `embed.js` + iframe; YouTube background via `VideoBackground`.
- [ ] **Step 4:** Run test — expect PASS.
- [ ] **Step 5:** Build clean. Commit.

---

### Task 7: Contact page + submit handler

**Files:**
- Create: `web/app/contact/page.tsx`, `web/app/api/contact/route.ts` (email-on-submit; GHL wiring left as a flagged TODO per spec)
- Test: `web/tests/contact.spec.ts`

**Interfaces:**
- Consumes: component kit.
- Produces: `POST /api/contact` → `{ ok: boolean }`.

- [ ] **Step 1:** Write failing test: submitting the form with valid fields shows a success state; a server failure shows an error message and does not clear the form (Review Focus: submit failure).
- [ ] **Step 2:** Run — expect FAIL.
- [ ] **Step 3:** Build the form + `POST /api/contact` (send email; return `{ok}`). Client shows success/error.
- [ ] **Step 4:** Run test — expect PASS.
- [ ] **Step 5:** Build clean. Commit.

---

### Task 8: Production build + Vercel deploy config

**Files:**
- Modify: `web/next.config.*`, `vercel.json`
- Create: `web/README.md` (run/deploy notes)
- Test: full `npm run build` + full Playwright suite

- [ ] **Step 1:** Run full Playwright suite against a local production build (`next build && next start`) — expect all PASS.
- [ ] **Step 2:** Configure Vercel project settings (root dir `web`, framework Next.js). Do **not** change DNS.
- [ ] **Step 3:** Deploy a Vercel preview; verify the preview URL renders home + forms + online.
- [ ] **Step 4:** Commit. Report preview URL; DNS cutover stays a separate, owner-approved step.
