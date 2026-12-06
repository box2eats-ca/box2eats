import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/fitness-boxing.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-fitness-boxing.webp"
      featureImage="/photos/programs/fitness-boxing-shadow.webp"
      heroSubtitle="Our Fitness Boxing program delivers a high-energy, full-body workout that combines boxing-based cardio, strength training, and conditioning."
    />
  );
}
