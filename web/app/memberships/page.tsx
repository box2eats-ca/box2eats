import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import FamilyCalculator from "@/components/FamilyCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import { INDIVIDUAL, FAMILY, GST_NOTE, money } from "@/content/pricing";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "Memberships & Pricing - Box 2 Fit",
  description:
    "Simple, transparent pricing. One membership gives you access to all three Box2Fit gyms. $189 per month plus GST, month-to-month with no long-term contract. Families save $50 per month on every additional member.",
};

// Factual membership FAQ, drawn only from the approved facts.
const MEMBERSHIP_FAQ = [
  {
    q: "Is there a long-term contract?",
    a: "No. Memberships are month-to-month with no long-term contract.",
  },
  {
    q: "How do I cancel?",
    a: "Memberships are covered by a 30-day cancellation policy.",
  },
  {
    q: "Does my membership work at all three gyms?",
    a: "Yes. One membership gives you access to all three Box2Fit gyms.",
  },
  {
    q: "Can I try a class before I join?",
    a: "Yes. Your first group class is free. Book a free class to try Box2Fit before starting a membership.",
  },
];

export default function MembershipsPage() {
  return (
    <>
      <Hero
        title="Memberships & Pricing"
        subtitle="Simple, transparent pricing. One membership gives you access to all three Box2Fit gyms, with no long-term contract."
        align="left"
        minH="52vh"
        ctas={[
          { label: "Start With A Free Class", href: SITE.freeClass },
          { label: "Join Now", href: SITE.membershipCheckout, external: true },
        ]}
      />

      {/* Pricing: individual plan + family discounts + calculator (light).
          border-b divides it from the white FAQ section below. */}
      <Section
        id="pricing"
        eyebrow="Simple, Transparent Pricing"
        title={FAMILY.headline}
        intro={FAMILY.blurb}
        className="border-b border-neutral-200"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Individual plan */}
          <div className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] sm:p-8">
            <h3 className="text-xl font-black uppercase tracking-tight">Individual membership</h3>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl font-black tabular-nums">${INDIVIDUAL.price}</span>
              <span className="text-neutral-500">
                / {INDIVIDUAL.period} {INDIVIDUAL.gstLabel}
              </span>
            </div>
            <ul className="mt-6 space-y-3">
              {INDIVIDUAL.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-neutral-700">
                  <span aria-hidden className="mt-0.5 text-sm font-black" style={{ color: RED }}>
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={SITE.freeClass}
                className="rounded px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
                style={{ backgroundColor: RED }}
              >
                Start With A Free Class
              </Link>
              <a
                href={SITE.membershipCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-neutral-300 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition hover:bg-neutral-100"
              >
                Join Now
              </a>
            </div>
          </div>

          {/* Family table + calculator */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-neutral-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Family members</th>
                    <th className="px-4 py-3 font-semibold">Monthly total</th>
                    <th className="px-4 py-3 font-semibold">Average per person</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {FAMILY.rows.map((r) => (
                    <tr key={r.members}>
                      <td className="px-4 py-3 font-semibold tabular-nums">{r.members}</td>
                      <td className="px-4 py-3 tabular-nums">${money(r.monthly)}</td>
                      <td className="px-4 py-3 tabular-nums">${money(r.perPerson)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <FamilyCalculator />
          </div>
        </div>
        <p className="mt-6 text-xs text-neutral-500">{GST_NOTE}</p>
      </Section>

      {/* Membership FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white text-black">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Good To Know
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Membership Questions
            </h2>
          </div>
          <FaqAccordion items={MEMBERSHIP_FAQ} />
        </div>
      </section>

      {/* Final CTA */}
      <PricingCTA
        title="Three gyms. One membership."
        subtitle="Start with a free class, then join month-to-month. No long-term contract."
        primaryLabel="Join Now"
        primaryHref={SITE.membershipCheckout}
        primaryExternal
      />
    </>
  );
}
