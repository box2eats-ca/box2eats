import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ThreeGyms from "@/components/ThreeGyms";
import GetStarted from "@/components/GetStarted";
import { SITE } from "@/content/nav";
import { BOXING_BC_LOGO } from "@/content/affiliations";
import PHOTOS from "@/content/photos";

const RED = "#E11D2A";

// Real photos only, pulled from content/photos.ts.
const heroPhoto = PHOTOS.programs.find(
  (p) => p.src === "/photos/programs/technical-boxing-sparring.webp",
)!;
const cornerPhoto = PHOTOS.coaches.find(
  (p) => p.src === "/photos/coaches/ring-corner-coaching.webp",
)!;
const drillPhoto = PHOTOS.programs.find(
  (p) => p.src === "/photos/programs/technical-boxing-partner-drill.webp",
)!;

export const metadata: Metadata = {
  title: "Competitive Boxing & Fight Team | Box 2 Fit",
  description:
    "Box2Fit is a registered Boxing BC competitive boxing club with an active fight team. Technical boxing instruction, supervised sparring and amateur boxing development, for everyone from first-timers to competitors.",
};

// Factual services, drawn directly from brief section 6.
const OFFERINGS: { title: string; body: string }[] = [
  {
    title: "Technical Boxing Instruction",
    body: "Learn real boxing technique from the ground up, coached as the sport it is, not just a workout.",
  },
  {
    title: "Footwork, Defence & Fundamentals",
    body: "Build the fundamentals that boxing is made of: footwork, defence, balance and clean punching mechanics.",
  },
  {
    title: "Supervised Sparring",
    body: "Put your skills to work in a controlled, supervised environment, guided by your coach when you are ready.",
  },
  {
    title: "Amateur Boxing Development",
    body: "For athletes who want to develop and compete, we provide the coaching, training and environment to grow as a boxer.",
  },
];

export default function Page() {
  return (
    <>
      <Hero
        title="More Than Fitness. We Are A Boxing Club."
        subtitle="Whether you're putting on boxing gloves for the first time or preparing to step into the ring, Box2Fit provides the coaching, training and environment to help you develop as a boxer."
        image={heroPhoto.src}
        ctas={[{ label: "Start Your Boxing Journey", href: SITE.freeClass }]}
        align="left"
        minH="60vh"
      />

      {/* Boxing BC affiliation block */}
      <Section
        eyebrow="Registered With Boxing BC"
        title="A Registered Boxing BC Club"
        intro="Box2Fit is a registered Boxing BC competitive boxing club with an active competitive boxing team. We are not simply a fitness facility that incorporates boxing into workouts. We teach the sport of boxing and provide opportunities for athletes to develop and compete."
      >
        <div
          className="relative overflow-hidden flex flex-col items-start gap-6 border border-black/10 bg-neutral-50 p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
        >
          {BOXING_BC_LOGO ? (
            // Official Boxing BC color wordmark on a white proof panel. Shown
            // only when BOXING_BC_LOGO is set; swap back to the text badge by
            // clearing BOXING_BC_LOGO in content/affiliations.ts.
            <div className="flex shrink-0 items-center justify-center rounded bg-white px-5 py-4 ring-1 ring-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BOXING_BC_LOGO}
                alt="Boxing BC"
                className="h-16 w-auto"
              />
            </div>
          ) : (
            <div
              className="shrink-0 rounded px-5 py-4 text-sm font-bold uppercase tracking-widest text-white"
              style={{ backgroundColor: RED }}
            >
              Registered With Boxing BC
            </div>
          )}
          <p className="text-base leading-relaxed text-black/75">
            Our Boxing BC registration means we teach boxing as a sport, with
            real coaching and real pathways for athletes who want to develop
            and compete.
          </p>
        </div>
      </Section>

      {/* What we offer */}
      <Section
        dark
        eyebrow="What We Offer"
        title="Real Boxing, Coached Properly"
        intro="Our competitive program is built on the same fundamentals we teach everyone, taken as far as you want to take them."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {OFFERINGS.map((o) => (
            <div
              key={o.title}
              className="relative overflow-hidden border border-white/10 bg-white/5 p-6"
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <h3 className="text-xl font-bold uppercase tracking-tight">
                {o.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                {o.body}
              </p>
              <span aria-hidden className="absolute bottom-0 right-0 h-7 w-7" style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cornerPhoto.src}
            alt={cornerPhoto.alt}
            className="h-64 w-full rounded object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={drillPhoto.src}
            alt={drillPhoto.alt}
            className="h-64 w-full rounded object-cover"
          />
        </div>
      </Section>

      {/* Important factual note: nobody is required to spar or compete */}
      <Section>
        <div
          className="relative overflow-hidden border border-black/10 bg-neutral-50 p-6 sm:p-8"
          style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
        >
          <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Boxing For Everyone
          </h2>
          <p className="mt-4 text-base leading-relaxed text-black/75">
            Members are never required to spar or compete. Boxing for fitness
            and recreational boxing remain available to everyone.
          </p>
          <p className="mt-3 text-base leading-relaxed text-black/75">
            Competitive participation and sparring are subject to applicable
            Boxing BC registration, eligibility and coaching requirements.
          </p>
          <span aria-hidden className="absolute bottom-0 right-0 h-7 w-7" style={{ backgroundColor: RED, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
        </div>
      </Section>

      {/* How to join the competitive team */}
      <Section
        dark
        eyebrow="How To Join The Fight Team"
        title="How To Join The Competitive Team"
        intro="There is no shortcut and no pressure. It starts the same way it starts for everyone."
      >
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
              className="relative overflow-hidden border border-white/10 bg-white/5 p-6"
              style={{ clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)" }}
            >
              <div
                className="mb-3 text-3xl font-black"
                style={{ color: RED }}
              >
                {i + 1}
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">
                {body}
              </p>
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
