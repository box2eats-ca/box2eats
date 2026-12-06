import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import GetStarted from "@/components/GetStarted";
import { LOCATIONS } from "@/content/locations";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";
// Feature-photo frame: top-left + bottom-right chamfer, red corner-triangle on
// the outer wrapper (matches the /about Our Story and /competitive-boxing BC
// frames).
const FRAME_CHAMFER =
  "polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)";

// Per-city copy for each gym. The hero uses the gym's own barbed-wire art and
// the Visit Us section uses its exterior photo (both from content/locations.ts).
const DETAILS: Record<
  string,
  { metaDescription: string; intro: string }
> = {
  "white-rock": {
    metaDescription:
      "Box2Fit White Rock is a real boxing and fitness gym on Finley Street in White Rock, BC. Group boxing, kids and youth programs, She Hits and more. Your first class is free, and one membership covers all three Box2Fit gyms.",
    intro:
      "Box2Fit White Rock is one of our three Metro Vancouver gyms. Train real boxing and fitness with a community that pushes you, close to home in White Rock.",
  },
  "langley-bypass": {
    metaDescription:
      "Box2Fit Langley Bypass is a real boxing and fitness gym on the Langley Bypass in Langley, BC. Group boxing, kids and youth programs, She Hits and more. Your first class is free, and one membership covers all three Box2Fit gyms.",
    intro:
      "Box2Fit Langley Bypass is one of our three Metro Vancouver gyms. Train real boxing and fitness with a community that pushes you, right on the Langley Bypass.",
  },
  cloverdale: {
    metaDescription:
      "Box2Fit Cloverdale is a real boxing and fitness gym on 64 Avenue in Cloverdale, BC. Group boxing, kids and youth programs, She Hits and more. Your first class is free, and one membership covers all three Box2Fit gyms.",
    intro:
      "Box2Fit Cloverdale is one of our three Metro Vancouver gyms. Train real boxing and fitness with a community that pushes you, right in Cloverdale.",
  },
};

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

// This route is URL-specific from the hero (above the fold) down: the title,
// address, intro and exterior photo all depend on the slug, and only the two
// trailing static sections are shared across gyms. Per the Next docs
// (messages/instant-shell-url-data.md), generateStaticParams does not clear the
// instant-navigation insight, and wrapping the URL read in <Suspense> would put
// the hero behind an empty above-the-fold shell. The documented fix for "the
// route needs URL data high in the tree and cannot provide a shared App Shell"
// is to let the segment block. The pages still prerender statically.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  const detail = DETAILS[slug];
  if (!loc || !detail) {
    return { title: "Location Not Found | Box 2 Fit" };
  }
  return {
    title: `Box2Fit ${loc.city} | Boxing & Fitness Gym in ${loc.city}, BC`,
    description: detail.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  const detail = DETAILS[slug];
  if (!loc || !detail) notFound();

  const others = LOCATIONS.filter((l) => l.slug !== slug);

  return (
    <>
      <Hero
        title={loc.name}
        subtitle={loc.address}
        art={loc.heroArt}
        ctas={[
          { label: "Book Your Free Class", href: SITE.freeClass },
          { label: "View Class Schedules", href: "/schedule" },
        ]}
        align="center"
        minH="58vh"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left: the Visit Us copy, stacked */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Visit Us
            </p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Find Box2Fit {loc.city}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black/70">{detail.intro}</p>

            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                Address
              </p>
              <p className="mt-2 text-lg leading-relaxed text-black/80">{loc.address}</p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded px-6 py-3 uppercase tracking-wide text-white transition hover:brightness-110"
                  style={{ backgroundColor: RED }}
                >
                  Get Directions
                </a>
                <a
                  href={SITE.phoneHref}
                  className="rounded border border-black/20 px-6 py-3 uppercase tracking-wide text-black transition hover:bg-black/5"
                >
                  Call {SITE.phone}
                </a>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                One Membership, All Three Gyms
              </p>
              <p className="mt-2 text-base leading-relaxed text-black/80">
                Your Box2Fit membership is not tied to a single gym. Train here in {loc.city}, or drop
                in at either of our other two locations whenever it suits you:
              </p>
              <ul className="mt-4 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/locations/${o.slug}`}
                      className="font-semibold underline underline-offset-4 hover:opacity-70"
                    >
                      {o.name}
                    </Link>
                    <span className="text-black/60"> · {o.address}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: this gym's exterior photo, chamfered with the red triangle.
              Stacks below the text on mobile. */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px]">
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "4 / 3", clipPath: FRAME_CHAMFER }}
              >
                <Image
                  src={loc.exterior}
                  alt={`${loc.name} gym exterior`}
                  fill
                  sizes="(min-width: 1024px) 540px, 90vw"
                  className="object-cover"
                />
              </div>
              <span
                aria-hidden
                className="absolute top-0 right-0 h-0 w-0"
                style={{
                  borderStyle: "solid",
                  borderWidth: "0 34px 34px 0",
                  borderColor: `transparent ${RED} transparent transparent`,
                }}
              />
            </div>
          </div>
        </div>
      </Section>

      {/*
        TODO (client to supply): gym-specific photographs and video for this
        location. The hero above uses a real, representative Box2Fit photo, not
        one verified to be this exact gym, so no gym-specific gallery is shown.
      */}
      {/* TODO (client to supply): parking and entrance instructions for this gym. */}
      {/* TODO (client to supply): the coaching team / coach bios for this gym. */}
      {/* TODO (client to supply): Google reviews / ratings for this gym. */}
      {/* TODO (client to supply): staffed hours / class times specific to this gym. */}

      <Section
        dark
        eyebrow="Train Here"
        title="Programs & Schedules"
        intro="Every Box2Fit program runs across our three gyms. Explore what we offer and find a class time that fits your week."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/classes"
            className="group relative flex flex-col overflow-hidden border border-white/15 bg-neutral-950 p-6 transition hover:border-white/40"
            style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
          >
            <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
              Available Programs
            </h3>
            <p className="mt-2 flex-1 text-sm text-white/70">
              Boxing and fitness, technical boxing, She Hits women&rsquo;s boxing, kids and youth
              programs, Beast Camp, personal training and more.
            </p>
            <span className="mt-4 text-sm font-semibold uppercase tracking-wide underline underline-offset-4 group-hover:opacity-70">
              View all programs
            </span>
          </Link>

          <Link
            href="/schedule"
            className="group relative flex flex-col overflow-hidden border border-white/15 bg-neutral-950 p-6 transition hover:border-white/40"
            style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
          >
            <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: RED }}>
              Class Schedules
            </h3>
            <p className="mt-2 flex-1 text-sm text-white/70">
              See the full weekly class schedule and plan your first session.
            </p>
            <span className="mt-4 text-sm font-semibold uppercase tracking-wide underline underline-offset-4 group-hover:opacity-70">
              View schedules
            </span>
          </Link>
        </div>
      </Section>

      <GetStarted />
    </>
  );
}
