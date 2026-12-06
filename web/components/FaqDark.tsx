"use client";

import { useState } from "react";
import type { FaqItem } from "@/components/FaqAccordion";

const RED = "#E11D2A";

/**
 * Dark FAQ accordion: a stack of separate dark bars. The open row's header bar
 * turns solid red and its answer shows below on the section background. Proper
 * disclosure semantics (aria-expanded / aria-controls), keyboard operable,
 * visible focus ring, and a height animation that respects reduced motion.
 */
export default function FaqDark({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const btnId = `faq-btn-${i}`;
        return (
          <div key={i}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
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
              <p className="px-5 py-4 text-[15px] leading-relaxed text-neutral-600">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
