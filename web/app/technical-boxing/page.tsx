import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/technical-boxing.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-technical-boxing.webp"
      featureImage="/photos/programs/technical-boxing-sparring.webp"
      heroSubtitle="Our Technical Training program is designed to improve boxing fundamentals through focused, coach-led instruction."
    />
  );
}
