import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/she-hits.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-she-hits.webp"
      featureImage="/photos/programs/she-hits-group.webp"
      heroSubtitle="She Hits is our women-only boxing program built for real confidence, real skill, and real community."
    />
  );
}
