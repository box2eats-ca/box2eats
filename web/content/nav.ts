// Site navigation + contact info.
//
// Main nav consolidated to 6 top-level items with dropdowns (user approved
// adjusting the brief section 13 labels):
//   Programs, Pricing, Locations, Fight Team, About, Shop.
//
// Phase 2 dedicated pages are now live: Memberships (/memberships), Locations
// (/locations + /locations/<slug>), Fight Team (/competitive-boxing), Private
// Training (/private-training) and About (/about). Nav points at the real routes.

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavLink[];
};

export const PROGRAM_LINKS: NavLink[] = [
  { label: "All Programs", href: "/classes" },
  { label: "Boxing & Fitness", href: "/fitness-boxing" },
  { label: "Technical Boxing", href: "/technical-boxing" },
  { label: "Competitive Boxing Team", href: "/competitive-boxing" },
  { label: "Kids Boxing", href: "/kids-boxing" },
  { label: "Youth Boxing", href: "/youth-program" },
  { label: "She Hits (Women's Boxing)", href: "/she-hits" },
  { label: "Beast Camp", href: "/beast-camp" },
  { label: "Private Boxing Lessons", href: "/private-training" },
  { label: "Personal Training", href: "/personal-training" },
];

export const LOCATION_LINKS: NavLink[] = [
  { label: "White Rock", href: "/locations/white-rock" },
  { label: "Langley Bypass", href: "/locations/langley-bypass" },
  { label: "Cloverdale", href: "/locations/cloverdale" },
  { label: "Class Schedules", href: "/schedule" },
];

export const ABOUT_LINKS: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Punch Out Parkinson's", href: "/punch-out-parkinsons" },
  { label: "Box2Eats", href: "/box2eats" },
];

export const SHOP_LINKS: NavLink[] = [
  { label: "T-Shirts", href: "https://box2fit.com/collections/box-2-fit-t-shirts", external: true },
  { label: "Long Sleeves", href: "https://box2fit.com/collections/box-2-fit-long-sleeve-tees", external: true },
  { label: "Hoodies", href: "https://box2fit.com/collections/box-2-fit-hoodies", external: true },
  { label: "Zip-Up Hoodies", href: "https://box2fit.com/collections/box-2-fit-zip-up-hoodies", external: true },
  { label: "Crewneck Sweaters", href: "https://box2fit.com/collections/box-2-fit-crewneck-sweaters", external: true },
  { label: "Gloves", href: "https://box2fit.com/collections/gloves", external: true },
  { label: "Hand Wraps", href: "https://box2fit.com/collections/hand-wraps", external: true },
];

// Main navigation: 6 grouped items.
export const NAV: NavLink[] = [
  { label: "Programs", href: "/classes", children: PROGRAM_LINKS },
  { label: "Pricing", href: "/memberships" },
  { label: "Locations", href: "/locations", children: LOCATION_LINKS },
  { label: "Fight Team", href: "/competitive-boxing" },
  { label: "About", href: "/about", children: ABOUT_LINKS },
  { label: "Shop", href: "https://box2fit.com/collections", external: true, children: SHOP_LINKS },
];

// Flat list for the footer, which lists everything rather than grouping.
export const FOOTER_LINKS: NavLink[] = [
  { label: "Programs", href: "/classes" },
  { label: "Memberships & Pricing", href: "/memberships" },
  { label: "Locations", href: "/locations" },
  { label: "Class Schedules", href: "/schedule" },
  { label: "Fight Team", href: "/competitive-boxing" },
  { label: "Private Training", href: "/private-training" },
  { label: "About Us", href: "/about" },
  { label: "Punch Out Parkinson's", href: "/punch-out-parkinsons" },
  { label: "Shop", href: "https://box2fit.com/collections", external: true },
];

// Secondary links for the footer.
export const SECONDARY_LINKS: NavLink[] = [
  { label: "Box2Eats", href: "/box2eats" },
  { label: "Box 2 Fit Online", href: "/online" },
  { label: "Contact Us", href: "/contact" },
];

export const FORM_LINKS: NavLink[] = [
  { label: "Waiver Form", href: "/forms#waiver" },
  { label: "Cancellation Form", href: "/forms#cancellation" },
];

export const SITE = {
  name: "Box 2 Fit",
  phone: "(778) 384-6284",
  phoneHref: "tel:+17783846284",
  email: "box2fit@gmail.com",
  emailHref: "mailto:box2fit@gmail.com",
  freeClass: "/free-class",
  social: {
    facebook: "https://www.facebook.com/box2fit",
    instagram: "https://www.instagram.com/box_2_fit/",
    youtube: "https://www.youtube.com/channel/UCSBa7aop5yLXsXMLWOsAP7w",
  },
  // Live Arketa membership checkout (kept as-is).
  membershipCheckout:
    "https://app.arketa.co/box2fitcom/pricing/checkout/LEd8fbBNzE5imrY7MldM",
  velleDigital: "https://velledigital.com",
};
