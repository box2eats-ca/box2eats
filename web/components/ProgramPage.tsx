import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import ThreeGyms from "@/components/ThreeGyms";
import GetStarted from "@/components/GetStarted";
import ExpectAccordion, { type ExpectFaq } from "@/components/ExpectAccordion";
import type { PageContent, ContentBlock } from "@/content/types";

type ProgramPageProps = {
  content: PageContent;
  heroImage?: string;
  /** Decorative barbed-wire hero art. When set, the hero renders the centred
   *  art instead of a photo. Only /punch-out-parkinsons uses it. */
  heroArt?: string;
  /** Override the hero subtitle. Defaults to the lead paragraph; when set, the
   *  full lead paragraph is kept in the What To Expect body so nothing is lost. */
  heroSubtitle?: string;
  /** Real photo shown beside the What To Expect intro. Pass a curated real photo
   *  (PHOTOS / PROGRAM_CARD_IMAGES) rather than relying on content.images, whose
   *  first entries are the decorative barbed-wire plates. Falls back to the first
   *  real gallery photo when omitted. */
  featureImage?: string;
  /** Override the hero headline. Defaults to the cleaned page title; pass this
   *  when the scraped title is unusable (e.g. /online). */
  heroTitle?: ReactNode;
  /** Override the hero CTAs. Defaults to Book Your Free Class + View Schedule. */
  ctas?: { label: string; href: string; external?: boolean }[];
  /** Gallery intro copy. Defaults suit a boxing class; override for other pages. */
  galleryEyebrow?: string;
  galleryLine?: string;
  /** Extra section rendered right after What To Expect (e.g. the /online library
   *  embed). */
  afterExpect?: ReactNode;
  /** Extra section rendered after the appended modules (e.g. a closing CTA). */
  footer?: ReactNode;
  /** Append the boxing "three gyms" + "get started" modules. Off for non-program
   *  pages such as Box2Eats. */
  appendModules?: boolean;
};

const RED = "#E11D2A";
// Feature-photo frame: chamfer on the top-left and bottom-right corners.
const FRAME_CHAMFER =
  "polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)";
// Red corner-triangle, top-right of the feature photo.
const TRI_CLIP = "polygon(100% 0, 0 0, 100% 100%)";

// Images kept out of the feature photo and the gallery, so only clean real
// photos show. The barbed-wire background plates used as the old program heroes
// (hash-verified, not photos): one shared red graphic at 00.png and 01.png in
// each boxing program, plus the magenta she-hits plate at 00.jpg. Also the
// she-hits promo banner at 01.jpg (a logo/text marketing composite), the
// darkened Box2Eats hero plate at 00.jpg, and the Box2Fit Online device-mockup
// marketing graphic (the only /online image), none of which are candid photos.
const NON_PHOTO_IMAGES = new Set<string>([
  ...[
    "fitness-boxing",
    "kids-boxing",
    "youth-program",
    "technical-boxing",
    "beast-camp",
    "personal-training",
    "punch-out-parkinsons",
  ].flatMap((p) => [`/img/${p}/00.png`, `/img/${p}/01.png`]),
  "/img/she-hits/00.jpg",
  "/img/she-hits/01.jpg",
  "/img/box2eats/00.jpg",
  "/img/online/00.png",
]);

export function cleanTitle(t: string): string {
  // Strip only the site-name suffix: the " | <descriptor>" tail and the
  // " - Box 2 FIt" tail. Never split on a bare hyphen, which would cut a name
  // like "Punch-Out Parkinson's" down to "Punch".
  return t.split(" | ")[0].split(" - ")[0].trim();
}

// Drop obvious noise: duplicates, boilerplate, the page title repeated, tiny
// fragments, and leftover store/cookie chatter.
function cleanBlocks(content: PageContent): ContentBlock[] {
  const seen = new Set<string>();
  const title = content.title.trim().toLowerCase();
  const out: ContentBlock[] = [];
  for (const b of content.blocks) {
    const t = b.t.trim();
    const key = t.toLowerCase();
    if (!t || t.length < 3) continue;
    if (key === title) continue;
    if (seen.has(key)) continue;
    if (/^(home|shop|cart|search|log ?in|menu|skip to content|photo gallery|gallery|send us a message)$/i.test(t)) continue;
    if (/cookie|add to cart|subscribe|©|all rights reserved/i.test(t)) continue;
    // Drop concatenated "HEADINGDescription…" gallery list-item artifacts
    // (the clean split appears separately as an h3 + p).
    if (b.tag === "li" && t.length > 90) continue;
    seen.add(key);
    out.push({ tag: b.tag, t });
  }
  return out;
}

function firstParagraph(blocks: ContentBlock[]): ContentBlock | undefined {
  return blocks.find((b) => b.tag === "p" && b.t.length > 40);
}

type Benefit = { title: string; body: string };
type ParsedExpect = {
  heading?: string;
  droppedName?: string;
  intro: string[];
  benefits: Benefit[];
  faqs: ExpectFaq[];
  tail: ContentBlock[];
};

/**
 * Parse the cleaned "What To Expect" blocks into a scannable structure (design
 * agent's Option 1): a section heading, an optional intro, numbered benefit
 * cards and an FAQ accordion. Data-driven, no hand-written copy.
 *
 * - The content leads with two H2s: a program-name repeat and a "Built to ..."
 *   heading. With two or more leading H2s the first is dropped as redundant and
 *   the last is the section heading.
 * - After the heading, consecutive paragraphs are the intro.
 * - An H3/H4 followed by a paragraph is a benefit, or an FAQ when the heading
 *   ends in "?". Benefits are only collected before the first FAQ, so any
 *   heading+paragraph pairs after the FAQ block (e.g. logistics/details) fall
 *   through to `tail` instead of becoming stray benefit cards.
 * - Anything that does not pair up (orphan headings, lists, stray paragraphs,
 *   extra H2s) also falls through to `tail` and is rendered as prose, so nothing
 *   is ever dropped.
 */
function parseExpect(body: ContentBlock[]): ParsedExpect {
  let i = 0;
  const leadH2: ContentBlock[] = [];
  while (i < body.length && body[i].tag === "h2") {
    leadH2.push(body[i]);
    i++;
  }
  let heading: string | undefined;
  let droppedName: string | undefined;
  if (leadH2.length >= 2) {
    droppedName = leadH2[0].t;
    heading = leadH2[leadH2.length - 1].t;
  } else if (leadH2.length === 1) {
    heading = leadH2[0].t;
  }

  const intro: string[] = [];
  while (i < body.length && body[i].tag === "p") {
    intro.push(body[i].t);
    i++;
  }

  const benefits: Benefit[] = [];
  const faqs: ExpectFaq[] = [];
  const tail: ContentBlock[] = [];
  let seenFaq = false;
  for (; i < body.length; i++) {
    const b = body[i];
    const next = body[i + 1];
    const pairs = (b.tag === "h3" || b.tag === "h4") && next && next.tag === "p";
    if (pairs && b.t.trim().endsWith("?")) {
      faqs.push({ q: b.t.trim(), a: next!.t.trim() });
      seenFaq = true;
      i++;
    } else if (pairs && !seenFaq) {
      benefits.push({ title: b.t.trim(), body: next!.t.trim() });
      i++;
    } else {
      tail.push(b);
    }
  }

  return { heading, droppedName, intro, benefits, faqs, tail };
}

export default function ProgramPage({
  content,
  heroImage,
  heroArt,
  heroSubtitle,
  featureImage,
  heroTitle,
  ctas,
  galleryEyebrow = "Inside The Class",
  galleryLine = "A look at the training, the coaching and the community.",
  afterExpect,
  footer,
  appendModules = true,
}: ProgramPageProps) {
  const blocks = cleanBlocks(content);
  const lead = firstParagraph(blocks);
  // When a custom hero subtitle is supplied the hero no longer carries the lead
  // paragraph, so keep it in the body rather than dropping it.
  const body = heroSubtitle ? blocks : blocks.filter((b) => b !== lead);
  const expect = parseExpect(body);
  const faqJsonLd =
    expect.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: expect.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;
  const hero = heroImage ?? content.images[0];
  // Centred art heroes give the title less room than a left-aligned photo hero,
  // so step long multi-word titles (e.g. "Beast Camp Boxing Training") down a
  // size to clear the art at every width.
  const titleText = typeof heroTitle === "string" ? heroTitle : cleanTitle(content.title);
  const compactTitle = Boolean(heroArt) && titleText.split(/\s+/).length >= 3;

  // Real photos only, de-duplicated, with the barbed-wire plates removed.
  const photos = [...new Set(content.images)].filter((src) => !NON_PHOTO_IMAGES.has(src));
  // Program-page treatment: feature photo beside the intro + a white gallery.
  // Off for Box2Eats (appendModules === false), which keeps its original layout.
  const programLayout = appendModules;
  // Intro photo: the page's curated real photo, or the first real gallery photo.
  const featurePhoto = programLayout ? featureImage ?? photos[0] : undefined;
  const gallery = programLayout
    ? photos.filter((src) => src !== featurePhoto).slice(0, 3)
    : content.images.slice(1, 4);

  return (
    <>
      <Hero
        title={heroTitle ?? cleanTitle(content.title)}
        subtitle={heroSubtitle ?? lead?.t}
        art={heroArt}
        image={heroArt ? undefined : hero}
        ctas={
          ctas ?? [
            { label: "Book Your Free Class", href: "/free-class" },
            { label: "View Schedule", href: "/schedule" },
          ]
        }
        align={heroArt ? "center" : "left"}
        compactTitle={compactTitle}
        minH="58vh"
      />

      <section className="bg-white text-black">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className={featurePhoto ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-14" : ""}>
            <div className={featurePhoto ? "" : "max-w-[760px]"}>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                What To Expect
              </p>

              {expect.heading && (
                <h2 className="text-3xl font-black uppercase tracking-tight text-balance sm:text-4xl">
                  {expect.heading}
                </h2>
              )}

              {expect.intro.length > 0 && (
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-neutral-700">
                  {expect.intro.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                </div>
              )}
            </div>

            {featurePhoto && (
              <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:ml-auto">
                <span
                  aria-hidden
                  className="absolute top-0 right-0 z-10 h-[52px] w-[52px]"
                  style={{ backgroundColor: RED, clipPath: TRI_CLIP }}
                />
                <div className="relative aspect-[4/3] overflow-hidden" style={{ clipPath: FRAME_CHAMFER }}>
                  <Image
                    src={featurePhoto}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {expect.benefits.length > 0 && (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {expect.benefits.map((b, i) => (
                <article key={i} className="b2f-expect-card">
                  <span className="b2f-expect-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase leading-tight tracking-[0.005em] text-neutral-900 text-balance">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 text-pretty">
                    {b.body}
                  </p>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {afterExpect}

      {/* Common Questions: dark two-column, red panel + accordion (matches the
          homepage FAQ). Rendered only when the page has FAQs. */}
      {expect.faqs.length > 0 && (
        <section className="bg-black text-white">
          {faqJsonLd && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
          )}
          <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-10">
              {/* Left: red panel, top-aligned and sticky on desktop */}
              <div
                className="flex flex-col self-start p-8 sm:p-10 lg:sticky lg:top-[136px]"
                style={{
                  backgroundColor: RED,
                  clipPath:
                    "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
                }}
              >
                <p className="text-sm font-bold uppercase tracking-widest text-white/85">
                  Good To Know
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl">
                  Common Questions
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90">
                  Answers to the questions we hear most. Still not sure? Reach out and our coaches
                  will help.
                </p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center justify-center self-start bg-white px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-neutral-900 transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%, 0 14px)" }}
                >
                  Contact Us
                </Link>
                <Link
                  href="/faq"
                  className="btn-chamfer-tl mt-3 inline-flex items-center justify-center self-start border border-white px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  View All FAQs
                </Link>
              </div>
              {/* Right: the accordion */}
              <ExpectAccordion items={expect.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Details: leftover logistics/prose that is not a benefit or an FAQ,
          rendered after the accordion rather than dropped. */}
      {expect.tail.length > 0 && (
        <section className="bg-white text-black">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Details
            </p>
            <Prose blocks={expect.tail} />
          </div>
        </section>
      )}

      {gallery.length > 0 &&
        (programLayout ? (
          // A white Details (tail) section sits directly above the gallery only
          // when the page has leftover logistics (currently just /she-hits). A
          // neutral-200 hairline keeps the two white sections reading as separate.
          <section
            className={`bg-white text-black${expect.tail.length > 0 ? " border-t border-neutral-200" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
              <div className="mb-10 max-w-3xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
                  {galleryEyebrow}
                </p>
                <h2 className="text-3xl font-black uppercase tracking-tight text-balance sm:text-4xl">
                  {cleanTitle(content.title)} At Box2Fit
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  {galleryLine}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {gallery.map((src) => (
                  <div key={src} className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-black">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-2 px-5 pb-16 sm:grid-cols-3">
              {gallery.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" className="h-64 w-full rounded object-cover" />
              ))}
            </div>
          </section>
        ))}

      {appendModules && (
        <>
          <ThreeGyms />
          <GetStarted />
        </>
      )}

      {footer}
    </>
  );
}

// Render ordered blocks as prose, grouping consecutive list items into a <ul>.
function Prose({ blocks }: { blocks: ContentBlock[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (list.length) {
      out.push(
        <ul key={key} className="my-4 list-disc space-y-1 pl-6 text-black/80">
          {list.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      );
      list = [];
    }
  };

  blocks.forEach((b, i) => {
    if (b.tag === "li") {
      list.push(b.t);
      return;
    }
    flush(`ul-${i}`);
    if (b.tag === "h2" || b.tag === "h1") {
      out.push(
        <h2 key={i} className="mt-10 text-2xl font-black uppercase tracking-tight sm:text-3xl">
          {b.t}
        </h2>
      );
    } else if (b.tag === "h3" || b.tag === "h4") {
      out.push(
        <h3 key={i} className="mt-8 text-xl font-bold">
          {b.t}
        </h3>
      );
    } else {
      out.push(
        <p key={i} className="mt-4 leading-relaxed text-black/80">
          {b.t}
        </p>
      );
    }
  });
  flush("ul-end");
  return <>{out}</>;
}
