// Site navigation + contact info.
//
// Main nav consolidated to 6 top-level items with dropdowns (user approved
// adjusting the brief section 13 labels):
//   Programs, Pricing, Locations, Fight Team, About, Explore More.
// (Shop was removed from the header and footer at the user's request.)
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
  { label: "Class Schedules", href: "/schedule" },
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
];

// "Explore More" dropdown: Punch Out Parkinson's, Box2Eats and Box 2 Fit Online
// (user approved moving the latter two here out of About).
export const EXPLORE_LINKS: NavLink[] = [
  { label: "Punch Out Parkinson's", href: "/punch-out-parkinsons" },
  { label: "Box2Eats", href: "/box2eats" },
  { label: "Box 2 Fit Online", href: "/online" },
];

// Main navigation: 6 grouped items. "Explore More" carries href
// /punch-out-parkinsons (its only child for now) so the top-level item itself is
// a real, keyboard-reachable link, consistent with the other dropdown triggers.
export const NAV: NavLink[] = [
  { label: "Programs", href: "/classes", children: PROGRAM_LINKS },
  { label: "Pricing", href: "/memberships" },
  { label: "Locations", href: "/locations", children: LOCATION_LINKS },
  { label: "Fight Team", href: "/competitive-boxing" },
  { label: "About", href: "/about" },
  { label: "Explore More", href: "/punch-out-parkinsons", children: EXPLORE_LINKS },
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
];

// Secondary links for the footer.
export const SECONDARY_LINKS: NavLink[] = [
  { label: "Box2Eats", href: "/box2eats" },
  { label: "Box 2 Fit Online", href: "/online" },
  { label: "FAQ", href: "/faq" },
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
  // Registered company address (BC annual report), shown in the footer.
  company: {
    name: "Box2Fit Wellness Centre Ltd.",
    address: ["2220 - 164A Street", "Surrey, BC V3S 0L8", "Canada"],
  },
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
