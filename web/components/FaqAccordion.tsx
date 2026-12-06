"use client";

import { useState } from "react";

const RED = "#E11D2A";

export type FaqItem = { q: string; a: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-black/10 rounded-lg border border-black/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-semibold">{item.q}</span>
              <span
                aria-hidden
                className="text-xl leading-none"
                style={{ color: RED }}
              >
                {isOpen ? "-" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-black/70">{item.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
