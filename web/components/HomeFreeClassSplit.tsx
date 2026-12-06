import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";
const INK = "#0b0b0d"; // tinted near-black, not pure #000

// Small cut-corner (chamfer) motif, reused across the site.
const CUT_TL = "polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)";
const CUT_BTN = "polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px)";
// Red strip: chamfer the top-left corner, run flush to top and bottom.
const STRIP_CUT = "polygon(0 26px, 26px 0, 100% 0, 100% 100%, 0 100%)";

// AI-generated fighter cutout (transparent, 550x1024), used ONLY in this
// section at the user's explicit request. The rest of the site uses real
// client photography. See docs/design/DESIGN.md.
const FIGHTER = "/photos/fighter/fighter-cutout.webp";
const BOXING_BC_WHITE = "/brand/boxingbc-logo-white.png";

type Feature = { title: string; body: string; icon: "shield" | "pin" | "timer" | "users" };

const FEATURES: Feature[] = [
  {
    title: "Registered Boxing BC Club",
    body: "Real boxing coaching. Members are never required to spar or compete.",
    icon: "shield",
  },
  {
    title: "Three Gyms, One Membership",
    body: "Train at White Rock, Langley Bypass and Cloverdale.",
    icon: "pin",
  },
  {
    title: "Coach-Led Classes",
    body: "Unlimited, professional classes for recreational and competitive boxers.",
    icon: "timer",
  },
  {
    title: "Family Discounts",
    body: "Save on every additional family membership. Beginners always welcome.",
    icon: "users",
  },
];

/**
 * Home "free class" section: one full-width dark band between the light Programs
 * section above and the white pricing section below. Left holds the offer and a
 * 2x2 feature grid; right is a tall red strip with a fighter cutout standing
 * over it, anchored to the bottom and overlapping onto the dark background.
 */
export default function HomeFreeClassSplit() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: INK }}>
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Desktop visual: red strip + fighter, pinned to the full height of the
            content box so the strip spans top to bottom and the fighter stands
            flush on the bottom edge. Scaled by height so no head is clipped. */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] lg:block">
          <div
            className="absolute inset-y-0 left-1/2 w-[220px] -translate-x-1/2"
            style={{ backgroundColor: RED, clipPath: STRIP_CUT }}
          />
          <div className="absolute inset-0 flex items-end justify-center">
            <Image
              src={FIGHTER}
              alt=""
              width={550}
              height={1024}
              sizes="340px"
              className="h-[94%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>

        {/* Left: offer + features */}
        <div className="flex flex-col justify-center py-14 lg:w-[56%] lg:py-16">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: RED }}>
            Start Here
          </p>
          <h2 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.92] text-white sm:text-6xl">
            Your First
            <br />
            Class Is Free
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300 sm:text-lg">
            All ages. All fitness levels. No experience necessary.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex items-start gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center"
                  style={{ backgroundColor: RED, clipPath: CUT_TL }}
                  aria-hidden
                >
                  <FeatureIcon name={f.icon} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-semibold uppercase tracking-wide text-white">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-snug text-neutral-400">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Link
              href={SITE.freeClass}
              className="inline-block px-7 py-4 text-center font-display text-base font-bold uppercase tracking-wide text-white transition hover:brightness-110 sm:text-lg"
              style={{ backgroundColor: RED, clipPath: CUT_BTN }}
            >
              Book Your Free Class
            </Link>
            <span className="font-display text-sm font-semibold uppercase tracking-wide text-neutral-400">
              Month to month. No contracts.
            </span>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BOXING_BC_WHITE} alt="Boxing BC" className="h-9 w-auto opacity-90" />
            <span className="text-xs uppercase tracking-[0.14em] text-neutral-500">
              Registered with Boxing BC
            </span>
          </div>
        </div>

        {/* Mobile visual: strip + fighter below the text, flush to the bottom. */}
        <div className="relative min-h-[430px] lg:hidden">
          <div
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-[150px] -translate-x-1/2 sm:w-[190px]"
            style={{ backgroundColor: RED, clipPath: STRIP_CUT }}
          />
          <div className="absolute inset-0 flex items-end justify-center">
            <Image
              src={FIGHTER}
              alt=""
              width={550}
              height={1024}
              sizes="(min-width: 640px) 280px, 220px"
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: Feature["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-[19px] w-[19px]",
  };
  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4-3 6.7-7 8-4-1.3-7-4-7-8V6z" />
          <path d="M9.5 12l1.8 1.8L15 10" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s6.5-5.4 6.5-10.5a6.5 6.5 0 10-13 0C5.5 15.6 12 21 12 21z" />
          <circle cx="12" cy="10.5" r="2.3" />
        </svg>
      );
    case "timer":
      return (
        <svg {...common}>
          <path d="M10 3h4" />
          <path d="M12 3v2" />
          <circle cx="12" cy="13" r="7" />
          <path d="M12 10v3.2l2.2 2.2" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-1a4.5 4.5 0 014.5-4.5h2A4.5 4.5 0 0114.5 19v1" />
          <path d="M16 5.2a3 3 0 010 5.6" />
          <path d="M18 14.3A4.5 4.5 0 0121 18.5V20" />
        </svg>
      );
  }
}
