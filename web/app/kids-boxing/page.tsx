import type { Metadata } from "next";
import ProgramPage, { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/kids-boxing.json";

const content = data as PageContent;

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description: content.metaDescription,
};

export default function Page() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-kids-boxing.webp"
      featureImage="/photos/programs/kids-boxing-speed-bag.webp"
      heroSubtitle="Kids Boxing is a fun, structured program designed to help children build confidence, coordination, strength, and discipline in a safe and supportive environment."
    />
  );
}
