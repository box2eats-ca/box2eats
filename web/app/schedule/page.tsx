import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/schedule.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description:
    content.metaDescription || "View the Box 2 Fit class timetable across our locations.",
};

export default function SchedulePage() {
  return (
    <>
      <Hero
        title="Our Schedule"
        subtitle="Find a class that fits your week. Drop in, book online, or start a membership."
        image={content.images[0]}
        minH="45vh"
      />
      <Section center title="Class Timetable" intro="Our current weekly schedule. Times may vary on holidays — call ahead to confirm.">
        <div className="space-y-6">
          {content.images.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt="Box 2 Fit class timetable"
              className="mx-auto w-full max-w-4xl rounded-lg border border-black/10"
            />
          ))}
        </div>
      </Section>
      <PricingCTA
        title="See a class you like?"
        subtitle="Book your spot or start a membership today."
        primaryLabel="Join Now"
      />
    </>
  );
}
