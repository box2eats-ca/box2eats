import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ThreeGyms from "@/components/ThreeGyms";
import { SITE } from "@/content/nav";
import PHOTOS from "@/content/photos";

const RED = "#E11D2A";

// Dedicated private training inquiry target (brief section 9 asks for a
// dedicated private training inquiry button).
const INQUIRY_HREF = "/contact";

export const metadata: Metadata = {
  title: "Private Boxing & Personal Training | Box 2 Fit",
  description:
    "One-on-one boxing and personal training at Box 2 Fit. Private coaching for every level, from first-timers to competitive athletes. Contact us for current pricing and availability.",
};

// Factual offerings pulled directly from the brief (section 9). No invented
// claims, prices or coach profiles.
const OFFERINGS = [
  {
    title: "One-on-One Boxing Lessons",
    body: "Private sessions focused entirely on you, your goals and your pace.",
  },
  {
    title: "Personal Fitness Training",
    body: "Individual training built around your fitness level and what you want to achieve.",
  },
  {
    title: "Beginner Boxing Instruction",
    body: "Start from the fundamentals with coaching that meets you where you are.",
  },
  {
    title: "Advanced Technical Boxing",
    body: "Sharpen footwork, defence and combinations with focused technical work.",
  },
  {
    title: "Competitive Boxing Development",
    body: "Dedicated preparation for athletes working toward competition.",
  },
];

// Good picks per the brief: a coaches ring-corner / partner-boxing image.
const heroImage =
  PHOTOS.coaches.find((p) => p.src.includes("ring-corner-coaching"))?.src ??
  PHOTOS.coaches[0].src;

export default function PrivateTrainingPage() {
  return (
    <>
      <Hero
        title="Private Boxing & Personal Training"
        subtitle="One-on-one coaching for every level, from your first lesson to competitive preparation."
        image={heroImage}
        ctas={[
          { label: "Private Training Inquiry", href: INQUIRY_HREF },
          { label: "Book a Free Group Class", href: SITE.freeClass },
        ]}
        align="left"
        minH="58vh"
      />

      {/* What we offer */}
      <Section
        eyebrow="What We Offer"
        title="Focused, Personalised Coaching"
        intro="Train one-on-one with a coach who tailors every session to you. Choose the focus that fits your goals."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map((item) => (
            <div
              key={item.title}
              className="relative flex flex-col overflow-hidden border border-black/10 bg-neutral-50 p-6"
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <h3
                className="text-lg font-black uppercase tracking-tight"
                style={{ color: RED }}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                {item.body}
              </p>
              <span
                aria-hidden
                className="absolute bottom-0 right-0 h-7 w-7"
                style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Who it's for */}
      <Section dark eyebrow="Who It's For" title="Every Level Welcome">
        <p className="max-w-3xl text-lg leading-relaxed text-white/85">
          Private training is for anyone who wants focused, personalised
          coaching, from first-timers taking their very first lesson to
          competitive athletes preparing to fight. Whatever your experience,
          your sessions are built around you.
        </p>
      </Section>

      {/* Pricing / packages: do NOT invent prices or tiers. */}
      <Section
        eyebrow="Pricing & Packages"
        title="Flexible Options Available"
      >
        {/* TODO (client to supply): private training prices and package options */}
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-black/80">
            Flexible one-on-one and package options are available. Contact us
            for current pricing and availability.
          </p>
          <div className="mt-8">
            <Link
              href={INQUIRY_HREF}
              className="inline-block rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Private Training Inquiry
            </Link>
          </div>
        </div>
      </Section>

      <ThreeGyms />

      {/* Closing inquiry CTA */}
      <Section dark center>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Ready To Train One-on-One?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Send us a private training inquiry and we will help you find the
            right coach, schedule and plan for your goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={INQUIRY_HREF}
              className="rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Private Training Inquiry
            </Link>
            <a
              href={SITE.phoneHref}
              className="rounded border border-white/30 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
            >
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
