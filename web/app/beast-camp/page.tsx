import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/beast-camp.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-beast-camp.webp"
      featureImage="/photos/programs/beast-camp-tire-flip.webp"
      heroSubtitle="Beast Camp is a high-intensity, month-to-month training program designed to challenge your strength, conditioning, and mental toughness."
    />
  );
}
