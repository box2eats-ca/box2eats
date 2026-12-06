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
      audience="One-on-one coaching for any goal, whether you are brand new to training or working toward something specific."
    />
  );
}
