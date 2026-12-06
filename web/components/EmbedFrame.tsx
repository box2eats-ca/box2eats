"use client";

type EmbedFrameProps = {
  src: string;
  title: string;
  /** iframe height in px; defaults to a tall form height */
  height?: number;
  /** where "open directly" points if the embed fails to load/display */
  fallbackHref?: string;
  className?: string;
  /** Recolour the caption/fallback link for a dark section background. */
  dark?: boolean;
};

export default function EmbedFrame({
  src,
  title,
  height = 900,
  fallbackHref,
  className = "",
  dark = false,
}: EmbedFrameProps) {
  return (
    <div className={`w-full ${className}`}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="w-full rounded-lg border border-black/10 bg-white"
        style={{ height }}
        allow="payment; fullscreen"
      />
      <p className={`mt-3 text-center text-sm ${dark ? "text-white/60" : "text-black/50"}`}>
        Trouble viewing{" "}
        <a
          href={fallbackHref ?? src}
          target="_blank"
          rel="noopener noreferrer"
          className={`font-semibold underline ${dark ? "text-white hover:text-white/80" : ""}`}
        >
          open it directly
        </a>
        .
      </p>
    </div>
  );
}
