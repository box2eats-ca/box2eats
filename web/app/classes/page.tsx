import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ClassCard from "@/components/ClassCard";
import PricingCTA from "@/components/PricingCTA";
import { PROGRAMS, EXTRA_PROGRAMS } from "@/content/programs";

export const metadata: Metadata = {
  title: "Our Classes | Box 2 Fit",
  description:
    "Boxing, fitness, youth and specialty classes at Box 2 Fit - find the program that fits your goals.",
};

export default function ClassesPage() {
  return (
    <>
      <Hero
        title="Our Classes"
        subtitle="Boxing, strength and conditioning programs designed for all levels, goals and training styles. Find yours."
        art="/photos/heroes/wire-classes.webp"
        minH="45vh"
      />
      <Section
        title="Programs"
        intro="From first-timers to competitors - every program is coach-led and built to push you."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...PROGRAMS, ...EXTRA_PROGRAMS].map((p) => (
            <ClassCard
              key={p.href}
              title={p.label}
              blurb={p.blurb}
              href={p.href}
              image={p.image}
            />
          ))}
        </div>
      </Section>
      <PricingCTA />
    </>
  );
}
