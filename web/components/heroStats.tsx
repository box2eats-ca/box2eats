// Shared data + presentational helpers for the homepage hero stat tiles.
// Used by HomeHero (desktop column, server) and HeroStatsMobile (client).
// REAL facts only: three gyms, first class free, "over ten years ago" (About).

export const RED = "#E11D2A";
export const INK = "#111111"; // near-black text on the white tile

export type IconName = "pin" | "ticket" | "shield";
export type Stat = { value: string; label: string; tile: "red" | "white"; icon: IconName; w: number };

// Red / white / red; only the middle First Class tile steps out further left on
// desktop, so the Gyms and Years tiles share a width and their left edges line up.
export const STATS: Stat[] = [
  { value: "3", label: "Gyms", tile: "red", icon: "pin", w: 240 },
  { value: "$0", label: "First Class", tile: "white", icon: "ticket", w: 280 },
  { value: "10+", label: "Years", tile: "red", icon: "shield", w: 240 },
];

export function Icon({ name, size, stroke }: { name: IconName; size: number; stroke: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "0 0 auto" }}
    >
      {name === "pin" && (
        <>
          <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" />
        </>
      )}
      {name === "ticket" && (
        <>
          <path d="M4 7.5h16v3a1.8 1.8 0 0 0 0 3.6v3.4H4v-3.4a1.8 1.8 0 0 0 0-3.6z" />
          <path d="M14.5 7.5v10" />
        </>
      )}
      {name === "shield" && <path d="M12 3.5l6.5 2.4v5.3c0 4.3-3 7.3-6.5 8.8-3.5-1.5-6.5-4.5-6.5-8.8V5.9z" />}
    </svg>
  );
}

export const CLIP = (cut: number) =>
  `polygon(${cut}px 0, 100% 0, 100% 100%, ${cut}px 100%, 0 calc(100% - ${cut}px), 0 ${cut}px)`;
