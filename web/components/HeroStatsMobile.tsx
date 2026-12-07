"use client";

import { useEffect, useRef } from "react";
import { STATS, Icon, INK, RED } from "./heroStats";

const TOP_CUT_CLIP = (cut: number) =>
  `polygon(${cut}px 0, calc(100% - ${cut}px) 0, 100% ${cut}px, 100% 100%, 0 100%, 0 ${cut}px)`;

/** Mobile: a row of three equal chamfered cells (red / white / red) anchored to
 *  the hero's bottom edge. They rise up out of the section bottom and fade in,
 *  staggered left to right, right after load (vertical only, no X
 *  movement). Progressive enhancement: with no JS the tiles stay visible;
 *  `b2f-stats-armed` hides them (below the edge) only once JS is running, then
 *  `b2f-stats-in` plays the stagger. The keyframe, stagger delays and
 *  reduced-motion opt-out live in globals.css. */
export default function HeroStatsMobile() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Arm (hide) immediately so below-the-fold tiles don't show before playing.
    el.classList.add("b2f-stats-armed");

    const play = () => el.classList.add("b2f-stats-in");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      play(); // CSS holds them visible and still under reduced motion.
      return;
    }

    // Play straight away on load (next frame, so the armed state paints first)
    // rather than waiting for a scroll-into-view: the row sits in the first
    // screen on phones, and waiting made the tiles feel slow to appear.
    const raf = requestAnimationFrame(() => requestAnimationFrame(play));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <ul
      ref={ref}
      aria-label="Box2Fit by the numbers"
      className="b2f-stats-mobile m-0 flex list-none p-0"
      style={{ gap: 8 }}
    >
      {STATS.map((s) => {
        const white = s.tile === "white";
        const ink = white ? INK : "#fff";
        return (
          <li
            key={s.label}
            className="b2f-stat-tile relative flex flex-1 flex-col items-start"
            style={{
              gap: 8,
              padding: "12px 14px",
              background: white ? "#ffffff" : RED,
              // Mobile: top-left and top-right corners cut, straight bottom so
              // the tiles sit flush on the hero's bottom edge.
              clipPath: TOP_CUT_CLIP(14),
            }}
          >
            <Icon name={s.icon} size={24} stroke={white ? RED : "#fff"} />
            <span className="font-display" style={{ fontWeight: 700, fontSize: 34, lineHeight: 0.86, letterSpacing: "-.01em", color: ink }}>
              {s.value}
            </span>
            <span
              className="font-display"
              style={{
                fontWeight: 600,
                fontSize: 11,
                lineHeight: 1.1,
                textTransform: "uppercase",
                letterSpacing: ".12em",
                color: ink,
              }}
            >
              {s.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
