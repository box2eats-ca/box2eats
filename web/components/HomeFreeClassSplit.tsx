import Link from "next/link";
import { SITE } from "@/content/nav";
import { PROOF_POINTS } from "@/content/benefits";
import { BOXING_BC_LOGO } from "@/content/affiliations";
import { GOOGLE_RATING } from "@/content/reviews";

const RED = "#E11D2A";

/**
 * Home "free class" split, directly under the hero (design direction C).
 * Left: a red panel built around the free first class and the booking button.
 * Right: the proof panel, the brief's key selling points, an optional Google
 * rating (shown only with real data) and the Boxing BC badge.
 */
export default function HomeFreeClassSplit() {
  return (
    <section className="bg-white" style={{ backgroundColor: "#ffffff" }}>
      <div className="lg:flex">
        {/* Left: free class panel */}
        <div
          className="relative flex flex-col justify-center overflow-hidden px-6 py-12 text-white sm:px-12 sm:py-16 lg:w-[46%]"
          style={{
            backgroundColor: RED,
            backgroundImage:
              "linear-gradient(to bottom, rgba(225,29,42,0.55), rgba(123,10,18,0.85)), url(/img/bg/barbed-red-subtle.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-10 -right-6 select-none font-black leading-[0.8] text-black/10"
            style={{ fontSize: "clamp(150px, 26vw, 260px)" }}
          >
            B2F
          </span>
          <p className="relative text-sm font-semibold uppercase tracking-[0.22em]">Start Here</p>
          <h2 className="relative mt-2 text-5xl font-black uppercase leading-[0.92] sm:text-6xl lg:text-7xl">
            Your First
            <br />
            Class Is Free
          </h2>
          <p className="relative mt-5 max-w-md text-base leading-relaxed text-white/95 sm:text-lg">
            All ages. All fitness levels. No experience necessary. Beginners are always welcome at
            every one of our gyms.
          </p>
          <div className="relative mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Link
              href={SITE.freeClass}
              className="block rounded-lg bg-white px-7 py-4 text-center text-base font-bold uppercase tracking-wide text-black transition hover:bg-white/90 sm:text-lg"
            >
              Book Your Free Class
            </Link>
            <span className="text-center text-sm font-semibold uppercase tracking-wide text-white/95 sm:text-left">
              Month to month.
              <br className="hidden sm:block" /> No contracts.
            </span>
          </div>
        </div>

        {/* Right: proof panel (pure white, edge to edge) */}
        <div
          className="flex flex-1 flex-col justify-center px-6 py-12 text-neutral-900 sm:px-12 sm:py-16"
          style={{ backgroundColor: "#ffffff" }}
        >
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.26em]"
                style={{ color: RED }}
              >
                Why Members Choose Us
              </p>
              <h2 className="mt-1.5 text-2xl font-black uppercase tracking-tight text-neutral-900 sm:text-3xl">
                More Than A Fitness Gym
              </h2>
            </div>
            {/* Google rating: only with real data. Hidden until Phase 3 wires it. */}
            {GOOGLE_RATING && (
              <div className="shrink-0 text-right">
                <div className="flex items-center justify-end gap-1.5" style={{ color: RED }}>
                  <Star />
                  <span className="text-2xl font-black text-neutral-900">
                    {GOOGLE_RATING.score.toFixed(1)}
                  </span>
                </div>
                <span className="text-xs text-neutral-500">
                  {GOOGLE_RATING.count} Google reviews
                </span>
              </div>
            )}
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {PROOF_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] leading-snug text-neutral-700">
                <Check />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div
            className="mt-7 flex items-center gap-3 self-start rounded-xl border border-dashed p-3.5"
            style={{ borderColor: RED, backgroundColor: "#ffffff" }}
          >
            {BOXING_BC_LOGO && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={BOXING_BC_LOGO} alt="Boxing BC" className="h-10 w-auto shrink-0" />
            )}
            <div>
              <span className="block text-base font-bold uppercase tracking-wide text-neutral-900">
                Registered With Boxing BC
              </span>
              <span className="mt-0.5 block text-xs text-neutral-500">
                Members are never required to spar or compete
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-[17px] w-[17px] shrink-0"
      style={{ color: RED }}
      aria-hidden
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
    </svg>
  );
}
