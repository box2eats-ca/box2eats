import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FaqDark from "@/components/FaqDark";
import { FAQ } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ | Box 2 Fit",
  description:
    "Answers to common questions about Box 2 Fit boxing classes, memberships, family discounts, locations and getting started.",
};

// FAQPage structured data, built from the same FAQ source.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about training, memberships and getting started at Box 2 Fit."
        minH="40vh"
      />
      <Section eyebrow="Good To Know" title="Your Questions, Answered">
        <div className="max-w-3xl">
          <FaqDark items={FAQ} />
        </div>
      </Section>
    </>
  );
}
