// Boxing BC affiliation display config.
//
// The client brief wants the Boxing BC registration shown prominently. We only
// use the OFFICIAL logo, with brand-usage permission. Until that file is in
// place, BOXING_BC_LOGO stays null and the UI falls back to a text-only badge.
// Set this to the served path (for example "/brand/boxingbc-logo.svg") once the
// official asset is confirmed.

// Official color wordmark from boxingbc.ca, shown on the white proof panel. A
// white version lives at /brand/boxingbc-logo-white.png for dark backgrounds.
// Boxing BC publishes no logo-usage guidelines, so confirm permitted use with
// the client.
export const BOXING_BC_LOGO: string | null = "/brand/boxingbc-logo.png";
