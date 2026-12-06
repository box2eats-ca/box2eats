import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FormsTabs from "@/components/FormsTabs";

export const metadata: Metadata = {
  title: "Forms | Box 2 Fit",
  description:
    "Complete your Box 2 Fit waiver and cancellation forms online before your first class.",
};

export default function FormsPage() {
  return (
    <>
      <Hero
        title="Forms"
        subtitle="Complete your waiver before your first session. Need to cancel a membership? Use the cancellation form."
        art="/photos/heroes/wire-forms.webp"
        minH="40vh"
      />
      <Section dark center title="Complete Your Forms">
        <FormsTabs />
      </Section>
    </>
  );
}
