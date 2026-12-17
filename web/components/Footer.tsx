import Link from "next/link";
import { FOOTER_LINKS, SECONDARY_LINKS, FORM_LINKS, SITE } from "@/content/nav";

const RED = "#E11D2A";
const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-auto bg-black text-white">
      <div className="h-1 w-full" style={{ backgroundColor: RED }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-block" aria-label="Box 2 Fit home">
            {/* Same brand logo as the header (170x49 source, so kept at header size). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/box2fit-logo.png" alt="Box 2 Fit" width={170} height={49} className="h-11 w-auto" />
          </Link>
          <p className="mt-3 text-sm text-white/60">
            Three gyms. One membership. One community. Boxing, fitness and family in White Rock,
            Langley Bypass and Cloverdale.
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-white/70">
            Registered with Boxing BC
          </p>
        </div>

        <nav aria-label="Explore" className="text-sm">
          <h3 className="mb-3 font-bold uppercase tracking-wide">Explore</h3>
          <ul className="space-y-2 text-white/70">
            {FOOTER_LINKS.map((n) =>
              n.external ? (
                <li key={n.label}>
                  <a href={n.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {n.label}
                  </a>
                </li>
              ) : (
                <li key={n.label}>
                  <Link href={n.href} className="hover:text-white">
                    {n.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <nav aria-label="More" className="text-sm">
          <h3 className="mb-3 font-bold uppercase tracking-wide">More</h3>
          <ul className="space-y-2 text-white/70">
            {SECONDARY_LINKS.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-3 mt-6 font-bold uppercase tracking-wide">Forms &amp; Policies</h3>
          <ul className="space-y-2 text-white/70">
            {FORM_LINKS.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h3 className="mb-3 font-bold uppercase tracking-wide">Contact</h3>
          {/* Registered company address, as on the gym's BC annual report. */}
          <address className="mb-3 not-italic leading-relaxed text-white/70">
            <span className="block font-semibold text-white/85">{SITE.company.name}</span>
            {SITE.company.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ul className="space-y-2 text-white/70">
            <li>
              <a href={SITE.phoneHref} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.emailHref} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
          </ul>
          <Link
            href={SITE.freeClass}
            className="mt-4 inline-block rounded px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: RED }}
          >
            Book Your Free Class
          </Link>
          <div className="mt-5 flex gap-4 text-white/70">
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Facebook
            </a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 px-6 py-5 text-center text-xs text-white/50 sm:flex-row">
        <span>© {YEAR} Box 2 Fit. All rights reserved.</span>
        <span>
          Powered by{" "}
          <a
            href={SITE.velleDigital}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white/70 hover:text-white"
          >
            Velle Digital
          </a>
        </span>
      </div>
      {/* Spacer so the mobile sticky CTA never hides the footer's last line. */}
      <div className="h-16 md:hidden" aria-hidden />
    </footer>
  );
}
