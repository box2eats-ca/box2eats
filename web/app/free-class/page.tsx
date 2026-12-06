import type { Metadata } from "next";
import FreeTrialForm from "@/components/FreeTrialForm";
import { LOCATIONS } from "@/content/locations";

const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "Book Your Free Class | Box 2 Fit",
  description:
    "Your first group boxing class is free. Book in under a minute at Box2Fit White Rock, Langley Bypass or Cloverdale. All ages and fitness levels, no experience necessary.",
};

export default function FreeClassPage() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            Your first class is free
          </p>
          <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl">
            Book Your Free Class
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/80">
            Real boxing. Real fitness. Real community. Tell us where and what you want to try, and
            we will get you booked in. It takes about a minute.
          </p>

          <ul className="mt-8 space-y-3 text-white/80">
            {[
              "All ages and fitness levels welcome",
              "No experience necessary",
              "One membership, access to all three gyms",
              "Month-to-month, no long-term contract",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span aria-hidden className="mt-1 text-sm font-black" style={{ color: RED }}>
                  ✓
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">Our gyms</p>
            <ul className="mt-2 space-y-1 text-sm text-white/70">
              {LOCATIONS.map((l) => (
                <li key={l.slug}>
                  <span className="font-semibold text-white">{l.city}.</span> {l.address}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 text-black sm:p-8">
          <h2 className="text-2xl font-black uppercase tracking-tight">Reserve your spot</h2>
          <p className="mt-1 text-sm text-black/60">We will follow up to confirm your class time.</p>
          <div className="mt-6">
            <FreeTrialForm />
          </div>
        </div>
      </div>
    </section>
  );
}
