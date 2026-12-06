import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import { SITE } from "@/content/nav";
import PHOTOS from "@/content/photos";

const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "About - Box 2 Fit",
  description:
    "Box2Fit is a family-driven boxing community built on passion, hard work and growth. What started as a father and daughter training in a park is now three thriving boxing clubs.",
};

// Values derived only from stated facts: family-driven, passion, discipline,
// hard work, beginners always welcome, a registered Boxing BC boxing club,
// recreational and competitive boxing. No invented claims.
const VALUES = [
  {
    title: "Family First",
    body: "We are a family-driven community. That same family-first foundation shapes how we coach and how we train together.",
  },
  {
    title: "Passion & Hard Work",
    body: "Built on passion, hard work and growth, rooted in a genuine love for the sport of boxing.",
  },
  {
    title: "Beginners Always Welcome",
    body: "Men, women and children of all levels train here. Complete beginners are always welcome.",
  },
  {
    title: "A Real Boxing Club",
    body: "A registered Boxing BC boxing club offering both recreational and competitive boxing.",
  },
];

// Real-photo gallery: community + coaches imagery, decorative only.
const GALLERY = [...PHOTOS.community, ...PHOTOS.coaches];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="A Boxing Family"
        subtitle="More than a boxing gym. A family-driven community built on passion, hard work and growth."
        image={PHOTOS.community[0].src}
        align="left"
        minH="56vh"
        ctas={[{ label: "Start With A Free Class", href: SITE.freeClass }]}
      />

      {/* Our story: real site About copy, used verbatim (split into paragraphs). */}
      <Section dark eyebrow="Our Story" title="Where It Started">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-white/85">
          <p>
            Box2Fit is more than a boxing gym. It&apos;s a family-driven boxing community built on
            passion, hard work, and growth.
          </p>
          <p>
            What started over ten years ago as a father and daughter training together in a park has
            grown into three thriving boxing clubs rooted in a love for the sport.
          </p>
          <p>
            Today, our team of dedicated coaches combines world-class training with that same
            family-first foundation, helping men, women, and children build strength, confidence, and
            skill in a supportive, high-energy environment.
          </p>
        </div>
      </Section>

      {/* Our values */}
      <Section
        eyebrow="What We Stand For"
        title="Our Values"
        intro="Everything we do comes back to the same foundation we started with."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="relative flex flex-col overflow-hidden border border-black/10 bg-neutral-50 p-6"
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <h3 className="text-lg font-black uppercase tracking-tight">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/70">{v.body}</p>
              <span
                aria-hidden
                className="absolute bottom-0 right-0 h-7 w-7"
                style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Our coaches: generic line only. No individual bios yet. */}
      <Section dark center title="Our Coaches" eyebrow="The Team">
        <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-white/80">
          Our team of dedicated coaches combines world-class training with a family-first foundation,
          helping every member build strength, confidence and skill.
        </p>
        {/* TODO (client to supply): individual coach profiles - names, photos,
            experience, qualifications and competitive backgrounds. We have no
            real coach bios yet, so none are shown. */}
      </Section>

      {/* Real-photo gallery (decorative) */}
      <section className="bg-black">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 py-16 sm:grid-cols-4">
          {GALLERY.map((photo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              className="h-48 w-full rounded object-cover sm:h-56"
            />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <PricingCTA
        title="Come train with us"
        subtitle="Your first group class is free. All ages, all levels, no experience necessary."
        primaryLabel="Book Your Free Class"
        primaryHref={SITE.freeClass}
        primaryExternal={false}
      />
    </>
  );
}
