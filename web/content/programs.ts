import type { PageContent } from "./types";
import fitness from "./pages/fitness-boxing.json";
import kids from "./pages/kids-boxing.json";
import youth from "./pages/youth-program.json";
import sheHits from "./pages/she-hits.json";
import technical from "./pages/technical-boxing.json";
import personal from "./pages/personal-training.json";
import beast from "./pages/beast-camp.json";
import pop from "./pages/punch-out-parkinsons.json";

export type Program = {
  label: string;
  href: string;
  image?: string;
  blurb: string;
};

function firstPara(c: PageContent): string {
  const p = c.blocks.find(
    (b) =>
      b.tag === "p" &&
      b.t.length > 40 &&
      !/^(length|price|duration|cost|ages?)\b/i.test(b.t.trim())
  );
  return (p?.t ?? c.metaDescription).slice(0, 140);
}

// Custom on-brand card images (dark cinematic boxing style). Kids Boxing
// keeps its real photo since image generators refuse images of children.
const CARD_IMAGES: Record<string, string> = {
  "/fitness-boxing": "/programs/fitness-boxing.webp",
  "/youth-program": "/programs/youth-program.webp",
  "/she-hits": "/programs/she-hits.webp",
  "/technical-boxing": "/programs/technical-boxing.webp",
  "/personal-training": "/programs/personal-training.webp",
};

function prog(label: string, href: string, c: PageContent, imgIndex = 2): Program {
  const imgs = (c as PageContent).images;
  // Prefer the custom card image; otherwise fall back to a scraped photo
  // (indexes 0-1 are the barbed-wire hero graphic, real photos start ~2).
  const image = CARD_IMAGES[href] ?? imgs[imgIndex] ?? imgs[imgs.length - 1] ?? imgs[0];
  return { label, href, image, blurb: firstPara(c as PageContent) };
}

export const PROGRAMS: Program[] = [
  prog("Fitness Boxing", "/fitness-boxing", fitness as PageContent),
  prog("Kids Boxing", "/kids-boxing", kids as PageContent),
  prog("Youth Program", "/youth-program", youth as PageContent),
  prog("She Hits", "/she-hits", sheHits as PageContent),
  prog("Technical Boxing", "/technical-boxing", technical as PageContent),
  prog("Personal Training", "/personal-training", personal as PageContent),
  prog("Beast Camp", "/beast-camp", beast as PageContent),
  prog("Punch Out Parkinson's", "/punch-out-parkinsons", pop as PageContent),
];
