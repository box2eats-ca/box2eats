"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { LOCATIONS } from "@/content/locations";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";
// Top-left chamfer on the feature panel; smaller chamfer on the primary action.
const PANEL_CHAMFER = "polygon(26px 0, 100% 0, 100% 100%, 0 100%, 0 26px)";
const PRIMARY_CHAMFER = "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)";
// Red corner-triangle, top-right of the photo.
const TRI_CLIP = "polygon(100% 0, 0 0, 100% 100%)";
// Active-tab corner marker (so the active tab is not signalled by colour alone).
const MARKER_CLIP = "polygon(0 0, 100% 0, 0 100%)";

/**
 * /locations-only "One Membership, Three Gyms" section: a white section with a
 * single black feature panel and three gym tabs (WAI-ARIA tabs pattern). The
 * shared ThreeGyms component is used everywhere else and is unchanged.
 *
 * Progressive enhancement: the server renders every panel visible and stacked,
 * so with JS off (or before hydration) all three gyms stay reachable. On mount
 * the switcher marks itself enhanced, which enables the tabs and hides the
 * inactive panels. Only data from content/locations.ts is used.
 */
export default function LocationsGyms() {
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => setEnhanced(true), []);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let idx: number | null = null;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        idx = (i + 1) % LOCATIONS.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        idx = (i - 1 + LOCATIONS.length) % LOCATIONS.length;
        break;
      case "Home":
        idx = 0;
        break;
      case "End":
        idx = LOCATIONS.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    setActive(idx);
    tabRefs.current[idx]?.focus();
  }

  return (
    <section className="bg-white text-black">
      {/* Bottom padding is trimmed (vs the standard py-16 sm:py-20) to pull the
          following white GetStarted section up: the gap to its eyebrow is cut
          ~20% at both breakpoints. GetStarted is shared, so it is left alone. */}
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-[38px] sm:pt-20 sm:pb-12">
        <header className="mb-9 max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            Three Gyms, One Community
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
            One Membership, Three Gyms
          </h2>
          <p className="mt-4 text-base leading-relaxed text-black/70">
            Your membership gives you access to the full Box2Fit experience across all three
            locations. Train wherever works for you.
          </p>
        </header>

        {/* Tablist: segmented control above the panel */}
        <div
          role="tablist"
          aria-label="Choose a Box2Fit gym"
          className="flex flex-col gap-1.5 md:flex-row"
        >
          {LOCATIONS.map((l, i) => {
            const on = i === active;
            return (
              <button
                key={l.slug}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`gymtab-${l.slug}`}
                aria-controls={`gympanel-${l.slug}`}
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex min-h-[52px] items-center justify-center gap-2.5 border-[1.5px] px-[18px] py-3.5 font-display text-[15px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-neutral-900 md:flex-1 ${
                  on
                    ? "border-[#E11D2A] bg-[#E11D2A] text-white hover:bg-[#c21622]"
                    : "border-neutral-900 bg-white text-neutral-900 hover:bg-neutral-100"
                }`}
              >
                {on && (
                  <span
                    aria-hidden
                    className="h-[9px] w-[9px] shrink-0 bg-white"
                    style={{ clipPath: MARKER_CLIP }}
                  />
                )}
                {l.city}
              </button>
            );
          })}
        </div>

        {/* Panels */}
        <div className="relative mt-1.5">
          {LOCATIONS.map((l, i) => {
            const on = i === active;
            return (
              <div
                key={l.slug}
                role="tabpanel"
                id={`gympanel-${l.slug}`}
                aria-labelledby={`gymtab-${l.slug}`}
                tabIndex={0}
                hidden={enhanced && !on}
                className={`relative flex flex-col overflow-hidden bg-[#171717] text-white md:min-h-[460px] md:flex-row ${
                  enhanced ? "b2f-gympanel-in" : i > 0 ? "mt-2.5" : ""
                }`}
                style={{ clipPath: PANEL_CHAMFER }}
              >
                {/* Media */}
                <div className="relative aspect-[16/10] w-full bg-neutral-900 md:aspect-auto md:w-[55%] md:flex-none md:self-stretch">
                  <span
                    aria-hidden
                    className="absolute top-0 right-0 z-10 h-[52px] w-[52px]"
                    style={{ backgroundColor: RED, clipPath: TRI_CLIP }}
                  />
                  <Image
                    src={l.exterior}
                    alt={`${l.name} gym exterior`}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-1 flex-col items-start justify-center p-7 sm:p-11">
                  <h3 className="text-[clamp(32px,3.4vw,50px)] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-balance">
                    {l.city}
                  </h3>
                  <p className="mt-4 max-w-[34ch] text-base leading-[1.55] text-neutral-200">
                    {l.address}
                  </p>
                  <span aria-hidden className="mt-6 block h-[3px] w-14" style={{ backgroundColor: RED }} />

                  <div className="mt-7 flex w-full flex-col items-start gap-3 sm:w-auto">
                    <Link
                      href={`/locations/${l.slug}`}
                      aria-label={`${l.city} gym details`}
                      className="inline-flex min-h-[48px] w-full items-center justify-center px-[22px] py-3 font-display text-sm font-semibold uppercase tracking-[0.07em] text-white transition-colors hover:bg-[#c21622] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white sm:w-auto"
                      style={{ backgroundColor: RED, clipPath: PRIMARY_CHAMFER }}
                    >
                      Gym details
                    </Link>
                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                      <a
                        href={l.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Directions to ${l.name}`}
                        className="inline-flex min-h-[48px] items-center justify-center border-[1.5px] border-white px-[22px] py-3 font-display text-sm font-semibold uppercase tracking-[0.07em] text-white transition-colors hover:bg-white hover:text-[#171717] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white"
                      >
                        Directions
                      </a>
                      <a
                        href={SITE.phoneHref}
                        aria-label={`Call ${l.name}`}
                        className="inline-flex min-h-[48px] items-center justify-center border-[1.5px] border-white px-[22px] py-3 font-display text-sm font-semibold uppercase tracking-[0.07em] text-white transition-colors hover:bg-white hover:text-[#171717] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white"
                      >
                        Call {SITE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
