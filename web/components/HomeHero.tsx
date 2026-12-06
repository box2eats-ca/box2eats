import Link from "next/link";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";

const RED = "#E11D2A";

// Stat boxes. REAL facts only: three gyms, first class free, and "over ten
// years ago" from the About copy. No invented member counts or ratings.
type Stat = { value: string; label: string; variant: "red" | "white" | "dark" };
const STATS: Stat[] = [
  { value: "3", label: "Gyms", variant: "red" },
  { value: "$0", label: "First class", variant: "white" },
  { value: "10+", label: "Years", variant: "dark" },
];

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[72vh] items-center overflow-hidden bg-black text-white lg:min-h-[86vh]">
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
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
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

            {/* Stats: a row under the content on mobile. */}
            <StatRow className="mt-10 flex gap-3 lg:hidden" />
          </div>

          {/* Stats: stacked on the right edge, vertically centered on desktop. */}
          <StatRow className="hidden lg:flex lg:flex-col lg:gap-4" />
        </div>
      </div>
    </section>
  );
}

function StatRow({ className }: { className: string }) {
  return (
    <div className={className}>
      {STATS.map((s) => (
        <StatBox key={s.label} stat={s} />
      ))}
    </div>
  );
}

function StatBox({ stat }: { stat: Stat }) {
  const base = "flex-1 rounded-xl px-4 py-4 text-center lg:w-44 lg:flex-none lg:px-6 lg:py-5 lg:text-left";
  const styles: Record<Stat["variant"], { className: string; style?: React.CSSProperties }> = {
    red: { className: "text-white", style: { backgroundColor: RED } },
    white: { className: "bg-white text-black" },
    dark: { className: "border bg-neutral-950 text-white", style: { borderColor: RED } },
  };
  const v = styles[stat.variant];
  const caption = stat.variant === "white" ? "text-black/60" : "text-white/70";
  return (
    <div className={`${base} ${v.className}`} style={v.style}>
      <div className="text-3xl font-black leading-none tracking-tight lg:text-4xl">{stat.value}</div>
      <div className={`mt-1.5 text-xs font-semibold uppercase tracking-wide ${caption}`}>
        {stat.label}
      </div>
    </div>
  );
}
