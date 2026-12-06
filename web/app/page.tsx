import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import HomeHero from "@/components/HomeHero";
import FamilyCalculator from "@/components/FamilyCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import HomeFreeClassSplit from "@/components/HomeFreeClassSplit";
import { PROGRAMS } from "@/content/programs";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";
import { INDIVIDUAL, FAMILY, GST_NOTE, money } from "@/content/pricing";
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
// Per-card crop focal points: some photos frame the subject high, so the fixed
// card height would otherwise chop a head off. Default stays centered.
const CARD_FOCAL: Record<string, string> = {
  "/fitness-boxing": "center 20%",
};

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

            {/* Right: 2x2 program cards (keep their top offset; only the red
                panel reaches the section top) */}
            <div className="grid gap-6 pt-10 sm:grid-cols-2 lg:col-span-2 lg:pt-20">
              {programCards.map((p) => (
                // Wrapper carries the shadow as a drop-shadow filter so it
                // follows the card's cut (top-left) shape instead of being
                // clipped away by the Link's clip-path.
                <div
                  key={p.href}
                  className="group flex transition-[filter] duration-200 [filter:drop-shadow(0_2px_12px_rgba(0,0,0,0.10))] hover:[filter:drop-shadow(0_10px_24px_rgba(0,0,0,0.16))]"
                >
                  <Link
                    href={p.href}
                    className="relative flex flex-1 flex-col overflow-hidden bg-white"
                    style={{ clipPath: "polygon(22px 0, 100% 0, 100% 100%, 0 100%, 0 22px)" }}
                  >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt=""
                    className="h-44 w-full object-cover"
                    style={{ objectPosition: CARD_FOCAL[p.href] ?? "center" }}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3
                      className="text-lg font-black uppercase tracking-tight"
                      style={{ color: RED }}
                    >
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
            <p className="mt-4 text-base leading-relaxed text-neutral-600">{FAMILY.blurb}</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Individual plan */}
            <div className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] sm:p-8">
              <h3 className="text-xl font-black uppercase tracking-tight">Individual membership</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-black tabular-nums">${INDIVIDUAL.price}</span>
                <span className="text-neutral-500">/ {INDIVIDUAL.period} {INDIVIDUAL.gstLabel}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {INDIVIDUAL.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-neutral-700">
                    <span aria-hidden className="mt-0.5 text-sm font-black" style={{ color: RED }}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={SITE.freeClass}
                  className="rounded px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
                  style={{ backgroundColor: RED }}
                >
                  Start With A Free Class
                </Link>
                <a
                  href={SITE.membershipCheckout}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-neutral-300 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition hover:bg-neutral-100"
                >
                  Join Now
                </a>
              </div>
            </div>

            {/* Family table + calculator */}
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-neutral-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Family members</th>
                      <th className="px-4 py-3 font-semibold">Monthly total</th>
                      <th className="px-4 py-3 font-semibold">Average per person</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {FAMILY.rows.map((r) => (
                      <tr key={r.members}>
                        <td className="px-4 py-3 font-semibold tabular-nums">{r.members}</td>
                        <td className="px-4 py-3 tabular-nums">${money(r.monthly)}</td>
                        <td className="px-4 py-3 tabular-nums">${money(r.perPerson)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <FamilyCalculator />
            </div>
          </div>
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
      <section id="competitive" className="scroll-mt-24 border-t border-white/10 bg-neutral-950 text-white">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            Registered with Boxing BC
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
            More Than Fitness. We Are A Boxing Club.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
            Whether you are putting on boxing gloves for the first time or preparing to step into the
            ring, Box2Fit provides the coaching, training and environment to help you develop as a
            boxer. We teach the sport of boxing and give athletes real opportunities to compete.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60">
            Members are never required to spar or compete. Boxing for fitness and recreational boxing
            stay open to everyone. Competitive participation is subject to Boxing BC registration,
            eligibility and coaching requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={SITE.freeClass}
              className="rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Start Your Boxing Journey
            </Link>
          </div>
          {/* TODO (Phase 2): fighter profiles, coach bios, fight photos and
              upcoming events on a dedicated Competitive Boxing page, once the
              client supplies real fighter and event data. */}
        </div>
      </section>

      {/* 8. Three gym locations */}
      <section id="locations" className="scroll-mt-24 border-t border-white/10 bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Three Gyms, One Membership
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Our Locations</h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              One membership gives you access to the full Box2Fit experience across all three gyms.
              Train wherever works for you.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {LOCATIONS.map((l) => (
              <div key={l.slug} className="flex flex-col rounded-lg border border-white/15 bg-neutral-950 p-6">
                <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
                  {l.city}
                </h3>
                <p className="mt-2 flex-1 text-sm text-white/75">{l.address}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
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
            ))}
          </div>
          <div className="mt-8">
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
      <section id="about" className="scroll-mt-24 border-t border-white/10 bg-neutral-950 text-white">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            About Box2Fit
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">A Boxing Family</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{aboutText}</p>
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white text-black">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Good To Know
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={FAQ} />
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
