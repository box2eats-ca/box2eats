import Hero from "@/components/Hero";
import ThreeGyms from "@/components/ThreeGyms";
import GetStarted from "@/components/GetStarted";
import ExpectAccordion, { type ExpectFaq } from "@/components/ExpectAccordion";
import type { PageContent, ContentBlock } from "@/content/types";

type ProgramPageProps = {
  content: PageContent;
  /** Short "who it's for" line. Kept factual, no invented claims. */
  audience?: string;
  heroImage?: string;
  /** Decorative barbed-wire hero art. When set, the hero renders the centred
   *  art instead of a photo. Only /punch-out-parkinsons uses it. */
  heroArt?: string;
  /** Override the hero subtitle. Defaults to the lead paragraph; when set, the
   *  full lead paragraph is kept in the What To Expect body so nothing is lost. */
  heroSubtitle?: string;
  /** Append the boxing "three gyms" + "get started" modules. Off for non-program
   *  pages such as Box2Eats. */
  appendModules?: boolean;
};

const RED = "#E11D2A";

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
    if (/^(home|shop|cart|search|log ?in|menu|skip to content|photo gallery|gallery)$/i.test(t)) continue;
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
 *   ends in "?". Anything that does not pair up (orphan headings, lists, stray
 *   paragraphs, extra H2s) falls through to `tail` and is rendered as prose, so
 *   nothing is ever dropped.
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
  for (; i < body.length; i++) {
    const b = body[i];
    const next = body[i + 1];
    const isHeading = b.tag === "h3" || b.tag === "h4";
    if (isHeading && next && next.tag === "p") {
      if (b.t.trim().endsWith("?")) {
        faqs.push({ q: b.t.trim(), a: next.t.trim() });
      } else {
        benefits.push({ title: b.t.trim(), body: next.t.trim() });
      }
      i++;
    } else {
      tail.push(b);
    }
  }

  return { heading, droppedName, intro, benefits, faqs, tail };
}

export default function ProgramPage({
  content,
  audience,
  heroImage,
  heroArt,
  heroSubtitle,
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
  const gallery = content.images.slice(1, 4);

  return (
    <>
      <Hero
        title={cleanTitle(content.title)}
        subtitle={heroSubtitle ?? lead?.t}
        art={heroArt}
        image={heroArt ? undefined : hero}
        ctas={[
          { label: "Book Your Free Class", href: "/free-class" },
          { label: "View Schedule", href: "/schedule" },
        ]}
        align={heroArt ? "center" : "left"}
        minH="58vh"
      />

      {audience && (
        <section className="bg-white text-neutral-900">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:py-16">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Who It&rsquo;s For
            </p>
            <p className="text-lg leading-relaxed text-neutral-800">{audience}</p>
          </div>
        </section>
      )}

      <section className="border-t border-neutral-200 bg-white text-black">
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            What To Expect
          </p>

          {expect.heading && (
            <h2 className="max-w-[760px] text-3xl font-black uppercase tracking-tight text-balance sm:text-4xl">
              {expect.heading}
            </h2>
          )}

          {expect.intro.length > 0 && (
            <div className="mt-5 max-w-[760px] space-y-4 text-lg leading-relaxed text-neutral-700">
              {expect.intro.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          )}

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

          {expect.faqs.length > 0 && (
            <div className="mt-14">
              <h3 className="mb-2 font-display text-2xl font-semibold uppercase tracking-tight text-neutral-900 sm:text-[26px]">
                Common Questions
              </h3>
              <ExpectAccordion items={expect.faqs} />
            </div>
          )}

          {expect.tail.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <Prose blocks={expect.tail} />
            </div>
          )}
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="bg-black">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-2 px-5 pb-16 sm:grid-cols-3">
            {gallery.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="h-64 w-full rounded object-cover" />
            ))}
          </div>
        </section>
      )}

      {appendModules && (
        <>
          <ThreeGyms />
          <GetStarted />
        </>
      )}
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
