import type { PageContent } from "./types";
import fitness from "./pages/fitness-boxing.json";
import kids from "./pages/kids-boxing.json";
import youth from "./pages/youth-program.json";
import sheHits from "./pages/she-hits.json";
import technical from "./pages/technical-boxing.json";
import personal from "./pages/personal-training.json";
import beast from "./pages/beast-camp.json";
import pop from "./pages/punch-out-parkinsons.json";
import { PROGRAM_CARD_IMAGES } from "./photos";

export type ProgramCategory = "fitness" | "kids" | "skill" | "oneonone" | "specialty";

export type Program = {
  label: string;
  href: string;
  image?: string;
  blurb: string;
  category: ProgramCategory;
};

// The real first descriptive paragraph, trimmed to a whole sentence when it runs
// long. Never cuts mid-word and never appends an ellipsis.
function firstPara(c: PageContent): string {
  const p = c.blocks.find(
    (b) =>
      b.tag === "p" &&
      b.t.length > 40 &&
      !/^(length|price|duration|cost|ages?)\b/i.test(b.t.trim())
  );
  return clampToSentence((p?.t ?? c.metaDescription).trim(), 200);
}

function clampToSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const end = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  if (end > 40) return text.slice(0, end + 1).trim();
  const space = slice.lastIndexOf(" ");
  return (space > 40 ? text.slice(0, space) : slice).trim();
}

// Real curated gym photos for the program cards (see content/photos.ts),
// one per program, replacing the earlier AI-generated card images.
const CARD_IMAGES: Record<string, string> = PROGRAM_CARD_IMAGES;

// Curated blurbs that win over the scraped first paragraph, for pages where the
// scrape picked up a pricing/inclusion note instead of a real description. Copy
// is drawn from the program page's own description.
const BLURB_OVERRIDES: Record<string, string> = {
  "/she-hits":
    "Our women-only boxing program for real confidence, real skill and real community. Learn proper fundamentals, self-defense and conditioning.",
};

function prog(
  label: string,
  href: string,
  c: PageContent,
  category: ProgramCategory,
  imgIndex = 2
): Program {
  const imgs = (c as PageContent).images;
  // Prefer the custom card image; otherwise fall back to a scraped photo
  // (indexes 0-1 are the barbed-wire hero graphic, real photos start ~2).
  const image = CARD_IMAGES[href] ?? imgs[imgIndex] ?? imgs[imgs.length - 1] ?? imgs[0];
  return { label, href, image, blurb: BLURB_OVERRIDES[href] ?? firstPara(c as PageContent), category };
}

export const PROGRAMS: Program[] = [
  prog("Fitness Boxing", "/fitness-boxing", fitness as PageContent, "fitness"),
  prog("Kids Boxing", "/kids-boxing", kids as PageContent, "kids"),
  prog("Youth Program", "/youth-program", youth as PageContent, "kids"),
  prog("She Hits", "/she-hits", sheHits as PageContent, "specialty"),
  prog("Technical Boxing", "/technical-boxing", technical as PageContent, "skill"),
  prog("Personal Training", "/personal-training", personal as PageContent, "oneonone"),
  prog("Beast Camp", "/beast-camp", beast as PageContent, "fitness"),
  prog("Punch Out Parkinson's", "/punch-out-parkinsons", pop as PageContent, "specialty"),
];

// Phase 2 programs that live on their own dedicated pages (not in the homepage
// PROGRAMS grid, which is held). Shown on the /classes hub alongside PROGRAMS.
export const EXTRA_PROGRAMS: Program[] = [
  {
    label: "Competitive Boxing Team",
    href: "/competitive-boxing",
    image: "/photos/programs/technical-boxing-sparring.webp",
    blurb:
      "Train the sport of boxing with our registered Boxing BC program: technical coaching, supervised sparring and amateur development.",
    category: "skill",
  },
  {
    label: "Private Boxing Lessons",
    href: "/private-training",
    image: "/photos/coaches/ring-corner-coaching.webp",
    blurb:
      "One-on-one boxing and personal training built around your goals, from first-timers to competitive athletes, with a dedicated coach.",
    category: "oneonone",
  },
];

// Filter categories for the /classes programs grid, in display order. Counts are
// computed from the data, not hardcoded.
export const PROGRAM_CATEGORIES: { key: ProgramCategory; label: string }[] = [
  { key: "fitness", label: "Fitness" },
  { key: "kids", label: "Kids & Youth" },
  { key: "skill", label: "Boxing Skill" },
  { key: "oneonone", label: "1-on-1" },
  { key: "specialty", label: "Specialty" },
];

// All 10 programs for the /classes filterable grid.
export const ALL_PROGRAMS: Program[] = [...PROGRAMS, ...EXTRA_PROGRAMS];
