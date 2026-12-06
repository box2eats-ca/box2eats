"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Program, ProgramCategory } from "@/content/programs";

const RED = "#E11D2A";
const CARD_CUT = "polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)";

type Category = { key: ProgramCategory; label: string };
type Filter = "all" | ProgramCategory;

/**
 * Filterable programs grid. The filter is the only client behaviour; the data
 * and every card are rendered on the server, so with JavaScript off (or before
 * hydration) all programs show. Counts are computed from the data.
 */
export default function ProgramsGrid({
  programs,
  categories,
}: {
  programs: Program[];
  categories: Category[];
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const labelFor = useMemo(() => {
    const m = new Map<ProgramCategory, string>();
    categories.forEach((c) => m.set(c.key, c.label));
    return m;
  }, [categories]);

  const counts = useMemo(() => {
    const m = new Map<ProgramCategory, number>();
    programs.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, [programs]);

  const isFiltered = filter !== "all";
  const shown = isFiltered ? counts.get(filter) ?? 0 : programs.length;
  const status = isFiltered
    ? `Showing ${shown} ${labelFor.get(filter)} ${shown === 1 ? "program" : "programs"}.`
    : `Showing all ${programs.length} programs.`;

  const chips: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: programs.length },
    ...categories.map((c) => ({ key: c.key, label: c.label, count: counts.get(c.key) ?? 0 })),
  ];

  return (
    <div>
      {/* Toolbar */}
      <div
        role="group"
        aria-label="Filter programs by category"
        className="mb-8 flex flex-wrap items-center gap-3 border-b border-neutral-200 pb-6"
      >
        <span
          aria-hidden
          className="mr-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500"
        >
          Filter
        </span>
        <div className="flex flex-wrap gap-2.5">
          {chips.map((chip) => {
            const pressed = filter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFilter(chip.key)}
                className={[
                  "chip-chamfer-tl inline-flex min-h-11 items-center gap-2 border-[1.5px] px-[18px]",
                  "font-display text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D2A]",
                  pressed
                    ? "border-[#E11D2A] bg-[#E11D2A] text-white [--chamfer-line:#E11D2A]"
                    : "border-neutral-300 bg-white text-neutral-900 [--chamfer-line:#d4d4d4] hover:border-neutral-900 hover:[--chamfer-line:#171717]",
                ].join(" ")}
              >
                {chip.label}
                <span
                  className={`text-[11px] font-medium tabular-nums ${
                    pressed ? "text-white/75" : "text-neutral-400"
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {status}
      </p>

      {/* Grid: 1 column on mobile, 2 at sm, 3 on desktop */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {programs.map((p) => {
          const match = !isFiltered || p.category === filter;
          return (
            <Link
              key={p.href}
              href={p.href}
              hidden={!match}
              className="group relative block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E11D2A] motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1"
            >
              <div
                className="flex h-full flex-col border border-neutral-200 bg-white transition-colors group-hover:border-neutral-300"
                style={{ clipPath: CARD_CUT }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#171717]">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 980px) 30vw, (min-width: 560px) 45vw, 90vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  )}
                  <span aria-hidden className="prog-card-tri" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {!isFiltered && (
                    <p
                      className="mb-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: RED }}
                    >
                      {labelFor.get(p.category)}
                    </p>
                  )}
                  <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-neutral-900 text-balance">
                    {p.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 text-pretty">{p.blurb}</p>
                  <span
                    className="mt-auto flex items-center gap-2 pt-4 text-xs font-bold uppercase tracking-widest"
                    style={{ color: RED }}
                  >
                    <span
                      aria-hidden
                      className="h-0.5 w-[18px] bg-[#E11D2A] motion-safe:transition-all motion-safe:duration-200 group-hover:w-7"
                    />
                    Learn more
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
