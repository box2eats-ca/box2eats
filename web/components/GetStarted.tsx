import Link from "next/link";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";

/**
 * "How to get started" module: the three quick steps to a first class. Reused
 * on program and specialty pages. Factual only (first class free, quick waiver).
 */
export default function GetStarted({
  title = "How To Get Started",
  intro = "Getting started is quick and simple. Your first group class is free.",
}: {
  title?: string;
  intro?: string;
}) {
  const steps = [
    ["Book your free class", "Pick your gym and program and reserve your spot in about a minute."],
    ["Complete a quick waiver", "A short online waiver is all we need before you step in."],
    ["Come train", "Show up a few minutes early and a coach will get you set up."],
  ];
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            Start Here
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">{intro}</p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map(([h, p], i) => (
            <li
              key={h}
              className="relative overflow-hidden border border-white/10 bg-[#111] p-6"
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <span className="text-3xl font-black" style={{ color: RED }}>
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-black uppercase tracking-tight text-white">{h}</h3>
              <p className="mt-2 text-sm text-white/70">{p}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Link
            href={SITE.freeClass}
            className="inline-block rounded px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: RED }}
          >
            Book Your Free Class
          </Link>
        </div>
      </div>
    </section>
  );
}
