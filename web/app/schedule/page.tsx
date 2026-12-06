import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PricingCTA from "@/components/PricingCTA";
import { cleanTitle } from "@/components/ProgramPage";
import type { PageContent } from "@/content/types";
import data from "@/content/pages/schedule.json";

const content = data as PageContent;

// Pull the three locations (name + address) out of the scraped blocks so the
// schedule page carries accessible, text-based location info — the class times
// themselves live inside the timetable images (as on the original site).
const LOCATIONS = (() => {
  // Photos: content.images[0] and the last are decorative barbed-wire graphics;
  // the middle ones are the three gym building exteriors, in location order.
  const photos = content.images.filter((s) => /\/0[1-3]\./.test(s));
  const out: { name: string; address: string; photo?: string }[] = [];
  let idx = 0;
  content.blocks.forEach((b, i) => {
    if (b.tag === "h3" && /^box2fit\s*-/i.test(b.t)) {
      const next = content.blocks[i + 1];
      out.push({
        name: b.t.replace(/^box2fit\s*-\s*/i, "BOX2FIT — "),
        address: next && next.tag === "p" ? next.t : "",
        photo: photos[idx++],
      });
    }
  });
  return out;
})();

export const metadata: Metadata = {
  title: `${cleanTitle(content.title)} | Box 2 Fit`,
  description:
    content.metaDescription || "View the Box 2 Fit class timetable across our three locations: White Rock, Cloverdale and Langley.",
};

export default function SchedulePage() {
  return (
    <>
      <Hero
        title="Our Schedule"
        subtitle="Find a class that fits your week. Drop in, book online, or start a membership."
        image={content.images[0]}
        minH="45vh"
      />
      {LOCATIONS.length > 0 && (
        <Section center title="Our Locations" intro="One membership gives you access across all three Box 2 Fit gyms.">
          <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <li key={loc.name} className="overflow-hidden rounded-lg border border-black/10">
                {loc.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={loc.photo}
                    alt={`${loc.name} gym exterior`}
                    loading="lazy"
                    className="h-44 w-full bg-neutral-100 object-cover"
                  />
                )}
                <div className="p-5 text-center">
                  <h3 className="text-base font-black uppercase tracking-tight">{loc.name}</h3>
                  {loc.address && <p className="mt-2 text-sm text-black/70">{loc.address}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section dark center title="Class Times">
        <p className="mx-auto max-w-2xl text-center text-lg text-white/80">
          For the current weekly class schedule at each location, call{" "}
          <a href="tel:+17783846284" className="font-semibold underline">
            (778) 384-6284
          </a>{" "}
          or drop in — our team will help you find a class that fits your week.
        </p>
      </Section>
      <PricingCTA
        title="See a class you like?"
        subtitle="Book your spot or start a membership today."
        primaryLabel="Join Now"
      />
    </>
  );
}
