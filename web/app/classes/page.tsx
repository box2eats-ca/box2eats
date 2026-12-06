import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ProgramsGrid from "@/components/ProgramsGrid";
import PricingCTA from "@/components/PricingCTA";
import { ALL_PROGRAMS, PROGRAM_CATEGORIES } from "@/content/programs";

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
        eyebrow="Our Programs"
        title="Programs"
        intro="From first-timers to competitors, every program is coach-led and built to push you."
      >
        <ProgramsGrid programs={ALL_PROGRAMS} categories={PROGRAM_CATEGORIES} />
      </Section>
      <PricingCTA />
    </>
  );
}
