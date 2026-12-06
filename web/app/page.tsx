import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import ClassCard from "@/components/ClassCard";
import PricingCTA from "@/components/PricingCTA";
import VideoBackground from "@/components/VideoBackground";
import { PROGRAMS } from "@/content/programs";
import { SITE } from "@/content/nav";
import type { PageContent } from "@/content/types";
import homeData from "@/content/pages/home.json";

const home = homeData as PageContent;
const RED = "#E11D2A";

export const metadata: Metadata = {
  title: "Box 2 Fit - Boxing & Fitness Studio in Cloverdale",
  description:
    "High-energy boxing and performance training for all levels across three locations. Classes, personal training, youth programs, Punch Out Parkinson's and on-demand workouts.",
};

const aboutText =
  home.blocks.find((b) => /more than a boxing gym/i.test(b.t))?.t ??
  "Box2Fit is more than a boxing gym. It's a family-driven boxing community built on passion, discipline and hard work.";

export default function Home() {
  return (
    <>
      <VideoBackground videoSrc="/video/hero.mp4" poster="/img/home/00.png" minH="82vh">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/box2fit-logo.png" alt="Box 2 Fit" className="mx-auto mb-6 h-14 w-auto sm:h-20" />
        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          Three Gyms. One Membership. One Community.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
          High-energy boxing and performance training for all levels. Step in, put in the work, and level up.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={SITE.membershipCheckout}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: RED }}
          >
            Free Trial
          </a>
          <Link
            href="/schedule"
            className="self-center text-sm font-bold uppercase tracking-wide text-white underline underline-offset-4 hover:text-white/80"
          >
            View Schedule
          </Link>
        </div>
      </VideoBackground>

      {/* Programs - dark */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                Train Your Way
              </p>
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                Programs For Every Level
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Boxing, strength and conditioning designed for all levels, goals and training styles.
              </p>
            </div>
            <Link
              href="/classes"
              className="shrink-0 rounded border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
            >
              View All Classes
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.slice(0, 6).map((p) => (
              <ClassCard key={p.href} title={p.label} blurb={p.blurb} href={p.href} image={p.image} />
            ))}
          </div>
        </div>
      </section>

      {/* Three locations band */}
      <section className="border-t border-white/10 bg-black text-white">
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

      {/* Online + Box2Eats callouts - dark */}
      <section className="border-t border-white/10 bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <h2 className="mb-8 text-3xl font-black uppercase tracking-tight sm:text-4xl">More Than The Mat</h2>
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
        </div>
      </section>

      {/* About */}
      <Section dark eyebrow="About Box2Fit" title="A Boxing Family" center>
        <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-white/80">{aboutText}</p>
      </Section>

      <PricingCTA />
    </>
  );
}

function FeatureCard({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-white/15 bg-neutral-950 p-8 transition hover:border-white/40"
    >
      <h3 className="text-2xl font-black uppercase tracking-tight">{title}</h3>
      <p className="mt-2 text-white/70">{body}</p>
      <span className="mt-4 inline-block text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
        {cta} →
      </span>
    </Link>
  );
}
