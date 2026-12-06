import Link from "next/link";
import { type ReactNode } from "react";

const RED = "#E11D2A";

type HeroCTA = { label: string; href: string; external?: boolean };

type HeroProps = {
  title: ReactNode;
  subtitle?: string;
  image?: string;
  ctas?: HeroCTA[];
  align?: "center" | "left";
  minH?: string;
};

export default function Hero({
  title,
  subtitle,
  image,
  ctas = [],
  align = "center",
  minH = "60vh",
}: HeroProps) {
  return (
    <section
      className="relative isolate flex items-center overflow-hidden bg-black text-white"
      style={{ minHeight: minH }}
    >
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/30" />
      <div
        className={`mx-auto w-full max-w-7xl px-5 py-20 ${
          align === "center" ? "text-center" : "text-left"
        }`}
      >
        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-5 text-lg text-white/80 ${
              align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>
        )}
        {ctas.length > 0 && (
          <div
            className={`mt-8 flex flex-wrap gap-4 ${
              align === "center" ? "justify-center" : ""
            }`}
          >
            {ctas.map((cta, i) =>
              cta.external ? (
                <a
                  key={cta.label}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaClass(i)}
                  style={i === 0 ? { backgroundColor: RED } : undefined}
                >
                  {cta.label}
                </a>
              ) : (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className={ctaClass(i)}
                  style={i === 0 ? { backgroundColor: RED } : undefined}
                >
                  {cta.label}
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function ctaClass(i: number) {
  const base =
    "rounded px-7 py-3 text-sm font-bold uppercase tracking-wide transition";
  return i === 0
    ? `${base} text-white hover:brightness-110`
    : `${base} border border-white/30 text-white hover:bg-white/10`;
}
