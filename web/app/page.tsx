import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import HomeHero from "@/components/HomeHero";
import PricingStepper from "@/components/PricingStepper";
import InstagramSection from "@/components/InstagramSection";
import FaqDark from "@/components/FaqDark";
import HomeFreeClassSplit from "@/components/HomeFreeClassSplit";
import { PROGRAMS, type Program } from "@/content/programs";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";
import { FAMILY, GST_NOTE } from "@/content/pricing";
import { FAQ } from "@/content/faq";
import type { PageContent } from "@/content/types";
import homeData from "@/content/pages/home.json";

const home = homeData as PageContent;
const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "Box 2 Fit - Boxing & Fitness Club in White Rock, Langley & Cloverdale",
  description:
    "Three gyms, one membership, one community. A registered Boxing BC club with a competitive team. Boxing and fitness for all ages and levels. Your first class is free.",
};

const aboutText =
  home.blocks.find((b) => /more than a boxing gym/i.test(b.t))?.t ??
  "Box2Fit is more than a boxing gym. It is a family-driven boxing community built on passion, discipline and hard work.";

// Four featured programs for the homepage "Programs For Every Level" cards, in
// the reference 2x2 order. Every other program is one click away via /classes.
const CARD_ORDER = ["/personal-training", "/she-hits", "/kids-boxing", "/fitness-boxing"];
const programCards = CARD_ORDER.map((href) => PROGRAMS.find((p) => p.href === href)).filter(
  (p): p is (typeof PROGRAMS)[number] => Boolean(p),
);

// Mobile/tablet (below lg) swipe-row order: Youth Boxing leads, then She Hits,
// Personal Training and Fitness Boxing; Kids Boxing is kept last so nothing from
// the desktop set disappears on mobile. Desktop keeps CARD_ORDER unchanged.
const MOBILE_CARD_ORDER = [
  "/youth-program",
  "/she-hits",
  "/personal-training",
  "/fitness-boxing",
  "/kids-boxing",
];
const mobileProgramCards = MOBILE_CARD_ORDER.map((href) =>
  PROGRAMS.find((p) => p.href === href),
).filter((p): p is (typeof PROGRAMS)[number] => Boolean(p));

// Per-card crop focal points: some photos frame the subject high, so the fixed
// card height would otherwise chop a head off. Default stays centered.
const CARD_FOCAL: Record<string, string> = {
  "/fitness-boxing": "center 20%",
  "/personal-training": "center 35%",
};

// One "Programs For Every Level" photo card (chamfered corner, image, red title,
// Learn More). Shared by the mobile swipe row and the desktop 2x2 grid.
function ProgramCard({ p }: { p: Program }) {
  return (
    // Wrapper carries the shadow as a drop-shadow filter so it follows the card's
    // cut (top-left) shape instead of being clipped away by the Link's clip-path.
    // The drop-shadow filter is lg+ only: inside the mobile swipe row iOS Safari
    // repaints filtered cards slowly, leaving them blank while swiping.
    <div className="group flex flex-1 lg:transition-[filter] lg:duration-200 lg:[filter:drop-shadow(0_2px_12px_rgba(0,0,0,0.10))] lg:hover:[filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.16))]">
      <Link
        href={p.href}
        className="relative flex flex-1 flex-col overflow-hidden bg-white ring-1 ring-black/5 lg:ring-0"
        style={{ clipPath: "polygon(22px 0, 100% 0, 100% 100%, 0 100%, 0 22px)" }}
      >
        {/* next/image serves a phone-sized, lazy-loaded copy instead of the full
            original; the hidden desktop grid's copies are never fetched on mobile. */}
        <div className="relative h-44 w-full bg-neutral-200">
          {p.image && (
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, 82vw"
              className="object-cover"
              style={{ objectPosition: CARD_FOCAL[p.href] ?? "center" }}
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: RED }}>
            {p.label}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 line-clamp-2">
            {p.blurb}
          </p>
          <span
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
            style={{ color: RED }}
          >
            Learn More
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
        {/* Red bottom-right corner accent (reference). */}
        <span
          aria-hidden
          className="absolute bottom-0 right-0 h-8 w-8"
          style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
        />
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. Main video banner + free trial button */}
      <HomeHero />

      {/* 4. Boxing programs: light "Programs For Every Level" block (red panel +
          free-class prompt on the left, 2x2 photo cards on the right). */}
      <section className="border-t-4 bg-neutral-50 text-neutral-900" style={{ borderColor: RED }}>
        <div className="mx-auto max-w-7xl px-5 pb-16 sm:pb-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left: tall red panel (reaches the section top) + free-class prompt */}
            <div className="flex flex-col">
              <div
                className="flex flex-1 flex-col justify-center p-8 text-white [--cut:22px] sm:p-10 lg:[--cut:28px]"
                style={{
                  backgroundColor: RED,
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%)",
                }}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-white">
                  Train Your Way
                </p>
                <h2 className="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-4xl">
                  Programs For Every Level
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white">
                  Boxing, strength and conditioning for all levels, goals and training styles, from
                  complete beginners to competitive athletes.
                </p>
                <Link
                  href="/classes"
                  className="mt-6 inline-block self-start border-2 border-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-[#E11D2A]"
                >
                  View All Programs
                </Link>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-black uppercase tracking-tight text-neutral-900">
                  Not Sure Where To Start?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  All ages, all fitness levels, no experience necessary.
                </p>
                <Link
                  href={SITE.freeClass}
                  className="mt-4 inline-block px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:brightness-110"
                  style={{ backgroundColor: RED }}
                >
                  Book Your Free Class
                </Link>
              </div>
            </div>

            {/* Right: program cards. Below lg, a one-line horizontal swipe row
                led by Youth Boxing, with the next card peeking at the right edge
                to signal more. From lg up, the unchanged 2x2 grid (its top offset
                keeps only the red panel reaching the section top). */}
            {/* Mobile/tablet (below lg): swipe row. Bleeds to the right viewport
                edge (-mr-5) so the peek sits at the edge; the first card stays
                aligned with the section's left padding. */}
            <ul className="b2f-scroll-row -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-3 pr-5 lg:hidden">
              {mobileProgramCards.map((p) => (
                <li key={p.href} className="flex shrink-0 basis-[82%] snap-start">
                  <ProgramCard p={p} />
                </li>
              ))}
            </ul>
            {/* Desktop (lg+): unchanged 2x2 grid, same four cards and order. */}
            <div className="hidden gap-6 lg:col-span-2 lg:grid lg:grid-cols-2 lg:pt-20">
              {programCards.map((p) => (
                <ProgramCard key={p.href} p={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2 + 3. Free class split: selling points, rating slot and Boxing BC badge */}
      <HomeFreeClassSplit />

      {/* 5. Membership pricing + family discounts + calculator (light) */}
      <section id="pricing" className="scroll-mt-24 border-t border-neutral-200 bg-white text-neutral-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Simple, Transparent Pricing
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              {FAMILY.headline}
            </h2>
          </div>

          <PricingStepper />
          <p className="mt-6 text-xs text-neutral-500">{GST_NOTE}</p>
        </div>
      </section>

      {/*
        6. Scrolling Google reviews and member testimonials.
        TODO (Phase 3): render a live Google review carousel once the review
        integration is wired. No ratings, counts or testimonials are shown until
        real data is available (client guardrail).
      */}

      {/* 7. Competitive boxing team and Boxing BC registration */}
      {/* Three gym locations (sits directly above the Fight Team section) */}
      <section id="locations" className="scroll-mt-24 border-t border-white/10 bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Three Gyms, One Membership
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Our Locations</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              One membership gives you access to the full Box2Fit experience across all three gyms.
              Train wherever works for you.
            </p>
          </div>
          {/* Below sm: a one-line swipe row (same pattern as the program cards),
              bleeding to the right edge so the next gym peeks in. sm+: the
              unchanged 3-column grid. */}
          <ul className="b2f-scroll-row -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pr-5 sm:mr-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pr-0">
            {LOCATIONS.map((l) => (
              <li
                key={l.slug}
                className="flex shrink-0 basis-[82%] snap-start flex-col overflow-hidden rounded-lg border border-white/15 bg-neutral-950 text-center sm:basis-auto"
              >
                {/* Placeholder Street View exterior (see content/locations.ts) */}
                <div className="relative aspect-[5/4] w-full bg-neutral-900">
                  <Image
                    src={l.exterior}
                    alt={`${l.name} exterior`}
                    fill
                    sizes="(min-width: 640px) 33vw, 82vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
                    {l.city}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-white/75">{l.address}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm font-semibold">
                    <a
                      href={l.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline underline-offset-4 hover:text-white/70"
                    >
                      Directions
                    </a>
                    <a href={SITE.phoneHref} className="text-white underline underline-offset-4 hover:text-white/70">
                      Call
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Link
              href="/schedule"
              className="inline-block rounded border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
            >
              View Class Schedules
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Our story (short intro; full coaching team added in Phase 2) */}
      <section id="about" className="scroll-mt-24 bg-white text-neutral-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                About Box2Fit
              </p>
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">A Boxing Family</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600">{aboutText}</p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                style={{ backgroundColor: "#111111", clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px)" }}
              >
                Learn Our Story
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/photos/about/boxing-family-ring.webp"
                alt="Box2Fit coach greeting a Punch Out Parkinson's participant in the ring"
                width={535}
                height={535}
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 70vw, 100vw"
                className="h-auto w-full max-w-[535px] object-cover"
                style={{
                  clipPath:
                    "polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 12. Instagram feed (light grey, between white About and dark FAQ) */}
      <InstagramSection />

      {/* 13. FAQ (dark, two-column: red panel + accordion) */}
      <section id="faq" className="scroll-mt-24 border-t border-neutral-200" style={{ backgroundColor: "#ffffff", color: "#171717" }}>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-10">
            {/* Left: red panel, top-aligned and sticky on desktop */}
            <div
              className="flex flex-col self-start p-8 sm:p-10 lg:sticky lg:top-[136px]"
              style={{
                backgroundColor: RED,
                clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
              }}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-white/85">Good To Know</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90">
                Answers to the questions we hear most. Still not sure? Reach out and our coaches will help.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center justify-center self-start bg-white px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-neutral-900 transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px)" }}
              >
                Contact Us
              </Link>
              <Link
                href="/faq"
                className="btn-chamfer-tl mt-3 inline-flex items-center justify-center self-start border border-white px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View All FAQs
              </Link>
            </div>
            {/* Right: accordion (first 9 on the homepage; full list at /faq) */}
            <FaqDark items={FAQ.slice(0, 9)} />
          </div>
        </div>
      </section>

      {/* 14. Final free trial booking section */}
      <PricingCTA
        title="Your first class is free"
        subtitle="Book in about a minute. All ages, all levels, no experience necessary."
        primaryLabel="Book Your Free Class"
        primaryHref={SITE.freeClass}
        primaryExternal={false}
      />
    </>
  );
}
