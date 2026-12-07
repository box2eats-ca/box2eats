"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/content/nav";
import { INDIVIDUAL, familyMonthly, money } from "@/content/pricing";

const RED = "#E11D2A";
const MIN = 1;
const MAX = 8; // matches the existing calculator cap
// One bold chamfer: cut the top-right and bottom-left corners of the dark card
// (top-left stays square). Padding is symmetric and larger than the cut, so no
// content clips at either cut.
const CARD_CUT = "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))";

/**
 * Live "stepper card": a members stepper (1 to 8) drives the monthly total,
 * per-person average and yearly saving. Replaces the old individual card,
 * family table and calculator with one card. Only this card is a client
 * component; the surrounding section stays server-rendered.
 */
export default function PricingStepper() {
  const [count, setCount] = useState(1);
  // Savings only make sense for 2+ members; at 1 they read "$0".
  const family = count > 1;
  const { monthly, perPerson, annualSaving } = familyMonthly(count);

  return (
    <div className="overflow-hidden text-white" style={{ backgroundColor: "#0A0A0A", clipPath: CARD_CUT }}>
      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        {/* Left: control + live figures */}
        <div className="flex flex-col gap-6 p-7 sm:p-9 lg:p-11">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span id="pricing-step-label" className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
              Family members
            </span>
            <div
              role="group"
              aria-labelledby="pricing-step-label"
              className="inline-flex items-center gap-1 rounded border border-white/20 p-1"
            >
              <button
                type="button"
                aria-label="Fewer members"
                disabled={count <= MIN}
                onClick={() => setCount((c) => Math.max(MIN, c - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-sm text-2xl leading-none transition enabled:hover:bg-[#E11D2A] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                &minus;
              </button>
              <span
                aria-live="polite"
                aria-label={`${count} ${count === 1 ? "member" : "members"}`}
                className="min-w-[2.4ch] text-center font-display text-2xl font-bold tabular-nums"
              >
                {count}
              </span>
              <button
                type="button"
                aria-label="More members"
                disabled={count >= MAX}
                onClick={() => setCount((c) => Math.min(MAX, c + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-sm text-2xl leading-none transition enabled:hover:bg-[#E11D2A] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                +
              </button>
            </div>
          </div>

          <div aria-live="polite">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-[46px] font-bold leading-[0.86] tracking-tight tabular-nums sm:text-6xl lg:text-7xl">
                ${money(monthly)}
              </span>
              <span className="text-sm text-white/70">
                per month <b className="font-semibold text-white">+ GST</b>
              </span>
            </div>
            <div className="mt-6 flex border-t border-white/15 max-[420px]:flex-col">
              <div className="flex-1 py-4 pr-5">
                <span className="block font-display text-[22px] font-semibold leading-none tabular-nums sm:text-[28px]">
                  ${money(perPerson)}
                </span>
                <span className="mt-1.5 block text-xs uppercase tracking-wide text-white/60">Average per person</span>
              </div>
              {family && (
                <div className="flex-1 border-l border-white/15 py-4 pl-5 max-[420px]:border-l-0 max-[420px]:border-t max-[420px]:pl-0 max-[420px]:pt-4">
                  <span className="block font-display text-[22px] font-semibold leading-none tabular-nums sm:text-[28px]" style={{ color: RED }}>
                    ${money(annualSaving)}
                  </span>
                  <span className="mt-1.5 block text-xs uppercase tracking-wide text-white/60">Saved per year</span>
                </div>
              )}
            </div>
          </div>

          {family && (
            <p className="text-[13px] leading-relaxed text-white/70">
              First membership is $189 per month. Save $50 per month on every additional eligible family membership.
            </p>
          )}
        </div>

        {/* Right: inclusions + actions */}
        <div className="flex flex-col gap-6 border-t border-white/15 p-7 sm:p-9 lg:border-l lg:border-t-0 lg:p-11">
          <div>
            <p className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">
              Every membership includes
            </p>
            <ul className="mt-4 grid gap-2.5">
              {INDIVIDUAL.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px] text-white/90">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto flex flex-col gap-2.5">
            <Link
              href={SITE.freeClass}
              className="inline-flex w-full items-center justify-center rounded px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ backgroundColor: RED }}
            >
              Start With A Free Class
            </Link>
            <a
              href={SITE.membershipCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded border border-white/40 px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4 flex-none" style={{ color: RED }}>
      <path d="M3 8.5l3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
