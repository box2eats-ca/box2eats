// Curated set of REAL Box2Fit gym photos, pulled from the live box2fit.com
// pages and optimized to WebP (max 1600px, q82) under web/public/photos/.
// Grouped by use so pages/components can pull the right imagery easily.
//
// Each entry: { src, alt, sourcePage }
//   src        - public path (served from web/public)
//   alt        - descriptive alt text
//   sourcePage - the live-site page slug the photo was scraped from
//
// Decorative barbed-wire hero graphics, apparel/merch promos, Box2Eats food
// shots, and marketing graphics were intentionally excluded.

export type Photo = {
  src: string;
  alt: string;
  sourcePage: string;
};

export const PHOTOS = {
  programs: [
    { src: "/photos/programs/fitness-boxing-shadow.webp", alt: "Man shadow boxing beside a red heavy bag at Box2Fit", sourcePage: "fitness-boxing" },
    { src: "/photos/programs/fitness-boxing-battle-ropes.webp", alt: "Athlete training with battle ropes in the Box2Fit gym", sourcePage: "fitness-boxing" },
    { src: "/photos/programs/fitness-boxing-kettlebell.webp", alt: "Man swinging a kettlebell between rows of red heavy bags", sourcePage: "fitness-boxing" },
    { src: "/photos/programs/technical-boxing-sparring.webp", alt: "Two boxers sparring with headgear in the Box2Fit ring", sourcePage: "technical-boxing" },
    { src: "/photos/programs/technical-boxing-partner-drill.webp", alt: "Partners drilling boxing combinations by the heavy bags", sourcePage: "technical-boxing" },
    { src: "/photos/programs/technical-boxing-partners.webp", alt: "Two members practicing boxing technique together", sourcePage: "technical-boxing" },
    { src: "/photos/programs/she-hits-group.webp", alt: "Group of women from the She Hits program by the heavy bags", sourcePage: "she-hits" },
    { src: "/photos/programs/she-hits-training.webp", alt: "Women's boxing class training in the Box2Fit gym", sourcePage: "she-hits" },
    { src: "/photos/programs/she-hits-partner-drill.webp", alt: "Women practicing partner boxing drills in the She Hits class", sourcePage: "she-hits" },
    { src: "/photos/programs/she-hits-class.webp", alt: "She Hits women's boxing class working the heavy bags", sourcePage: "she-hits" },
    { src: "/photos/programs/kids-boxing-speed-bag.webp", alt: "Young boy hitting a speed bag during a kids boxing class", sourcePage: "kids-boxing" },
    { src: "/photos/programs/kids-boxing-heavy-bags.webp", alt: "Kids practicing boxing on the heavy bags", sourcePage: "kids-boxing" },
    { src: "/photos/programs/youth-boxing-heavy-bags.webp", alt: "Teenagers training on the heavy bags in the youth boxing program", sourcePage: "youth-program" },
    { src: "/photos/programs/youth-boxing-speed-bag.webp", alt: "Youth boxer working the speed bag", sourcePage: "youth-program" },
    { src: "/photos/programs/beast-camp-tire-flip.webp", alt: "Athlete flipping a heavy tire during Beast Camp", sourcePage: "beast-camp" },
    { src: "/photos/programs/beast-camp-box-jump.webp", alt: "Woman performing a box jump in the Box2Fit gym", sourcePage: "beast-camp" },
    { src: "/photos/programs/beast-camp-battle-ropes.webp", alt: "Man training with battle ropes beneath the Box2Fit sign", sourcePage: "beast-camp" },
  ],
  locations: [
    { src: "/photos/locations/exterior-strip-mall.webp", alt: "Exterior of the Box2Fit gym with the Box2Fit flag out front", sourcePage: "schedule" },
    { src: "/photos/locations/exterior-gym-unit.webp", alt: "Exterior of a Box2Fit training facility", sourcePage: "schedule" },
  ],
  coaches: [
    { src: "/photos/coaches/ring-corner-coaching.webp", alt: "Coach giving instruction to a boxer in the ring corner", sourcePage: "classes" },
    { src: "/photos/coaches/partner-boxing.webp", alt: "Members training boxing together on the gym floor", sourcePage: "home" },
    { src: "/photos/coaches/floor-stretch.webp", alt: "Members stretching on the floor after a training session", sourcePage: "technical-boxing" },
  ],
  events: [
    { src: "/photos/events/outdoor-group-bootcamp.webp", alt: "Outdoor group boxing bootcamp under the trees", sourcePage: "youth-program" },
    { src: "/photos/events/outdoor-kids-boxing.webp", alt: "Kids boxing at an outdoor training session", sourcePage: "kids-boxing" },
  ],
  community: [
    { src: "/photos/community/women-hand-wraps.webp", alt: "Two women laughing while wrapping their hands before class", sourcePage: "she-hits" },
    { src: "/photos/community/women-wrapping-hands.webp", alt: "A member helping another wrap her hands before boxing", sourcePage: "she-hits" },
    { src: "/photos/community/woman-guard-up.webp", alt: "Woman holding her guard up beside the Box2Fit sign", sourcePage: "beast-camp" },
    { src: "/photos/community/woman-cable-machine.webp", alt: "Woman training on a cable machine in the gym", sourcePage: "classes" },
    { src: "/photos/community/youth-floor-stretch.webp", alt: "Young members stretching on the gym floor", sourcePage: "youth-program" },
  ],
  parkinsons: [
    { src: "/photos/parkinsons/cable-training.webp", alt: "Punch Out Parkinson's participant training on a cable machine with a coach", sourcePage: "punch-out-parkinsons" },
    { src: "/photos/parkinsons/battle-ropes.webp", alt: "Punch Out Parkinson's participant using battle ropes", sourcePage: "punch-out-parkinsons" },
    { src: "/photos/parkinsons/group-class.webp", alt: "Punch Out Parkinson's group class exercising with balls", sourcePage: "punch-out-parkinsons" },
    { src: "/photos/parkinsons/heavy-bags.webp", alt: "Punch Out Parkinson's participants working the heavy bags", sourcePage: "punch-out-parkinsons" },
    { src: "/photos/parkinsons/battle-ropes-coach.webp", alt: "Coach leading a Punch Out Parkinson's battle ropes session", sourcePage: "schedule" },
    { src: "/photos/parkinsons/ring-coaching.webp", alt: "Coach supporting a Punch Out Parkinson's participant in the ring", sourcePage: "home" },
    { src: "/photos/parkinsons/battle-ropes-focus.webp", alt: "Punch Out Parkinson's member focused on a battle ropes drill", sourcePage: "classes" },
  ],
} as const satisfies Record<string, readonly Photo[]>;

// Real-photo program card images (replacing the earlier AI-generated cards).
// Keyed by program href/slug; files live in web/public/programs/.
export const PROGRAM_CARD_IMAGES = {
  "/fitness-boxing": "/programs/fitness-boxing.webp",
  "/technical-boxing": "/programs/technical-boxing.webp",
  "/she-hits": "/programs/she-hits.webp",
  "/youth-program": "/programs/youth-program.webp",
  // Coach on the pads one-on-one with a client (user asked to replace the old
  // resistance-band photo, 2026-12-06).
  "/personal-training": "/photos/programs/technical-boxing-partner-drill.webp",
  "/kids-boxing": "/programs/kids-boxing.webp",
  "/beast-camp": "/programs/beast-camp.webp",
  "/punch-out-parkinsons": "/programs/punch-out-parkinsons.webp",
} as const;

// Nav dropdown ONLY: illustrated, cel-shaded "game loading screen" cards
// (AI-generated, user-requested; sunset reds/oranges, thick outlines). These
// replace the real photos in the Programs mega menu only. Everywhere else on
// the site (homepage, /classes) keeps PROGRAM_CARD_IMAGES above. 800x400 (2:1).
export const NAV_CARD_IMAGES = {
  "/fitness-boxing": "/photos/nav/fitness-boxing.webp",
  "/beast-camp": "/photos/nav/beast-camp.webp",
  "/kids-boxing": "/photos/nav/kids-boxing.webp",
  "/youth-program": "/photos/nav/youth-program.webp",
  "/competitive-boxing": "/photos/nav/competitive-boxing.webp",
  "/technical-boxing": "/photos/nav/technical-boxing.webp",
  "/she-hits": "/photos/nav/she-hits.webp",
  "/private-training": "/photos/nav/private-training.webp",
  "/personal-training": "/photos/nav/personal-training.webp",
} as const;

export default PHOTOS;
