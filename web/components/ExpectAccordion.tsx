"use client";

import { useId, useState } from "react";

export type ExpectFaq = { q: string; a: string };

/**
 * "What To Expect" FAQ disclosure accordion (design agent's Option 1). Real
 * <button> toggles with aria-expanded / aria-controls, one panel open at a time,
 * keyboard operable with a visible focus ring. The +/- indicator and its
 * reduced-motion handling live in globals.css (.b2f-faq-ind).
 */
export default function ExpectAccordion({ items }: { items: ExpectFaq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId().replace(/:/g, "");

  return (
    <div className="max-w-[860px] border-t border-neutral-200">
      {items.map((it, i) => {
        const expanded = open === i;
        const qid = `${base}-q${i}`;
        const aid = `${base}-a${i}`;
        return (
          <div key={i} className="border-b border-neutral-200">
            <h4 className="m-0">
              <button
                id={qid}
                type="button"
                aria-expanded={expanded}
                aria-controls={aid}
                onClick={() => setOpen(expanded ? null : i)}
                className="b2f-faq-btn flex w-full items-center justify-between gap-5 bg-transparent py-[22px] pr-1 text-left font-display text-base font-medium uppercase leading-tight tracking-[0.005em] text-neutral-900 transition-colors hover:text-[#E11D2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#E11D2A] sm:text-lg"
              >
                <span>{it.q}</span>
                <span aria-hidden className={`b2f-faq-ind ${expanded ? "b2f-faq-ind-open" : ""}`} />
              </button>
            </h4>
            <div
              id={aid}
              role="region"
              aria-labelledby={qid}
              hidden={!expanded}
              className="pr-1 pb-6"
            >
              <p className="m-0 max-w-[64ch] text-[15px] leading-relaxed text-neutral-600 text-pretty">
                {it.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
