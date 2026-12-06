import Link from "next/link";
import { NAV, FORM_LINKS, SITE } from "@/content/nav";

const RED = "#E11D2A";
const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-auto bg-black text-white">
      <div className="h-1 w-full" style={{ backgroundColor: RED }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-black uppercase tracking-tight">
            Box<span style={{ color: RED }}>2</span>Fit
          </Link>
          <p className="mt-3 text-sm text-white/60">
            Boxing, fitness &amp; community in Cloverdale.
          </p>
        </div>

        <nav aria-label="Main" className="text-sm">
          <h3 className="mb-3 font-bold uppercase tracking-wide">Explore</h3>
          <ul className="space-y-2 text-white/70">
            {NAV.map((n) =>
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

        <nav aria-label="Forms" className="text-sm">
          <h3 className="mb-3 font-bold uppercase tracking-wide">Forms</h3>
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
          <div className="mt-4 flex gap-4 text-white/70">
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
    </footer>
  );
}
