import Link from "next/link";
import { SITE } from "@/content/nav";

const RED = "#E11D2A";

type PricingCTAProps = {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  primaryExternal?: boolean;
};

export default function PricingCTA({
  title = "Ready to step in the ring?",
  subtitle = "Book your first class or start a membership today.",
  primaryLabel = "Join Now",
  primaryHref = SITE.membershipCheckout,
  primaryExternal = true,
}: PricingCTAProps) {
  return (
    <section style={{ backgroundColor: RED }} className="text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-14 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-white/90">{subtitle}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {primaryExternal ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-white px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {primaryLabel}
            </a>
          ) : (
            <Link
              href={primaryHref}
              className="rounded bg-white px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {primaryLabel}
            </Link>
          )}
          <Link
            href="/schedule"
            className="rounded border border-white/60 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
          >
            View Schedule
          </Link>
        </div>
      </div>
    </section>
  );
}
