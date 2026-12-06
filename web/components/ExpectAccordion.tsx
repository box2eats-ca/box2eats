"use client";

import { useState } from "react";

export type ExpectFaq = { q: string; a: string };

const RED = "#E11D2A";

/**
 * Program-page "Common Questions" accordion. Matches the homepage dark FAQ bars
 * (FaqDark) but tuned for a black section: #1a1a1a bars, white question text,
 * the open row turns solid red, and the answer is readable on black. Real
 * disclosure semantics (aria-expanded / aria-controls), keyboard operable,
 * visible focus ring. One row open at a time, the first open by default.
 */
export default function ExpectAccordion({ items }: { items: ExpectFaq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `expect-faq-panel-${i}`;
        const btnId = `expect-faq-btn-${i}`;
        return (
          <div key={i}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ backgroundColor: isOpen ? RED : "#1a1a1a" }}
              >
                <span className="font-display text-[15px] font-semibold uppercase tracking-wide text-white">
                  {item.q}
                </span>
                <span aria-hidden className="shrink-0 text-2xl font-light leading-none text-white">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
              <p className="px-5 py-4 text-[15px] leading-relaxed text-white/70">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
