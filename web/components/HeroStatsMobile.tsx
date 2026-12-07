"use client";

import { useEffect, useRef } from "react";
import { STATS, Icon, CLIP, INK, RED } from "./heroStats";

/** Mobile: a row of three equal chamfered cells (red / white / red) anchored to
 *  the hero's bottom edge. They rise up out of the section bottom and fade in,
 *  staggered left to right, when the row scrolls into view (vertical only, no X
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

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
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
              clipPath: CLIP(14),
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
