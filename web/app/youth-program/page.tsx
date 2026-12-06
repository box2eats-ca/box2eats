import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/youth-program.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-youth-program.webp"
      featureImage="/photos/programs/youth-boxing-heavy-bags.webp"
      heroSubtitle="Our Youth Program is designed to help kids and teens build confidence, discipline, and strength through structured boxing and fitness training."
    />
  );
}
