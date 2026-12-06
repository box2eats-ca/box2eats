import Hero from "@/components/Hero";
import ThreeGyms from "@/components/ThreeGyms";
import GetStarted from "@/components/GetStarted";
import type { PageContent, ContentBlock } from "@/content/types";

type ProgramPageProps = {
  content: PageContent;
  /** Short "who it's for" line. Kept factual, no invented claims. */
  audience?: string;
  heroImage?: string;
  /** Append the boxing "three gyms" + "get started" modules. Off for non-program
   *  pages such as Box2Eats. */
  appendModules?: boolean;
};

const RED = "#E11D2A";

export function cleanTitle(t: string): string {
  return t.split("|")[0].split("-")[0].split(" - ")[0].trim();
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

export default function ProgramPage({
  content,
  audience,
  heroImage,
  appendModules = true,
}: ProgramPageProps) {
  const blocks = cleanBlocks(content);
  const lead = firstParagraph(blocks);
  const body = blocks.filter((b) => b !== lead);
  const hero = heroImage ?? content.images[0];
  const gallery = content.images.slice(1, 4);

  return (
    <>
      <Hero
        title={cleanTitle(content.title)}
        subtitle={lead?.t}
        image={hero}
        ctas={[
          { label: "Book Your Free Class", href: "/free-class" },
          { label: "View Schedule", href: "/schedule" },
        ]}
        align="left"
        minH="58vh"
      />

      {audience && (
        <section className="bg-black text-white">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:py-16">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
              Who It&rsquo;s For
            </p>
            <p className="text-lg leading-relaxed text-white/85">{audience}</p>
          </div>
        </section>
      )}

      <section className="bg-white text-black">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: RED }}>
            What To Expect
          </p>
          <Prose blocks={body} />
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
