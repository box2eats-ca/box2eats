---
name: Box2Fit
description: Shared design source of truth for the Box2Fit website. Extracted from the real web/ codebase (Next.js 16, Tailwind v4). Design every page and every option against this. Nothing here is invented.
colors:
  primary: "#E11D2A"        # brand red, the only accent
  on-primary: "#FFFFFF"
  background: "#000000"      # dark sections, hero, header, footer
  surface: "#0A0A0A"         # near-black (dark-mode root)
  surface-container: "#111111"
  on-background: "#FFFFFF"
  on-surface: "#FFFFFF"
  light-background: "#FFFFFF" # alternating light sections
  on-light: "#171717"        # near-black text on light
  muted-light: "#F3F3F3"
typography:
  display:
    fontFamily: "Oswald, var(--font-geist-sans), sans-serif"
    character: "Condensed, athletic grotesque. Headings and nav. Usually font-black (900), uppercase, tracking-tight."
  body:
    fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif"
    character: "Geist Sans for running text (loaded via next/font, which supplies metric-matched fallbacks so the swap does not shift layout). Arial/Helvetica are fallbacks only."
  mono:
    fontFamily: "var(--font-geist-mono)"
spacing:
  unit: "4px"               # Tailwind default 0.25rem step
  container: "max-w-7xl (80rem / 1280px), mx-auto, px-5 (px-6 in footer)"
  section: "py-16 sm:py-20"
rounded:
  DEFAULT: "0.25rem"        # `rounded` on all buttons and pills
  lg: "0.5rem"              # cards
  xl: "0.75rem"             # larger cards / media
signature: "Chamfered left corners (clip-path polygon) on the hero stat card, right side flush to the viewport edge."
rules:
  - "Brand palette is black, white and one red (#E11D2A). No second accent, no gradients as decoration."
  - "Real client photography and video only. No stock, no AI imagery. Manifest: web/content/photos.ts."
  - "Real facts only. Never invent member counts, ratings or numbers (see the stat-card note)."
  - "No em dashes in copy."
---

# Design System: Box2Fit

Box2Fit is a registered Boxing BC club with three gyms (White Rock, Langley Bypass, Cloverdale). The site has to read as an authentic boxing club that is still welcoming to beginners, parents and older adults. Stack: Next.js 16 App Router, React 19, Tailwind CSS v4 (`@theme` in `app/globals.css`, no `tailwind.config`). Values below are pulled from the real components; where the code and a token disagree, the note says so rather than papering over it.

## 1. Visual Theme & Atmosphere

The site is dark, high-contrast and kinetic. Full-bleed black sections carrying real gym video and photography alternate with clean white sections, and a single saturated red (#E11D2A) does all the accent work: the nav bar, the primary buttons, the section eyebrows, the thin dividers, the "2" in the Box2Fit wordmark and the hero stat card. There is no secondary accent and no decorative gradient wash; depth comes from photography, black-to-transparent scrims over video, and one hard red shape at a time.

The voice is condensed, uppercase and declarative. Oswald headings in near-black weight set the tone ("THREE GYMS. ONE MEMBERSHIP. ONE COMMUNITY." / "REAL BOXING. REAL FITNESS. REAL COMMUNITY."), while body copy stays quiet in a plain system sans so the display type and the imagery carry the energy. The feeling to protect: athletic and confident, never intimidating. Corners are mostly sharp (a 4px radius reads almost square), and the one piece of visual signature is a chamfer, both left corners of the hero stat card cut on the diagonal while its right edge runs flush off the screen.

## 2. Color Palette & Roles

### Primary Foundation
- **Pure Black `#000000`** (`bg-black`) — hero, header, footer and every dark section ground.
- **Near-Black `#0A0A0A`** — the dark-mode root background (`--background` in dark scheme); treat as the same ground as black.
- **Container Black `#111111`** — slightly lifted dark surface used sparingly for inset blocks.
- **White `#FFFFFF`** — light-section ground and all reversed text/UI on dark.
- **Soft Light `#F3F3F3`** — occasional muted light surface.

### Accent & Interactive
- **Box2Fit Red `#E11D2A`** — THE brand color and the only accent. Primary buttons, the desktop nav bar, eyebrows, the footer top rule, the stat card, active/brand marks. Hover state is `brightness-110` (a slight lift), never a hue change.

### Typography & Text Hierarchy (on dark)
- **White `#FFFFFF`** — headlines and primary text.
- **White 95/85/80/70** (`text-white/95…/70`) — descending hierarchy: nav labels, stat labels, body copy, meta/location lines.
- **White 60/40/30/25/20/10** — muted captions, outline-button borders, dividers (`divide-white/25`), hairline rules (`border-white/10`).
On light sections the mirror set is near-black `#171717` for text and `black/70` for secondary copy.

### Functional States
Not defined in the codebase. There is no success/error/warning palette yet; do not invent one. Form validation and system states should be added deliberately and documented here when they are.

## 3. Typography Rules

### Families
- **Display / headings / nav — Oswald** (`var(--font-oswald)`, applied to `h1`–`h6` and `.font-display`). Condensed, athletic. This is the brand's voice.
- **Body — Geist Sans** (`var(--font-geist-sans)`, set on `body` in `globals.css`, with Arial/Helvetica/sans-serif as fallbacks only). Loaded via `next/font/google`, which generates metric-matched fallback metrics so the font swap does not cause layout shift. Geist Mono (`--font-geist-mono`) is available for monospaced numerals/code.

### Hierarchy & Weights
- **Hero H1** — `text-4xl` → `sm:text-6xl` → `lg:text-7xl`, `font-black`, `uppercase`, `leading-[0.95]`, `tracking-tight`.
- **Section H2** — `text-3xl sm:text-4xl`, `font-black`, `uppercase`, `tracking-tight`.
- **Eyebrow** — `text-sm`, `font-bold`, `uppercase`, `tracking-widest`, color red. Always sits above an H2.
- **Lead / supporting** — `uppercase`, `font-bold`, `tracking-wide` for punchy sub-headlines; plain `text-base leading-relaxed text-white/80` (or `black/70`) for paragraphs.
- **Stat numerals** — `text-2xl sm:text-3xl lg:text-4xl`, `font-black`, `leading-none`, `tracking-tight`. Note: these currently render in the body sans (they are `div`s, not headings), which is why switching them to Oswald is on the table for the redesign.
- **Micro-labels** — `text-[11px] font-semibold uppercase tracking-widest`, white/85.

### Spacing Principles
Headings run tight (`tracking-tight`, `leading-[0.95]`) for an athletic, stacked look. Uppercase labels open up (`tracking-wide` to `tracking-widest`) so small caps stay legible. Body copy relaxes (`leading-relaxed`). Uppercase is the default for headings, buttons, eyebrows, nav and labels; sentence case is reserved for running body paragraphs.

## 4. Component Stylings

### Buttons
Small, near-square radius (`rounded`, 4px). All buttons are `text-sm font-bold uppercase tracking-wide` with `transition`.
- **Primary (red):** `backgroundColor:#E11D2A`, white text, `hover:brightness-110`. Padding `px-8 py-3` (hero), `px-5 py-2` (header), `px-7 py-3` (sections).
- **Outline (ghost on dark):** `border border-white/40` (also /30, /60), white text, `hover:bg-white/10`.
- **Solid dark on light:** `bg-black … hover:bg-neutral-800`.
- **Inverse (white on dark):** `rounded-lg bg-white px-7 py-4 text-base/lg text-black hover:bg-white/90` (used for high-emphasis CTAs like the free-class panel).

### Cards & the Stat Card (signature)
- Program and content cards use `rounded-lg` / `rounded-xl`, dark surfaces, hairline `border-white/10`, full-bleed photos with a bottom-up black scrim for legible overlaid text.
- **Hero stat card** is the signature element: one red block flush to the right viewport edge, both LEFT corners chamfered with `clip-path: polygon(<cut>px 0, 100% 0, 100% 100%, <cut>px 100%, 0 calc(100% - <cut>px), 0 <cut>px)` where `cut` is 28px (desktop, vertical stack) or 22px (mobile, horizontal row). Three real stats (3 / GYMS, $0 / FIRST CLASS, 10+ / YEARS) separated by `divide-white/25` hairlines. This chamfer is the design's one bespoke move; reuse the cut-corner geometry elsewhere sparingly and deliberately.

### Navigation
Two tiers, `sticky top-0 z-50`:
1. **Black top bar** — logo left (`/brand/box2fit-logo.png`, h-9 → h-11), phone number + red "Book Your Free Class" button right (desktop), hamburger (mobile).
2. **Red nav bar** (desktop `lg+`) — centered Oswald links, `uppercase tracking-wide text-[15px] font-semibold text-white/95`, dropdowns in black panels (`rounded-md border-white/10 shadow-xl`).
Mobile is a black drawer with expandable sections and the red CTA pinned at the bottom.

### Inputs & Forms
Follow the same square-ish `rounded`, dark-surface, white-text treatment. No distinct focus-ring token is defined yet; add one deliberately (a red or white ring) and document it here.

## 5. Layout Principles

### Grid & Structure
- Content container: `max-w-7xl` (1280px), `mx-auto`, `px-5` (footer `px-6`).
- Sections alternate `bg-black text-white` and `bg-white text-black` via the shared `Section` component (eyebrow + H2 + intro, left-aligned by default, optional centered).
- Hero breaks out of the container: the stat card is absolutely positioned flush to the right viewport edge; the section is `overflow-hidden` to guard scroll.

### Whitespace Strategy
4px base step (Tailwind). Section rhythm `py-16 sm:py-20`. Generous gaps between heading blocks (`mb-10`, `mt-8`), tight within stat/label pairs (`mt-1.5`).

### Alignment & Visual Balance
Left-aligned headline blocks are the default; the hero balances a left headline against the right-flush red stat card. Centered layouts are opt-in. Photography carries the right/background weight while type anchors the left.

### Responsive Behavior & Touch
Mobile-first; `lg` (1024px) is the main desktop switch (nav expands, stat card moves from a row under the buttons to a vertical card flush right). Buttons are `py-3`+ (44px-class touch targets). The hero is `min-h-[72vh]` → `lg:min-h-[86vh]`.

## 6. Notes for Generating On-System Work

### Language to use
Dark, athletic, high-contrast, confident but welcoming. "One hard red shape at a time." Condensed uppercase Oswald headlines over real gym footage, quiet sans body. Sharp corners, with the one chamfer as the signature.

### Color references
Box2Fit Red `#E11D2A` (only accent) · Black `#000000` / `#0A0A0A` ground · White `#FFFFFF` · near-black text `#171717` on light.

### Brand assets
Logo `/brand/box2fit-logo.png`. Hero video `/video/hero.mp4` (poster `/img/home/00.png`, the red-on-black barbed-wire graphic). Real photos under `web/public/programs`, `web/public/photos`, `web/public/img`; manifest `web/content/photos.ts`. Footer states "Registered with Boxing BC"; use of the Boxing BC logo (`/brand/boxingbc-logo-white.png`) was confirmed as permitted on 2026-12-06.

### Hard rules (repeat for every page and every design option)
- Black / white / red `#E11D2A` only. One accent. No decorative gradients.
- Real client photography and video only. No stock, no AI imagery. Approved exceptions (user-requested, nav/home only): the Programs mega-menu uses AI illustrations in `/photos/nav/` (keyed by `NAV_CARD_IMAGES`), and the home free-class section uses an AI heavy-bag image `/photos/fighter/heavy-bag.webp` (hung from the top and slowly swinging). AI barbed-wire hero art, user-requested 2026-12-06: eighteen page heroes (`/classes`, `/memberships`, `/contact`, `/forms`, `/about`, `/punch-out-parkinsons`, `/competitive-boxing`, `/locations`, the three gym detail pages `/locations/white-rock`, `/locations/langley-bypass`, `/locations/cloverdale`, and the seven program pages `/fitness-boxing`, `/kids-boxing`, `/youth-program`, `/technical-boxing`, `/she-hits`, `/beast-camp`, `/personal-training`) use decorative wire in `/photos/heroes/wire-*.webp`, framing the headline from the sides. The three gym detail pages use their own wire art (`wire-white-rock.webp`, `wire-langley-bypass.webp`, `wire-cloverdale.webp`, mapped via the `heroArt` field in `content/locations.ts`). The seven program pages each pass their own wire art (`wire-fitness-boxing.webp`, `wire-kids-boxing.webp`, `wire-youth-program.webp`, `wire-technical-boxing.webp`, `wire-she-hits.webp`, `wire-beast-camp.webp`, `wire-personal-training.webp`, each a red-on-black subject such as wire-wrapped heavy bags, ropes or chains) via the `heroArt` prop on the page. Their What To Expect intro photo is a curated real photo (PHOTOS / PROGRAM_CARD_IMAGES), never `content.images[0]`, whose first two entries are the barbed-wire plate. Two more full-template pages carry their own user-requested art via the same `heroArt` prop: `/box2eats` uses `art-box2eats.webp` (exploding fruit, vegetables and healthy-meal elements framing an empty centre) and `/online` uses `wire-online.webp` (barbed wire braided with glowing red fibre-optic strands). Box2Eats intro and gallery use the page's own real food photos (the darkened `/img/box2eats/00.jpg` hero plate filtered out); /online has no usable real photo (its only image is a device-mockup marketing graphic), so it shows no intro photo or gallery. One more user-requested AI background, `/photos/competitive/boxing-bc-ring-bg.webp` (an empty boxing ring under a spotlight), sits behind the real Boxing BC logo in the affiliation section of `/competitive-boxing`. The rest of the site keeps real photos.
- Real facts only. Never invent member counts, ratings or numbers.
- Oswald uppercase display, Geist Sans body. No em dashes.
- `web/` is owned by the website build; design explorations live outside it.
