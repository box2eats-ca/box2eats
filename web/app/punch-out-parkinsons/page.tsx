import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/punch-out-parkinsons.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-punch-out-parkinsons.webp"
      heroSubtitle="Punch-Out Parkinson’s is a non-contact boxing and movement program designed to help individuals living with Parkinson’s disease stay active, confident, and engaged."
      audience="Free non-contact boxing, exercise and community for individuals living with Parkinson's."
    />
  );
}
