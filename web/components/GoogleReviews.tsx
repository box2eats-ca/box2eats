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

// Google "G" mark: shows each card is a Google review.
function GoogleG({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Google">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

// Long reviews start clamped to 6 lines so every card stays a similar height;
// "Read more" reveals the full, unedited text (it is always in the HTML).
function ReviewCard({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 260;
  return (
    <figure className="flex flex-1 flex-col bg-white p-6 ring-1 ring-black/5" style={{ clipPath: CARD_CUT }}>
      <div className="flex items-center justify-between">
        <Stars />
        <GoogleG />
      </div>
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
