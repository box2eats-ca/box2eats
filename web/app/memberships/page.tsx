import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import PricingStepper from "@/components/PricingStepper";
import FaqAccordion from "@/components/FaqAccordion";
import { FAMILY, GST_NOTE } from "@/content/pricing";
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
        art="/photos/heroes/wire-memberships.webp"
        align="center"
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
        center
        className="border-b border-neutral-200"
      >
        <PricingStepper />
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
