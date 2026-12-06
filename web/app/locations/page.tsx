import type { Metadata } from "next";
import Hero from "@/components/Hero";
import LocationsGyms from "./LocationsGyms";
import GetStarted from "@/components/GetStarted";
import { SITE } from "@/content/nav";

export const metadata: Metadata = {
  title: "Our Locations | Box2Fit Boxing & Fitness Gyms in Metro Vancouver, BC",
  description:
    "Box2Fit has three boxing and fitness gyms across Metro Vancouver: White Rock, Langley Bypass and Cloverdale. One membership gives you access to all three.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <Hero
        title="Our Locations"
        subtitle="One membership, three gyms. Train at White Rock, Langley Bypass or Cloverdale, whichever works best for your schedule and your week."
        art="/photos/heroes/wire-locations.webp"
        ctas={[
          { label: "Book Your Free Class", href: SITE.freeClass },
          { label: "View Class Schedules", href: "/schedule" },
        ]}
        align="center"
        minH="58vh"
      />

      <LocationsGyms />

      <GetStarted />
    </>
  );
}
