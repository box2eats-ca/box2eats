// The three Box2Fit gyms. Addresses are the real ones from the live site
// (see content/pages/schedule.json). One membership gives access to all three.
// Phase 2 will add a dedicated page per location at /locations/<slug>.

export type Location = {
  slug: string;
  name: string;
  city: string;
  address: string;
  /** Pre-encoded Google Maps query for directions links. */
  mapsUrl: string;
  // TODO: placeholder exterior photos (Google Street View captures supplied by
  // the user); replace with the client's own exterior photography before
  // launch. Keep the Street View watermark intact until then.
  exterior: string;
  /**
   * Decorative black-on-black barbed-wire hero art for the gym's detail page
   * (AI, user-requested; see docs/design/DESIGN.md). Framed from the sides with
   * the centre left clear for the headline.
   */
  heroArt: string;
};

const maps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const LOCATIONS: Location[] = [
  {
    slug: "white-rock",
    name: "Box2Fit White Rock",
    city: "White Rock",
    address: "1522 Finley Street, Unit 216, White Rock, BC",
    mapsUrl: maps("Box2Fit, 1522 Finley Street, Unit 216, White Rock, BC"),
    exterior: "/photos/locations/white-rock-exterior.webp",
    heroArt: "/photos/heroes/wire-white-rock.webp",
  },
  {
    slug: "langley-bypass",
    name: "Box2Fit Langley Bypass",
    city: "Langley Bypass",
    address: "20560 Langley Bypass, Langley, BC",
    mapsUrl: maps("Box2Fit, 20560 Langley Bypass, Langley, BC"),
    exterior: "/photos/locations/langley-bypass-exterior.webp",
    heroArt: "/photos/heroes/wire-langley-bypass.webp",
  },
  {
    slug: "cloverdale",
    name: "Box2Fit Cloverdale",
    city: "Cloverdale",
    address: "17767 64 Avenue, Unit 102, Cloverdale, BC",
    mapsUrl: maps("Box2Fit, 17767 64 Avenue, Unit 102, Cloverdale, BC"),
    exterior: "/photos/locations/cloverdale-exterior.webp",
    heroArt: "/photos/heroes/wire-cloverdale.webp",
  },
];
