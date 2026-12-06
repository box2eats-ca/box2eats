// Site navigation + contact info, matching the live box2fit.com mega-menu
// structure. Internal routes use clean slugs. "Shop" links out to the existing
// Shopify store (no store in this rebuild) - update if the store moves domains.

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavLink[];
};

export const CLASS_LINKS: NavLink[] = [
  { label: "All Classes", href: "/classes" },
  { label: "Fitness Boxing", href: "/fitness-boxing" },
  { label: "Kids Boxing", href: "/kids-boxing" },
  { label: "Youth Program", href: "/youth-program" },
  { label: "She Hits", href: "/she-hits" },
  { label: "Technical Boxing", href: "/technical-boxing" },
  { label: "Personal Training", href: "/personal-training" },
  { label: "Beast Camp", href: "/beast-camp" },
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

export const EXPLORE_LINKS: NavLink[] = [
  { label: "Punch Out Parkinson's", href: "/punch-out-parkinsons" },
  { label: "Box 2 Fit Online", href: "/online" },
  { label: "Our Locations", href: "/schedule" },
];

export const FORM_LINKS: NavLink[] = [
  { label: "Waiver Form", href: "/forms#waiver" },
  { label: "Cancellation Form", href: "/forms#cancellation" },
];

export const CONTACT_LINKS: NavLink[] = [
  { label: "Contact Page", href: "/contact" },
  { label: "Call (778) 384-6284", href: "tel:+17783846284", external: true },
  { label: "Email Us", href: "mailto:box2fit@gmail.com", external: true },
];

export const NAV: NavLink[] = [
  { label: "Our Classes", href: "/classes", children: CLASS_LINKS },
  { label: "Schedule", href: "/schedule" },
  { label: "Box2Eats", href: "/box2eats" },
  { label: "Shop", href: "https://box2fit.com/collections", external: true, children: SHOP_LINKS },
  { label: "Explore More", href: "/punch-out-parkinsons", children: EXPLORE_LINKS },
  { label: "Contact Us", href: "/contact", children: CONTACT_LINKS },
  { label: "Forms", href: "/forms" },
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
  velleDigital: "https://velledigital.com",
};
