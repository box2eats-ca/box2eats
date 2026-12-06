import { type ReactNode } from "react";

type VideoBackgroundProps = {
  /** Direct video file URL (mp4/webm) */
  videoSrc?: string;
  /** YouTube video id, used if no videoSrc */
  youtubeId?: string;
  poster?: string;
  children?: ReactNode;
  minH?: string;
};

export default function VideoBackground({
  videoSrc,
  youtubeId,
  poster,
  children,
  minH = "70vh",
}: VideoBackgroundProps) {
  return (
    <section
      className="relative isolate flex items-center overflow-hidden bg-black text-white"
      style={{ minHeight: minH }}
    >
      {videoSrc ? (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
        >
          <source src={videoSrc} />
        </video>
      ) : youtubeId ? (
        <iframe
          className="absolute left-1/2 top-1/2 -z-10 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 opacity-50"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1`}
          title="Background video"
          allow="autoplay; encrypted-media"
          tabIndex={-1}
        />
      ) : null}
      <div className="absolute inset-0 -z-10 bg-black/50" />
      <div className="mx-auto w-full max-w-7xl px-5 py-20 text-center">{children}</div>
    </section>
  );
}
