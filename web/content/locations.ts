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
  },
  {
    slug: "langley-bypass",
    name: "Box2Fit Langley Bypass",
    city: "Langley Bypass",
    address: "20560 Langley Bypass, Langley, BC",
    mapsUrl: maps("Box2Fit, 20560 Langley Bypass, Langley, BC"),
  },
  {
    slug: "cloverdale",
    name: "Box2Fit Cloverdale",
    city: "Cloverdale",
    address: "17767 64 Avenue, Unit 102, Cloverdale, BC",
    mapsUrl: maps("Box2Fit, 17767 64 Avenue, Unit 102, Cloverdale, BC"),
  },
];
