import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/box2eats.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/art-box2eats.webp"
      heroSubtitle="Box2Eats delivers chef-prepared, performance-focused meals designed to support active lifestyles, busy schedules, and real results."
      featureImage="/img/box2eats/01.png"
      galleryEyebrow="Inside Box2Eats"
      galleryLine="A look at the chef-prepared meals that fuel training, recovery and performance."
    />
  );
}
