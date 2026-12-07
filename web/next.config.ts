import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Permanent (308): old Shopify URLs that map to a stable new page.
      { source: "/pages/contact-us", destination: "/contact", permanent: true },
      { source: "/pages/box-2-fit-waiver", destination: "/forms#waiver", permanent: true },
      { source: "/pages/cancellation-form", destination: "/forms#cancellation", permanent: true },
      { source: "/pages/forms", destination: "/forms", permanent: true },
      { source: "/pages/join-now", destination: "/memberships", permanent: true },
      { source: "/pages/box-2-fit-online", destination: "/online", permanent: true },
      { source: "/pages/box-2-fit-online-on-demand", destination: "/online", permanent: true },
      { source: "/pages/our-schedule", destination: "/schedule", permanent: true },
      { source: "/pages/all-classes", destination: "/classes", permanent: true },
      { source: "/pages/box2fit-training-programs", destination: "/classes", permanent: true },
      { source: "/pages/youth-boxing-at-box2fit", destination: "/youth-program", permanent: true },
      { source: "/pages/beast-camp", destination: "/beast-camp", permanent: true },
      { source: "/pages/technical-boxing-training", destination: "/technical-boxing", permanent: true },
      { source: "/pages/fitness-boxing", destination: "/fitness-boxing", permanent: true },
      { source: "/pages/personal-training", destination: "/personal-training", permanent: true },
      { source: "/pages/punch-out-parkinson-s", destination: "/punch-out-parkinsons", permanent: true },
      { source: "/pages/kids-boxing", destination: "/kids-boxing", permanent: true },
      { source: "/pages/she-hits-womens-boxing", destination: "/she-hits", permanent: true },

      // Temporary (302): the destination may still change.
      // Beast Camp intake may get its own JotForm embed later.
      { source: "/pages/beast-camp-intake-form", destination: "/beast-camp", statusCode: 302 },
      // The Shopify storefront was removed; where these land is not final.
      { source: "/collections", destination: "/", statusCode: 302 },
      { source: "/collections/:path*", destination: "/", statusCode: 302 },
      { source: "/products/:path*", destination: "/", statusCode: 302 },
      { source: "/blogs/:path*", destination: "/", statusCode: 302 },
      { source: "/cart", destination: "/", statusCode: 302 },
    ];
  },
};

export default nextConfig;
