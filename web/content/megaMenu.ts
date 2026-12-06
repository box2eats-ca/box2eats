// Mega-menu panel content (design: nav Option 3, "image cards per program").
// Labels, hrefs and one-line blurbs are real and match content/nav.ts.
// Program card art uses NAV_CARD_IMAGES: illustrated, cel-shaded nav-only cards
// (AI-generated, user-requested) that do NOT replace the real photos used
// elsewhere on the site. Explore cards use real photos/assets. No invented copy,
// no em dashes.

import { NAV_CARD_IMAGES } from "./photos";

export type ProgramCard = {
  label: string;
  href: string;
  img: string;
  blurb: string;
  // true = 2:1 illustrated nav art (show whole illustration, anchor top).
  illustrated?: boolean;
};

// Program image cards, in the designed order. Images are the illustrated nav art.
export const PROGRAM_CARDS: ProgramCard[] = [
  {
    label: "Boxing & Fitness",
    href: "/fitness-boxing",
    img: NAV_CARD_IMAGES["/fitness-boxing"],
    illustrated: true,
    blurb: "High-energy, full-body workout blending boxing cardio, strength and conditioning.",
  },
  {
    label: "Beast Camp",
    href: "/beast-camp",
    img: NAV_CARD_IMAGES["/beast-camp"],
    illustrated: true,
    blurb: "High-intensity, month-to-month training for strength, conditioning and mental toughness.",
  },
  {
    label: "Kids Boxing",
    href: "/kids-boxing",
    img: NAV_CARD_IMAGES["/kids-boxing"],
    illustrated: true,
    blurb: "Fun, structured training that builds confidence and coordination in a safe, non-contact setting.",
  },
  {
    label: "Youth Boxing",
    href: "/youth-program",
    img: NAV_CARD_IMAGES["/youth-program"],
    illustrated: true,
    blurb: "Builds confidence, discipline and strength for kids and teens through structured training.",
  },
  {
    label: "Competitive Boxing Team",
    href: "/competitive-boxing",
    img: NAV_CARD_IMAGES["/competitive-boxing"],
    illustrated: true,
    blurb: "A registered Boxing BC club with an active competitive boxing team.",
  },
  {
    label: "Technical Boxing",
    href: "/technical-boxing",
    img: NAV_CARD_IMAGES["/technical-boxing"],
    illustrated: true,
    blurb: "Sharpen the fundamentals with focused, coach-led technique, footwork and defense.",
  },
  {
    label: "She Hits",
    href: "/she-hits",
    img: NAV_CARD_IMAGES["/she-hits"],
    illustrated: true,
    blurb: "A women-only boxing program focused on technique, fitness and confidence.",
  },
  {
    label: "Private Boxing Lessons",
    href: "/private-training",
    img: NAV_CARD_IMAGES["/private-training"],
    illustrated: true,
    blurb: "One-on-one lessons, from first-timer instruction to advanced competitive development.",
  },
  {
    label: "Personal Training",
    href: "/personal-training",
    img: NAV_CARD_IMAGES["/personal-training"],
    illustrated: true,
    blurb: "Customized one-on-one or small-group coaching to reach your goals efficiently and safely.",
  },
];

export const PROGRAMS_MENU = {
  // Class Schedules is a distinct dark utility bar, not just another program.
  schedule: {
    label: "Class Schedules",
    href: "/schedule",
    blurb: "Class times across White Rock, Langley Bypass and Cloverdale.",
  },
  // The one bold red card.
  all: {
    label: "All Programs",
    href: "/classes",
    blurb: "See every program across all three gyms.",
  },
  cards: PROGRAM_CARDS,
};

export const LOCATIONS_MENU = {
  heading: ["One membership.", "All three gyms."],
  rows: [
    { label: "White Rock", href: "/locations/white-rock" },
    { label: "Langley Bypass", href: "/locations/langley-bypass" },
    { label: "Cloverdale", href: "/locations/cloverdale" },
  ],
  // Two real exterior photos. Generic, not labelled as a specific gym.
  images: [
    "/photos/locations/exterior-strip-mall.webp",
    "/photos/locations/exterior-gym-unit.webp",
  ],
};

// Explore More: image cards like the Programs grid. Real photos / assets only.
// Box2Eats uses a real Box2Eats photo; Online uses a real gym photo.
export const EXPLORE_CARDS: ProgramCard[] = [
  {
    label: "Punch Out Parkinson's",
    href: "/punch-out-parkinsons",
    img: "/programs/punch-out-parkinsons.webp",
    blurb: "A free, non-contact boxing and movement program for people living with Parkinson's.",
  },
  {
    label: "Box2Eats",
    href: "/box2eats",
    img: "/img/box2eats/00.jpg",
    blurb: "Fuel from the Box2Fit kitchen.",
  },
  {
    label: "Box 2 Fit Online",
    href: "/online",
    img: "/photos/coaches/partner-boxing.webp",
    blurb: "Online boxing classes you can follow from home, teaching proper technique and body mechanics.",
  },
];

// Which top-level nav labels open a mega-menu panel. About is a plain link now
// (its only remaining child, About Us, is the page itself).
export const PANEL_LABELS = ["Programs", "Locations", "Explore More"] as const;
export type PanelLabel = (typeof PANEL_LABELS)[number];
