import Link from "next/link";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";
import { RED, INK, STATS, Icon, CLIP } from "@/components/heroStats";
import HeroStatsMobile from "@/components/HeroStatsMobile";

// Hero stat tiles (design: Option 5, "stacked cut-corner tiles with icons").
// Shared data + presentational helpers live in components/heroStats.tsx.

/** Desktop: three chamfered tiles stacked, flush to the right edge; the middle
 *  (white) tile steps out further left than the matched red Gyms/Years tiles. */
function HeroStatsDesktop() {
  return (
    <ul aria-label="Box2Fit by the numbers" className="m-0 flex list-none flex-col items-end p-0" style={{ gap: 10 }}>
      {STATS.map((s) => {
        const white = s.tile === "white";
        const ink = white ? INK : "#fff";
        return (
          <li
            key={s.label}
            className="relative flex items-center"
            style={{
              width: s.w,
              gap: 16,
              padding: "16px 26px 16px 22px",
              background: white ? "#ffffff" : RED,
              clipPath: CLIP(18),
            }}
          >
            <Icon name={s.icon} size={30} stroke={white ? RED : "#fff"} />
            <span className="flex min-w-0 flex-col">
              <span className="font-display" style={{ fontWeight: 700, fontSize: 44, lineHeight: 0.86, letterSpacing: "-.01em", color: ink }}>
                {s.value}
              </span>
              <span
                className="font-display"
                style={{
                  marginTop: 6,
                  fontWeight: 600,
                  fontSize: 13,
                  lineHeight: 1,
                  textTransform: "uppercase",
                  letterSpacing: ".16em",
                  whiteSpace: "nowrap",
                  color: ink,
                }}
              >
                {s.label}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[72dvh] items-center overflow-hidden bg-black text-white lg:min-h-[86dvh]">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/img/home/hero-poster.webp"
      >
        {/* hero-m.mp4: hero.mp4 re-encoded silent (-an), CRF 26, faststart,
            about 2.8 MB vs 4.9 MB. Poster is the 4096px 00.png as a 1280px webp
            (66 KB vs 3.9 MB). */}
        <source src="/video/hero-m.mp4" type="video/mp4" />
      </video>
      {/* Left to right: dark behind the text, video showing through on the right. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/25" />
      {/* Extra bottom darken for small screens where the text spans full width. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Mobile reserves bottom room (pb) for the stat tiles anchored to the
          section's bottom edge; lg restores the symmetric vertical padding. */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-40 pt-16 sm:pb-44 sm:pt-20 lg:pb-20">
        {/* Left content. Centered on mobile, left-aligned from lg up. */}
        <div className="text-center lg:w-[58%] lg:text-left">
          <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Three Gyms.
            <br />
            One Membership.
            <br />
            One Community.
          </h1>
          <p className="mt-5 text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
            Real Boxing. Real Fitness. Real Community.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/80 lg:mx-0">
            From your first class to your first fight. All ages. All fitness levels. No experience
            necessary.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              href={SITE.freeClass}
              className="rounded px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Book Your Free Class
            </Link>
            <Link
              href="/schedule"
              className="rounded border border-white/40 px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
            >
              View Class Schedules
            </Link>
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold uppercase tracking-widest text-white/70 lg:justify-start">
            {LOCATIONS.map((l, i) => (
              <span key={l.slug} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-white/30">
                    |
                  </span>
                )}
                {l.city}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Mobile stat tiles: anchored flush to the hero's bottom edge, rising up
          out of the section bottom (their start position is clipped by the
          hero's overflow-hidden). Three equal tiles within the gutters. */}
      <div className="absolute inset-x-0 bottom-0 px-5 lg:hidden">
        <HeroStatsMobile />
      </div>

      {/* Desktop stat tiles: flush right, vertically centered. */}
      <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block">
        <HeroStatsDesktop />
      </div>
    </section>
  );
}
