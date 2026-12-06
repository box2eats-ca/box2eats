import type { Metadata } from "next";
import Image from "next/image";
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
        art="/photos/heroes/wire-about.webp"
        align="center"
        minH="56vh"
        ctas={[{ label: "Start With A Free Class", href: SITE.freeClass }]}
      />

      {/* Our story: real site About copy, used verbatim. Light two-column with a
          real community photo on the right. */}
      <section className="scroll-mt-24 bg-white text-neutral-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                Our Story
              </p>
              <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 sm:text-4xl">
                Where It Started
              </h2>
              <div className="mt-5 max-w-xl space-y-5 text-lg leading-relaxed text-neutral-700">
                <p>
                  Box2Fit is more than a boxing gym. It&apos;s a family-driven boxing community built on
                  passion, hard work, and growth.
                </p>
                <p>
                  What started over ten years ago as a father and daughter training together in a park
                  has grown into three thriving boxing clubs rooted in a love for the sport.
                </p>
                <p>
                  Today, our team of dedicated coaches combines world-class training with that same
                  family-first foundation, helping men, women, and children build strength, confidence,
                  and skill in a supportive, high-energy environment.
                </p>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[535px]">
                <div
                  className="relative aspect-square overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)",
                  }}
                >
                  <Image
                    src={PHOTOS.community[0].src}
                    alt={PHOTOS.community[0].alt}
                    fill
                    sizes="(min-width: 1024px) 480px, (min-width: 640px) 70vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <span
                  aria-hidden
                  className="absolute right-0 top-0 h-0 w-0"
                  style={{
                    borderStyle: "solid",
                    borderWidth: "0 34px 34px 0",
                    borderColor: `transparent ${RED} transparent transparent`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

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
