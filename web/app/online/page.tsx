import type { Metadata } from "next";
import ProgramPage from "@/components/ProgramPage";
import Section from "@/components/Section";
import EmbedFrame from "@/components/EmbedFrame";
import PricingCTA from "@/components/PricingCTA";
import type { PageContent } from "@/content/types";
import { SITE } from "@/content/nav";
import data from "@/content/pages/online.json";

const content = data as PageContent;

// Featured on-demand library (Arketa embed). Kept from the previous page and
// shown as its own section, anchored by the hero "Browse Library" CTA.
const ARKETA_VIDEOS = "https://app.arketa.co/iframe/box2fitcom/videos?showFeatured=true";

export const metadata: Metadata = {
  title: "Box 2 Fit Online | Train On Demand",
  description:
    "Stream Box 2 Fit boxing and fitness workouts on demand, anywhere. Start your online membership today.",
};

export default function OnlinePage() {
  return (
    <ProgramPage
      content={content}
      heroArt="/photos/heroes/wire-online.webp"
      heroTitle="Box 2 Fit Online"
      heroSubtitle="Join Box 2 Fit members all around the world from the convenience of your home everyday."
      ctas={[
        { label: "Start Membership", href: SITE.membershipCheckout, external: true },
        { label: "Browse Library", href: "#library" },
      ]}
      afterExpect={
        <Section
          id="library"
          dark
          center
          title="On-Demand Library"
          intro="Browse featured workouts. Membership unlocks the full library."
        >
          <EmbedFrame
            src={ARKETA_VIDEOS}
            title="Box 2 Fit on-demand video library"
            height={720}
            fallbackHref="https://app.arketa.co/box2fitcom/videos"
            dark
          />
        </Section>
      }
      footer={
        <PricingCTA
          title="Go all-in with Box 2 Fit Online"
          subtitle="Unlimited on-demand workouts, streamed anywhere."
          primaryLabel="Start Membership"
          primaryHref={SITE.membershipCheckout}
        />
      }
    />
  );
}
