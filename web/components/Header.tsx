"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, SITE, type NavLink } from "@/content/nav";

const RED = "#E11D2A";

/** Internal Link or external anchor, depending on the nav item. */
function NavAnchor({
  item,
  className,
  onClick,
  children,
}: {
  item: NavLink;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 text-white">
      {/* Top bar: logo + phone + Book Your Free Class / mobile toggle */}
      <div className="border-b border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center" onClick={() => setOpen(false)} aria-label="Box 2 Fit home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/box2fit-logo.png" alt="Box 2 Fit" className="h-9 w-auto sm:h-11" />
          </Link>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={SITE.phoneHref}
              className="text-sm font-semibold text-white/80 transition hover:text-white"
            >
              {SITE.phone}
            </a>
            <Link
              href={SITE.freeClass}
              className="rounded px-5 py-2 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Book Your Free Class
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-6 bg-white" />
              <span className="block h-0.5 w-6 bg-white" />
              <span className="block h-0.5 w-6 bg-white" />
            </div>
          </button>
        </div>
      </div>

      {/* Red navigation bar (desktop, lg and up: 6 grouped items fit the width) */}
      <nav className="hidden lg:block" style={{ backgroundColor: RED }}>
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-5">
          {NAV.map((item) => (
            <DesktopItem key={item.label} item={item} />
          ))}
        </div>
      </nav>

      {/* Mobile drawer (below lg) */}
      {open && (
        <div className="border-t border-white/10 bg-black lg:hidden">
          <nav className="mx-auto max-w-7xl px-5 py-3">
            {NAV.map((item) => (
              <MobileItem
                key={item.label}
                item={item}
                expanded={expanded === item.label}
                onToggle={() => setExpanded((e) => (e === item.label ? null : item.label))}
                onNavigate={() => setOpen(false)}
              />
            ))}
            <a
              href={SITE.membershipCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded border border-white/30 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
            >
              Join / Membership
            </a>
            <Link
              href={SITE.freeClass}
              onClick={() => setOpen(false)}
              className="mt-3 block rounded px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
              style={{ backgroundColor: RED }}
            >
              Book Your Free Class
            </Link>
            <div className="mt-4 flex flex-col gap-1 border-t border-white/10 pt-4 text-sm text-white/70">
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <a href={SITE.emailHref}>{SITE.email}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function DesktopItem({ item }: { item: NavLink }) {
  const linkClass =
    "flex items-center gap-1 whitespace-nowrap font-display px-3.5 py-3 text-[15px] font-semibold uppercase tracking-wide text-white/95 hover:text-white";
  if (!item.children) {
    return (
      <NavAnchor item={item} className={linkClass}>
        {item.label}
      </NavAnchor>
    );
  }
  return (
    <div className="group relative">
      <NavAnchor item={item} className={linkClass}>
        {item.label}
        <span aria-hidden className="text-[10px] opacity-80">
          ▾
        </span>
      </NavAnchor>
      <div className="invisible absolute left-1/2 top-full z-10 min-w-56 -translate-x-1/2 translate-y-1 rounded-md border border-white/10 bg-black p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {item.children.map((c) => (
          <NavAnchor
            key={c.label}
            item={c}
            className="block rounded px-3 py-2 font-display text-sm uppercase tracking-wide text-white/80 hover:bg-white/10 hover:text-white"
          >
            {c.label}
          </NavAnchor>
        ))}
      </div>
    </div>
  );
}

function MobileItem({
  item,
  expanded,
  onToggle,
  onNavigate,
}: {
  item: NavLink;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-white/5">
      <div className="flex items-center justify-between">
        <NavAnchor item={item} onClick={onNavigate} className="block flex-1 py-3 font-display text-sm font-semibold uppercase tracking-wide">
          {item.label}
        </NavAnchor>
        {item.children && (
          <button
            type="button"
            aria-label={`Expand ${item.label}`}
            aria-expanded={expanded}
            onClick={onToggle}
            className="px-3 py-3 text-white/60"
          >
            {expanded ? "-" : "+"}
          </button>
        )}
      </div>
      {item.children && expanded && (
        <div className="pb-2 pl-3">
          {item.children.map((c) => (
            <NavAnchor key={c.label} item={c} onClick={onNavigate} className="block py-2 font-display text-sm uppercase tracking-wide text-white/70">
              {c.label}
            </NavAnchor>
          ))}
        </div>
      )}
    </div>
  );
}
