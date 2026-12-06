import Link from "next/link";
import { SITE } from "@/content/nav";
import { LOCATIONS } from "@/content/locations";

const RED = "#E11D2A";

// Hero stat tiles (design: Option 5, "stacked cut-corner tiles with icons").
// REAL facts only: three gyms, first class free, "over ten years ago" (About).
// Red / white / red; only the middle First Class tile steps out further left,
// the Gyms and Years tiles share a width so their left edges line up.
type IconName = "pin" | "ticket" | "shield";
type Stat = { value: string; label: string; tile: "red" | "white"; icon: IconName; w: number };
const INK = "#111111"; // near-black text on the white tile
const STATS: Stat[] = [
  { value: "3", label: "Gyms", tile: "red", icon: "pin", w: 240 },
  { value: "$0", label: "First Class", tile: "white", icon: "ticket", w: 280 },
  { value: "10+", label: "Years", tile: "red", icon: "shield", w: 240 },
];

function Icon({ name, size, stroke }: { name: IconName; size: number; stroke: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "0 0 auto" }}
    >
      {name === "pin" && (
        <>
          <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" />
        </>
      )}
      {name === "ticket" && (
        <>
          <path d="M4 7.5h16v3a1.8 1.8 0 0 0 0 3.6v3.4H4v-3.4a1.8 1.8 0 0 0 0-3.6z" />
          <path d="M14.5 7.5v10" />
        </>
      )}
      {name === "shield" && <path d="M12 3.5l6.5 2.4v5.3c0 4.3-3 7.3-6.5 8.8-3.5-1.5-6.5-4.5-6.5-8.8V5.9z" />}
    </svg>
  );
}

const CLIP = (cut: number) =>
  `polygon(${cut}px 0, 100% 0, 100% 100%, ${cut}px 100%, 0 calc(100% - ${cut}px), 0 ${cut}px)`;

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

/** Mobile: a flush-right row of three equal chamfered cells under the buttons
 *  (red / white / red). */
function HeroStatsMobile() {
  return (
    <ul aria-label="Box2Fit by the numbers" className="m-0 flex list-none p-0" style={{ gap: 8 }}>
      {STATS.map((s, i) => {
        const white = s.tile === "white";
        const ink = white ? INK : "#fff";
        const last = i === STATS.length - 1;
        return (
          <li
            key={s.label}
            className="relative flex flex-1 flex-col items-start"
            style={{
              gap: 8,
              padding: last ? "12px 20px 12px 16px" : "12px 16px",
              background: white ? "#ffffff" : RED,
              clipPath: CLIP(14),
            }}
          >
            <Icon name={s.icon} size={24} stroke={white ? RED : "#fff"} />
            <span className="font-display" style={{ fontWeight: 700, fontSize: 34, lineHeight: 0.86, letterSpacing: "-.01em", color: ink }}>
              {s.value}
            </span>
            <span
              className="font-display"
              style={{
                fontWeight: 600,
                fontSize: 11,
                lineHeight: 1.1,
                textTransform: "uppercase",
                letterSpacing: ".12em",
                color: ink,
              }}
            >
              {s.label}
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

          {/* Mobile stat tiles: flush to the right viewport edge under the buttons. */}
          <div className="mt-10 -mr-5 lg:hidden">
            <HeroStatsMobile />
          </div>
        </div>
      </div>

      {/* Desktop stat tiles: flush right, vertically centered. */}
      <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block">
        <HeroStatsDesktop />
      </div>
    </section>
  );
}
