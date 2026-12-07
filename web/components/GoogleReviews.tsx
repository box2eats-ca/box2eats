"use client";

import { useRef, useState } from "react";
import { REVIEWS, GOOGLE_LISTINGS, GOOGLE_RATING, type Review } from "@/content/reviews";

const RED = "#E11D2A";
const STAR_GOLD = "#F5B301";
const CARD_CUT = "polygon(22px 0, 100% 0, 100% 100%, 0 100%, 0 22px)";

function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={STAR_GOLD}>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

// Long reviews start clamped to 6 lines so every card stays a similar height;
// "Read more" reveals the full, unedited text (it is always in the HTML).
function ReviewCard({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 260;
  return (
    <figure className="flex flex-1 flex-col bg-white p-6 ring-1 ring-black/5" style={{ clipPath: CARD_CUT }}>
      <Stars />
      <blockquote
        className={`mt-4 whitespace-pre-line text-[15px] leading-relaxed text-neutral-700 ${long && !open ? "line-clamp-6" : ""}`}
      >
        {r.text}
      </blockquote>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="mt-2 self-start text-xs font-bold uppercase tracking-widest underline underline-offset-4"
          style={{ color: RED }}
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <div className="min-h-5 flex-1" aria-hidden />
      <figcaption className="border-t border-neutral-200 pt-4">
        <span className="block font-display text-base font-bold uppercase tracking-wide">{r.name}</span>
        <span className="mt-0.5 block text-xs uppercase tracking-wider text-neutral-500">
          Google review · Box 2 Fit {r.gym}
        </span>
      </figcaption>
    </figure>
  );
}

/** Homepage Google reviews: a swipe row of real reviews (content/reviews.ts) on
 *  every screen size, with arrow buttons from sm up and links to each gym's
 *  Google listing. Static data, so nothing loads from Google. */
export default function GoogleReviews() {
  const row = useRef<HTMLUListElement>(null);

  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector("li");
    const by = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * by, behavior: "smooth" });
  };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-24 border-t border-neutral-200 bg-neutral-100 text-neutral-900">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Google Reviews
            </p>
            <h2 id="reviews-title" className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              What Our Members Say
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600">
              <Stars />
              <span>
                <b className="font-semibold text-neutral-900">{GOOGLE_RATING}</b> on Google at all three gyms
              </span>
            </p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => step(-1)}
              className="flex h-11 w-11 items-center justify-center border border-neutral-300 bg-white text-xl transition hover:border-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => step(1)}
              className="flex h-11 w-11 items-center justify-center text-xl text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: RED }}
            >
              →
            </button>
          </div>
        </div>

        <ul
          ref={row}
          className="b2f-scroll-row -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 pr-5 sm:mr-0 sm:pr-0"
        >
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-16px)/2)] lg:basis-[calc((100%-32px)/3)]">
              <ReviewCard r={r} />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <span className="font-semibold text-neutral-900">Read all reviews on Google:</span>
          {GOOGLE_LISTINGS.map((l) => (
            <a
              key={l.gym}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4 hover:opacity-70"
              style={{ color: RED }}
            >
              {l.gym}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
