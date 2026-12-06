import type { Metadata } from "next";
import Section from "@/components/Section";
import VideoBackground from "@/components/VideoBackground";
import EmbedFrame from "@/components/EmbedFrame";
import PricingCTA from "@/components/PricingCTA";
import { SITE } from "@/content/nav";

export const metadata: Metadata = {
  title: "Box 2 Fit Online - Train On Demand",
  description:
    "Stream Box 2 Fit boxing and fitness workouts on demand, anywhere. Start your online membership today.",
};

const ARKETA_VIDEOS = "https://app.arketa.co/iframe/box2fitcom/videos?showFeatured=true";

export default function OnlinePage() {
  return (
    <>
      <VideoBackground youtubeId="HaKZfPhyqR0" minH="70vh">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: "#E11D2A" }}>
          Box 2 Fit Online
        </p>
        <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Train On Demand,
          <br />
          Anywhere
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
          Stream our boxing and fitness workouts whenever you want. New sessions
          added regularly &mdash; all levels welcome.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={SITE.membershipCheckout}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: "#E11D2A" }}
          >
            Start Membership
          </a>
          <a
            href="#library"
            className="rounded border border-white/30 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
          >
            Browse Library
          </a>
        </div>
      </VideoBackground>

      <Section id="library" center title="On-Demand Library" intro="Browse featured workouts. Membership unlocks the full library.">
        <EmbedFrame
          src={ARKETA_VIDEOS}
          title="Box 2 Fit on-demand video library"
          height={720}
          fallbackHref="https://app.arketa.co/box2fitcom/videos"
        />
      </Section>

      <PricingCTA
        title="Go all-in with Box 2 Fit Online"
        subtitle="Unlimited on-demand workouts, streamed anywhere."
        primaryLabel="Start Membership"
        primaryHref={SITE.membershipCheckout}
      />
    </>
  );
}
