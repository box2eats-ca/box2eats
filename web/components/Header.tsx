"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { NAV, SITE, FORM_LINKS, type NavLink } from "@/content/nav";
import {
  PROGRAMS_MENU,
  LOCATIONS_MENU,
  EXPLORE_CARDS,
  PANEL_LABELS,
  type ProgramCard,
} from "@/content/megaMenu";

const RED = "#E11D2A";
// Signature chamfer: cut top-left + bottom-right (utility bar) / top-left (cards).
const CUT_UTIL = "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)";
const CUT_TL = "polygon(22px 0, 100% 0, 100% 100%, 0 100%, 0 22px)";
const hasPanel = (label: string) => (PANEL_LABELS as readonly string[]).includes(label);

/** Internal Link or external anchor, depending on the nav item. */
function NavAnchor({
  item,
  className,
  onClick,
  children,
  ...rest
}: {
  item: NavLink;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false); // mobile drawer
  const [expanded, setExpanded] = useState<string | null>(null); // mobile accordion
  const [active, setActive] = useState<string | null>(null); // desktop mega-menu panel
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const regionRef = useRef<HTMLDivElement | null>(null);

  const openMenu = useCallback((label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActive(label);
  }, []);
  // Small hover-intent delay so the panel does not flicker when the mouse
  // passes across the strip.
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActive(null), 140);
  }, []);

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
            <a href={SITE.phoneHref} className="text-sm font-semibold text-white/80 transition hover:text-white">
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

      {/* Desktop: red nav strip + full-width mega-menu (lg and up) */}
      <div
        ref={regionRef}
        className="relative hidden lg:block"
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") setActive(null);
        }}
        onBlur={(e) => {
          if (!regionRef.current?.contains(e.relatedTarget as Node)) setActive(null);
        }}
      >
        <nav aria-label="Primary" style={{ backgroundColor: RED }}>
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-5">
            {NAV.map((item) => {
              const panel = Boolean(item.children) && hasPanel(item.label);
              const linkClass =
                "flex items-center gap-1 whitespace-nowrap font-display px-3.5 py-3 text-[15px] font-semibold uppercase tracking-wide text-white/95 hover:text-white";
              if (!panel) {
                return (
                  <NavAnchor key={item.label} item={item} className={linkClass} onClick={() => setActive(null)}>
                    {item.label}
                  </NavAnchor>
                );
              }
              return (
                <NavAnchor
                  key={item.label}
                  item={item}
                  className={`${linkClass} ${active === item.label ? "text-white" : ""}`}
                  aria-haspopup="menu"
                  aria-expanded={active === item.label}
                  onMouseEnter={() => openMenu(item.label)}
                  onFocus={() => openMenu(item.label)}
                >
                  {item.label}
                  <span aria-hidden className={`text-[10px] opacity-80 transition-transform ${active === item.label ? "rotate-180" : ""}`}>
                    ▾
                  </span>
                </NavAnchor>
              );
            })}
          </div>
        </nav>

        {/* Full-width white dropdown band, content centered */}
        {active && (
          <div
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-neutral-200 bg-white text-neutral-900 shadow-[0_18px_40px_rgba(0,0,0,0.16)]"
            onMouseEnter={() => openMenu(active)}
          >
            <div className="mx-auto max-w-7xl px-8 pb-6 pt-5 xl:px-10">
              {active === "Programs" && <ProgramsPanel />}
              {active === "Locations" && <LocationsPanel />}
              {active === "Explore More" && <ExplorePanel />}
            </div>
          </div>
        )}
      </div>

      {/* Mobile drawer (below lg) */}
      {open && (
        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-white/10 bg-black lg:hidden">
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
            {/* Quick links the gym asked for in the mobile menu. Form links are
                plain anchors so a same-page hash change still switches the
                /forms tab (FormsTabs listens for hashchange). */}
            <Link
              href="/schedule"
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 font-display text-sm font-semibold uppercase tracking-wide"
            >
              Class Schedule
            </Link>
            {FORM_LINKS.map((f) => (
              <a
                key={f.href}
                href={f.href}
                onClick={() => setOpen(false)}
                className="block border-b border-white/5 py-3 font-display text-sm font-semibold uppercase tracking-wide"
              >
                {f.label}
              </a>
            ))}
            <Link
              href={SITE.freeClass}
              onClick={() => setOpen(false)}
              className="mt-4 block rounded px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
              style={{ backgroundColor: RED }}
            >
              Book Your Free Class
            </Link>
            <a
              href={SITE.membershipCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded border border-white/30 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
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

/* ----------------------------- Desktop panels ----------------------------- */

function ProgramsPanel() {
  const { schedule, all, cards } = PROGRAMS_MENU;
  return (
    <div role="region" aria-label="Programs menu">
      {/* Class Schedules: distinct dark chamfered utility bar */}
      <Link
        href={schedule.href}
        className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1 bg-neutral-900 px-5 py-2.5 text-white transition hover:brightness-125"
        style={{ clipPath: CUT_UTIL }}
      >
        <span className="font-display text-[17px] font-semibold uppercase tracking-tight">{schedule.label}</span>
        <span className="min-w-0 flex-1 text-sm text-white/80">{schedule.blurb}</span>
        <span className="font-display text-xs font-semibold uppercase tracking-[0.1em]" style={{ borderBottom: `2px solid ${RED}`, paddingBottom: 2 }}>
          View schedule
        </span>
      </Link>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {/* All Programs: the one bold red card */}
        <Link
          href={all.href}
          className="group flex flex-col overflow-hidden rounded-md bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition hover:shadow-[0_14px_26px_rgba(225,29,42,0.26)]"
        >
          <span className="flex h-[100px] items-end transition group-hover:brightness-110" style={{ backgroundColor: RED, clipPath: CUT_TL }}>
            <span className="px-3.5 pb-3 font-display text-xl font-semibold uppercase tracking-tight text-white">{all.label}</span>
          </span>
          <span className="p-3 text-[12.5px] font-medium leading-snug text-neutral-700">{all.blurb}</span>
        </Link>

        {cards.map((c) => (
          <ImageCard key={c.href} card={c} />
        ))}
      </div>
    </div>
  );
}

/** Reusable image card (Programs grid + Explore More grid). */
function ImageCard({ card: c }: { card: ProgramCard }) {
  // Compact fixed-height media so the whole panel fits the viewport; illustrated
  // nav art is anchored to the top so no heads are cut.
  const mediaClass = c.illustrated
    ? "relative block h-[92px] overflow-hidden bg-neutral-900"
    : "relative block h-[100px] overflow-hidden bg-neutral-900";
  return (
    <Link
      href={c.href}
      className="group flex flex-col overflow-hidden rounded-md border border-neutral-200 bg-white shadow-[0_1px_1px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_14px_26px_rgba(0,0,0,0.14)]"
    >
      <span className={mediaClass}>
        <Image
          src={c.img}
          alt=""
          fill
          sizes="(max-width: 1280px) 25vw, 260px"
          className={`transition duration-500 group-hover:scale-105 ${
            c.illustrated ? "object-cover object-top" : "object-cover"
          }`}
        />
        <span
          aria-hidden
          className={`absolute inset-0 bg-gradient-to-t to-transparent ${
            c.illustrated ? "from-black/90 via-black/35" : "from-black/85 via-black/30"
          }`}
        />
        <span className="absolute inset-x-3 bottom-2 z-10 font-display text-[15px] font-semibold uppercase leading-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65)]">
          {c.label}
        </span>
      </span>
      <span
        className={`block px-3 text-[12.5px] leading-snug text-neutral-700 ${
          c.illustrated ? "truncate py-2.5" : "line-clamp-3 min-h-[76px] py-3"
        }`}
      >
        {c.blurb}
      </span>
    </Link>
  );
}

function ExplorePanel() {
  return (
    <div role="region" aria-label="Explore More menu" className="grid gap-4 [grid-template-columns:repeat(3,minmax(0,240px))] max-[760px]:grid-cols-2">
      {EXPLORE_CARDS.map((c) => (
        <ImageCard key={c.href} card={c} />
      ))}
    </div>
  );
}

function LocationsPanel() {
  const { heading, rows, images } = LOCATIONS_MENU;
  return (
    <div role="region" aria-label="Locations menu" className="grid gap-7 lg:grid-cols-[1.15fr_1fr] lg:items-center">
      <div>
        <h2 className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-neutral-900">
          {heading[0]}
          <br />
          {heading[1]}
        </h2>
        <div className="mt-4 flex flex-col gap-2.5">
          {rows.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="flex items-baseline justify-between gap-3 rounded-md border border-neutral-200 bg-white px-4 py-3 transition hover:translate-x-0.5 hover:border-neutral-300 hover:bg-neutral-50"
            >
              <span className="font-display text-[17px] font-semibold uppercase tracking-tight text-neutral-900">{r.label}</span>
              <span className="font-display text-[11px] font-medium uppercase tracking-[0.1em]" style={{ color: RED }}>
                View location
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div aria-hidden className="grid h-[200px] grid-cols-2 gap-2.5">
        {images.map((src) => (
          <span key={src} className="relative block overflow-hidden rounded-md bg-neutral-900">
            <Image src={src} alt="" fill sizes="(max-width: 1280px) 25vw, 280px" className="object-cover" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Mobile drawer ----------------------------- */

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
  const isPrograms = item.label === "Programs";
  const isExplore = item.label === "Explore More";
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

      {item.children && expanded && isPrograms && (
        // Programs becomes a single-column photo list (thumbnail + title rows),
        // with Class Schedules as a utility row at the top.
        <div className="pb-3">
          <Link
            href={PROGRAMS_MENU.schedule.href}
            onClick={onNavigate}
            className="mb-2 block rounded bg-neutral-900 px-4 py-3 font-display text-sm font-semibold uppercase tracking-wide text-white"
          >
            {PROGRAMS_MENU.schedule.label}
          </Link>
          <Link
            href={PROGRAMS_MENU.all.href}
            onClick={onNavigate}
            className="mb-2 block rounded px-4 py-3 font-display text-sm font-semibold uppercase tracking-wide text-white"
            style={{ backgroundColor: RED }}
          >
            {PROGRAMS_MENU.all.label}
          </Link>
          <ul className="flex flex-col gap-1">
            {PROGRAMS_MENU.cards.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={onNavigate} className="flex items-center gap-3 rounded py-1.5 pr-2 hover:bg-white/5">
                  <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded bg-neutral-800">
                    <Image src={c.img} alt="" fill sizes="80px" className="object-cover object-top" />
                  </span>
                  <span className="font-display text-sm uppercase tracking-wide text-white/90">{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.children && expanded && isExplore && (
        // Explore More mirrors the Programs photo list on mobile.
        <ul className="flex flex-col gap-1 pb-3">
          {EXPLORE_CARDS.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onNavigate} className="flex items-center gap-3 rounded py-1.5 pr-2 hover:bg-white/5">
                <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded bg-neutral-800">
                  <Image src={c.img} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="font-display text-sm uppercase tracking-wide text-white/90">{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {item.children && expanded && !isPrograms && !isExplore && (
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
