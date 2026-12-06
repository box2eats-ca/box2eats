import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ClassCard from "@/components/ClassCard";
import PricingCTA from "@/components/PricingCTA";
import { PROGRAMS } from "@/content/programs";
import type { PageContent } from "@/content/types";
import homeData from "@/content/pages/home.json";

const home = homeData as PageContent;
const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "Box 2 Fit — Boxing & Fitness Studio in Cloverdale",
  description:
    "High-energy boxing and performance training for all levels across three locations. Classes, personal training, youth programs, Punch Out Parkinson's and on-demand workouts.",
};

const aboutText =
  home.blocks.find((b) => /more than a boxing gym/i.test(b.t))?.t ??
  "Box2Fit is more than a boxing gym. It's a family-driven boxing community built on passion, discipline and hard work.";

// Lead hero image: authentic bag-work shot from the live home page.
const heroImage = home.images[0];

export default function Home() {
  return (
    <>
      <Hero
        title={
          <>
            Step In.<br />Put In The Work.
          </>
        }
        subtitle="High-energy boxing and performance training for all levels. Three locations, one membership — find your program and start today."
        image={heroImage}
        ctas={[
          { label: "Join Now", href: "/online" },
          { label: "Explore Classes", href: "/classes" },
        ]}
        align="left"
        minH="78vh"
      />

      <Section
        eyebrow="Train Your Way"
        title="Programs For Every Level"
        intro="Boxing, strength and conditioning designed for all levels, goals and training styles."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.slice(0, 6).map((p) => (
            <ClassCard key={p.href} title={p.label} blurb={p.blurb} href={p.href} image={p.image} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/classes"
            className="inline-block rounded border-2 border-black px-7 py-3 text-sm font-bold uppercase tracking-wide transition hover:bg-black hover:text-white"
          >
            View All Classes
          </Link>
        </div>
      </Section>

      {/* Three locations band */}
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:grid-cols-3">
          {[
            ["Three Locations", "One Membership gives you access to the full Box2Fit experience across all of our gyms."],
            ["Coach-Led Training", "Every session is led by experienced coaches who meet you at your level."],
            ["A Real Community", "Family-driven, built on passion, discipline and hard work."],
          ].map(([h, p]) => (
            <div key={h}>
              <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
                {h}
              </h3>
              <p className="mt-2 text-white/75">{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Online + Box2Eats callouts */}
      <Section title="More Than The Mat">
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureCard
            title="Box 2 Fit Online"
            body="Stream boxing and fitness workouts on demand, anywhere. New sessions added regularly."
            href="/online"
            cta="Train Online"
          />
          <FeatureCard
            title="Box2Eats"
            body="Fresh, performance-focused meals built to support training intensity and recovery."
            href="/box2eats"
            cta="Explore Box2Eats"
          />
        </div>
      </Section>

      {/* About */}
      <Section dark eyebrow="About Box2Fit" title="A Boxing Family" center>
        <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-white/80">
          {aboutText}
        </p>
      </Section>

      <PricingCTA />
    </>
  );
}

function FeatureCard({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-black/10 bg-neutral-50 p-8 transition hover:border-black/30"
    >
      <h3 className="text-2xl font-black uppercase tracking-tight">{title}</h3>
      <p className="mt-2 text-black/70">{body}</p>
      <span className="mt-4 inline-block text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
        {cta} →
      </span>
    </Link>
  );
}
