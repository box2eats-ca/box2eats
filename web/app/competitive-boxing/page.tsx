import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ThreeGyms from "@/components/ThreeGyms";
import GetStarted from "@/components/GetStarted";
import { SITE } from "@/content/nav";
import PHOTOS from "@/content/photos";

const RED = "#E11D2A";
// Chamfered frame: top-left and bottom-right corners cut (matches the /about
// Our Story feature photo). The red corner-triangle sits on the outer wrapper.
const FRAME_CHAMFER =
  "polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)";
const CARD_CHAMFER = "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)";

// Real photos only, pulled from content/photos.ts. The ring sparring photo that
// used to be the hero is now reused in a What We Offer card.
const sparringPhoto = PHOTOS.programs.find(
  (p) => p.src === "/photos/programs/technical-boxing-sparring.webp",
)!;
const cornerPhoto = PHOTOS.coaches.find(
  (p) => p.src === "/photos/coaches/ring-corner-coaching.webp",
)!;
const drillPhoto = PHOTOS.programs.find(
  (p) => p.src === "/photos/programs/technical-boxing-partner-drill.webp",
)!;
const partnersPhoto = PHOTOS.programs.find(
  (p) => p.src === "/photos/programs/technical-boxing-partners.webp",
)!;

export const metadata: Metadata = {
  title: "Competitive Boxing & Fight Team | Box 2 Fit",
  description:
    "Box2Fit is a registered Boxing BC competitive boxing club with an active fight team. Technical boxing instruction, supervised sparring and amateur boxing development, for everyone from first-timers to competitors.",
};

// Factual services, drawn directly from brief section 6. Each paired with a real
// boxing photo (no duplicates across the page).
const OFFERINGS: { title: string; body: string; photo: { src: string; alt: string } }[] = [
  {
    title: "Technical Boxing Instruction",
    body: "Learn real boxing technique from the ground up, coached as the sport it is, not just a workout.",
    photo: partnersPhoto,
  },
  {
    title: "Footwork, Defence & Fundamentals",
    body: "Build the fundamentals that boxing is made of: footwork, defence, balance and clean punching mechanics.",
    photo: drillPhoto,
  },
  {
    title: "Supervised Sparring",
    body: "Put your skills to work in a controlled, supervised environment, guided by your coach when you are ready.",
    photo: sparringPhoto,
  },
  {
    title: "Amateur Boxing Development",
    body: "For athletes who want to develop and compete, we provide the coaching, training and environment to grow as a boxer.",
    photo: cornerPhoto,
  },
];

export default function Page() {
  return (
    <>
      <Hero
        title="More Than Fitness. We Are A Boxing Club."
        subtitle="Whether you're putting on boxing gloves for the first time or preparing to step into the ring, Box2Fit provides the coaching, training and environment to help you develop as a boxer."
        art="/photos/heroes/wire-competitive-boxing.webp"
        ctas={[{ label: "Start Your Boxing Journey", href: SITE.freeClass }]}
        align="center"
        compactTitle
        minH="60vh"
      />

      {/* Boxing BC affiliation: title left, feature image right. */}
      <section className="bg-white text-neutral-900">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                Registered With Boxing BC
              </p>
              <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 sm:text-4xl">
                A Registered Boxing BC Club
              </h2>
              <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-neutral-700">
                <p>
                  Box2Fit is a registered Boxing BC competitive boxing club with an active competitive
                  boxing team. We are not simply a fitness facility that incorporates boxing into
                  workouts. We teach the sport of boxing and provide opportunities for athletes to
                  develop and compete.
                </p>
                <p>
                  Our Boxing BC registration means we teach boxing as a sport, with real coaching and
                  real pathways for athletes who want to develop and compete.
                </p>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[560px]">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "1168 / 880", clipPath: FRAME_CHAMFER }}
                >
                  <Image
                    src="/photos/competitive/boxing-bc-ring-bg.webp"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 540px, 90vw"
                    className="object-cover"
                  />
                  {/* Real Boxing BC logo overlaid as its own element so it stays
                      crisp (capped at its natural 341px width). */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/boxingbc-logo-white.png"
                    alt="Boxing BC"
                    className="absolute top-1/2 left-1/2 w-[58%] max-w-[341px] -translate-x-1/2 -translate-y-1/2"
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
        </div>
      </section>

      {/* What we offer: four photo cards (image left, copy right), 2x2. */}
      <Section
        dark
        eyebrow="What We Offer"
        title="Real Boxing, Coached Properly"
        intro="Our competitive program is built on the same fundamentals we teach everyone, taken as far as you want to take them."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {OFFERINGS.map((o) => (
            <article
              key={o.title}
              className="relative overflow-hidden border border-white/10 bg-white/5"
              style={{ clipPath: CARD_CHAMFER }}
            >
              <div className="flex flex-col min-[420px]:flex-row">
                <div className="relative aspect-[16/9] w-full shrink-0 bg-[#171717] min-[420px]:aspect-auto min-[420px]:w-40 min-[420px]:self-stretch">
                  <Image
                    src={o.photo.src}
                    alt={o.photo.alt}
                    fill
                    sizes="(min-width: 420px) 160px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold uppercase tracking-tight sm:text-xl">{o.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">{o.body}</p>
                </div>
              </div>
              <span
                aria-hidden
                className="absolute right-0 bottom-0 h-7 w-7"
                style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />
            </article>
          ))}
        </div>

        {/* Client-brief note (verbatim), kept next to Supervised Sparring. */}
        <div className="mt-8 max-w-3xl space-y-2 text-sm leading-relaxed text-white/60">
          <p>
            Members are never required to spar or compete. Boxing for fitness and recreational boxing
            remain available to everyone.
          </p>
          <p>
            Competitive participation and sparring are subject to applicable Boxing BC registration,
            eligibility and coaching requirements.
          </p>
        </div>
      </Section>

      {/* How to join the competitive team */}
      <Section>
        <div className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            How To Join The Fight Team
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 sm:text-4xl">
            How To Join The Competitive Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            There is no shortcut and no pressure. It starts the same way it starts for everyone.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            [
              "Start with classes",
              "Begin in our boxing classes and build your fundamentals on the gym floor.",
            ],
            [
              "Talk to your coach",
              "When you are ready to take it further, talk to your coach about competitive boxing.",
            ],
            [
              "Meet the requirements",
              "Competitive participation is subject to Boxing BC registration, eligibility and coaching requirements.",
            ],
          ].map(([title, body], i) => (
            <li
              key={title}
              className="relative overflow-hidden border border-white/10 bg-[#111] p-6"
              style={{ clipPath: CARD_CHAMFER }}
            >
              <div className="mb-3 text-3xl font-black" style={{ color: RED }}>
                {i + 1}
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-white">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">{body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <Link
            href={SITE.freeClass}
            className="inline-block rounded px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: RED }}
          >
            Start Your Boxing Journey
          </Link>
          {/*
            "Meet Our Fight Team" button (brief suggested button) intentionally
            NOT rendered as a roster link: there is no fighter roster page and
            fighter profiles/photos/records require real client data. The single
            factual CTA above points at the free class instead.
          */}
        </div>
      </Section>

      {/*
        TODO (client to supply): the following need real client data and are
        intentionally not rendered until provided, to avoid inventing anything:
          - Fighter profiles, photographs, records and achievements.
          - Competitive coach names, bios and qualifications.
          - Fight photographs and highlight videos.
          - Upcoming boxing events and dates.
      */}

      <ThreeGyms />
      <GetStarted />
    </>
  );
}
