// Site navigation + contact info, reconstructed from the live box2fit.com
// Buddha mega-menu and footer. Store/collection links are intentionally
// omitted (no store in this rebuild). Internal routes use clean slugs that
// map to the live Shopify page slugs.

export type NavLink = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const CLASS_LINKS: NavLink[] = [
  { label: "All Classes", href: "/classes" },
  { label: "Kids Boxing", href: "/kids-boxing" },
  { label: "Youth Program", href: "/youth-program" },
  { label: "Fitness Boxing", href: "/fitness-boxing" },
  { label: "She Hits", href: "/she-hits" },
  { label: "Personal Training", href: "/personal-training" },
  { label: "Technical Boxing", href: "/technical-boxing" },
  { label: "Beast Camp", href: "/beast-camp" },
];

export const FORM_LINKS: NavLink[] = [
  { label: "Waiver Form", href: "/forms#waiver" },
  { label: "Cancellation Form", href: "/forms#cancellation" },
];

export const NAV: NavLink[] = [
  { label: "Classes", href: "/classes", children: CLASS_LINKS },
  { label: "Punch Out Parkinson's", href: "/punch-out-parkinsons" },
  { label: "Schedule", href: "/schedule" },
  { label: "Online", href: "/online" },
  { label: "Box2Eats", href: "/box2eats" },
  { label: "Forms", href: "/forms", children: FORM_LINKS },
  { label: "Contact", href: "/contact" },
];

export const SITE = {
  name: "Box 2 Fit",
  phone: "(778) 384-6284",
  phoneHref: "tel:+17783846284",
  email: "box2fit@gmail.com",
  emailHref: "mailto:box2fit@gmail.com",
  social: {
    facebook: "https://www.facebook.com/box2fit",
    instagram: "https://www.instagram.com/box_2_fit/",
    youtube: "https://www.youtube.com/channel/UCSBa7aop5yLXsXMLWOsAP7w",
  },
  // Live Arketa membership checkout (kept as-is).
  membershipCheckout:
    "https://app.arketa.co/box2fitcom/pricing/checkout/LEd8fbBNzE5imrY7MldM",
};
