"use client";

import { useEffect, useState } from "react";
import type { LocationSchedule } from "@/content/schedule";

const RED = "#E11D2A";

/** Weekly timetable with one tab per gym. Every panel is server-rendered (inactive
 *  ones use `hidden`), so all class times are in the HTML; JS only switches tabs.
 *  A #slug in the URL (e.g. /schedule#cloverdale) opens that gym's tab. */
export default function ScheduleTabs({ locations }: { locations: LocationSchedule[] }) {
  const [active, setActive] = useState(locations[0]?.slug);

  useEffect(() => {
    const pick = () => {
      const slug = window.location.hash.slice(1);
      if (locations.some((l) => l.slug === slug)) setActive(slug);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [locations]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = locations[(i + dir + locations.length) % locations.length];
    setActive(next.slug);
    document.getElementById(`sched-tab-${next.slug}`)?.focus();
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div role="tablist" aria-label="Choose a gym" className="mx-auto mb-8 flex max-w-xl rounded border border-white/20 p-1">
        {locations.map((l, i) => {
          const on = l.slug === active;
          return (
            <button
              key={l.slug}
              id={`sched-tab-${l.slug}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`sched-panel-${l.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(l.slug)}
              onKeyDown={(e) => onKey(e, i)}
              className="flex-1 rounded-sm px-2 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.08em] transition sm:text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={on ? { backgroundColor: RED, color: "#fff" } : { color: "rgba(255,255,255,.75)" }}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      {locations.map((l) => (
        <div
          key={l.slug}
          id={`sched-panel-${l.slug}`}
          role="tabpanel"
          aria-labelledby={`sched-tab-${l.slug}`}
          hidden={l.slug !== active}
        >
          <div className="mb-6 text-center">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              Box 2 Fit {l.name}
            </h3>
            <p className="mt-2 text-sm text-white/75">{l.address}</p>
            {l.note && <p className="mx-auto mt-1 max-w-xl text-sm text-white/60">{l.note}</p>}
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {l.days.map((d) => (
              <li key={d.day} className="border border-white/10 bg-neutral-950 p-5" style={{ borderTopColor: RED, borderTopWidth: 3 }}>
                <h4 className="font-display text-lg font-bold uppercase tracking-wide">{d.day}</h4>
                {d.classes.length === 0 ? (
                  <p className="mt-3 text-sm text-white/50">Closed</p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {d.classes.map((cl, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-snug">
                        <span className="w-[4.6rem] shrink-0 font-semibold tabular-nums text-white">{cl.time}</span>
                        <span className="text-white/75">{cl.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-white/60">
        Questions about a class? Call{" "}
        <a href="tel:+17783846284" className="font-semibold text-white underline underline-offset-4">
          (778) 384-6284
        </a>
        .
      </p>
    </div>
  );
}
