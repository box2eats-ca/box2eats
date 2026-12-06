"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, SITE, type NavLink } from "@/content/nav";

const RED = "#E11D2A";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-black text-white border-b border-white/10">
      {/* top contact strip */}
      <div
        className="hidden md:flex items-center justify-end gap-6 px-6 py-1.5 text-xs tracking-wide"
        style={{ backgroundColor: RED }}
      >
        <a href={SITE.phoneHref} className="hover:underline font-semibold">
          {SITE.phone}
        </a>
        <a href={SITE.emailHref} className="hover:underline font-semibold">
          {SITE.email}
        </a>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="text-2xl font-black uppercase tracking-tight"
          onClick={() => setOpen(false)}
        >
          Box<span style={{ color: RED }}>2</span>Fit
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <DesktopItem key={item.label} item={item} />
          ))}
          <a
            href={SITE.membershipCheckout}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 rounded px-4 py-2 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            style={{ backgroundColor: RED }}
          >
            Join
          </a>
        </nav>

        {/* mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded border border-white/20"
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </div>
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-black">
          <nav className="mx-auto max-w-7xl px-5 py-3">
            {NAV.map((item) => (
              <MobileItem
                key={item.label}
                item={item}
                expanded={expanded === item.label}
                onToggle={() =>
                  setExpanded((e) => (e === item.label ? null : item.label))
                }
                onNavigate={() => setOpen(false)}
              />
            ))}
            <a
              href={SITE.membershipCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
              style={{ backgroundColor: RED }}
            >
              Join / Membership
            </a>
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
  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="rounded px-3 py-2 text-sm font-semibold uppercase tracking-wide text-white/90 hover:text-white hover:bg-white/5"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <div className="group relative">
      <Link
        href={item.href}
        className="flex items-center gap-1 rounded px-3 py-2 text-sm font-semibold uppercase tracking-wide text-white/90 hover:text-white hover:bg-white/5"
      >
        {item.label}
        <span aria-hidden className="text-[10px]">▾</span>
      </Link>
      <div className="invisible absolute left-0 top-full min-w-56 translate-y-1 rounded-md border border-white/10 bg-black p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {item.children.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="block rounded px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
          >
            {c.label}
          </Link>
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
        <Link
          href={item.href}
          onClick={onNavigate}
          className="block flex-1 py-3 text-sm font-semibold uppercase tracking-wide"
        >
          {item.label}
        </Link>
        {item.children && (
          <button
            type="button"
            aria-label={`Expand ${item.label}`}
            aria-expanded={expanded}
            onClick={onToggle}
            className="px-3 py-3 text-white/60"
          >
            {expanded ? "–" : "+"}
          </button>
        )}
      </div>
      {item.children && expanded && (
        <div className="pb-2 pl-3">
          {item.children.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              onClick={onNavigate}
              className="block py-2 text-sm text-white/70"
            >
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
