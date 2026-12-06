import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/personal-training.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-personal-training.webp"
      featureImage="/programs/personal-training.webp"
      heroSubtitle="Our Personal Training program delivers customized, one-on-one or small-group coaching designed to help you reach your specific fitness goals efficiently and safely."
    />
  );
}
