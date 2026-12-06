import Link from "next/link";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";

const RED = "#E11D2A";

// Stat card facts. REAL only: three gyms, first class free, and "over ten years
// ago" from the About copy. No invented member counts or ratings.
type Stat = { value: string; label: string };
const STATS: Stat[] = [
  { value: "3", label: "Gyms" },
  { value: "$0", label: "First class" },
  { value: "10+", label: "Years" },
];

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[72dvh] items-center overflow-hidden bg-black text-white lg:min-h-[86dvh]">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/img/home/00.png"
      >
        <source src="/video/hero.mp4" />
      </video>
      {/* Left to right: dark behind the text, video showing through on the right. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/25" />
      {/* Extra bottom darken for small screens where the text spans full width. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:py-20">
        {/* Left content */}
        <div className="lg:w-[58%]">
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
          <p className="mt-3 max-w-xl text-base text-white/80">
            From your first class to your first fight. All ages. All fitness levels. No experience
            necessary.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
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
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold uppercase tracking-widest text-white/70">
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

          {/* Stat card: three stats in a row under the content on mobile, flush to
              the right viewport edge (negative margin cancels the container padding). */}
          <div className="mt-10 -mr-5 lg:hidden">
            <StatCard layout="row" />
          </div>
        </div>
      </div>

      {/* Stat card (desktop): flush to the right viewport edge, vertically
          centered. Broken out of the max-width container so its right side meets
          the browser edge; the section's overflow-hidden guards against scroll. */}
      <div className="absolute right-0 top-1/2 hidden w-56 -translate-y-1/2 lg:block">
        <StatCard layout="column" />
      </div>
    </section>
  );
}

/**
 * Single red card with both LEFT corners diagonally cut (clip-path) to match the
 * reference; the right side stays square because it meets the screen edge. On
 * desktop the three stats stack vertically with thin white dividers; on mobile
 * they sit in one row of three with vertical dividers.
 */
function StatCard({ layout }: { layout: "row" | "column" }) {
  const isRow = layout === "row";
  const cut = isRow ? 22 : 28;
  return (
    <div
      className="w-full text-white"
      style={{
        backgroundColor: RED,
        clipPath: `polygon(${cut}px 0, 100% 0, 100% 100%, ${cut}px 100%, 0 calc(100% - ${cut}px), 0 ${cut}px)`,
      }}
    >
      <div className={isRow ? "flex divide-x divide-white/25" : "flex flex-col divide-y divide-white/25"}>
        {STATS.map((s) => (
          <div key={s.label} className={isRow ? "flex-1 px-3 py-4 sm:px-4" : "px-7 py-5"}>
            <div className="text-2xl font-black leading-none tracking-tight sm:text-3xl lg:text-4xl">
              {s.value}
            </div>
            <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/85">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
