"use client";

import { useState } from "react";
import { FAMILY, INDIVIDUAL, familyMonthly } from "@/content/pricing";

const RED = "#E11D2A";

const money = (n: number) =>
  n.toLocaleString("en-CA", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });

export default function FamilyCalculator() {
  const [members, setMembers] = useState(2);
  const { monthly, perPerson, annualSaving } = familyMonthly(members);

  return (
    <div className="rounded-xl border border-white/15 bg-neutral-950 p-6 sm:p-8">
      <h3 className="text-xl font-black uppercase tracking-tight">Family membership calculator</h3>
      <p className="mt-2 text-sm text-white/60">
        See your household total. You save ${FAMILY.discountPerExtraMember} a month on every additional eligible member.
      </p>

      <div className="mt-6 flex items-center gap-4">
        <span className="text-sm font-semibold uppercase tracking-wide text-white/70">Family members</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer members"
            disabled={members <= 1}
            onClick={() => setMembers((m) => Math.max(1, m - 1))}
            className="h-9 w-9 rounded border border-white/20 text-lg font-bold text-white transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-40 disabled:hover:bg-transparent"
          >
            -
          </button>
          <span className="w-8 text-center text-2xl font-black tabular-nums" aria-label={`${members} family members`}>
            {members}
          </span>
          <button
            type="button"
            aria-label="More members"
            disabled={members >= 8}
            onClick={() => setMembers((m) => Math.min(8, m + 1))}
            className="h-9 w-9 rounded border border-white/20 text-lg font-bold text-white transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-40 disabled:hover:bg-transparent"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
        <Stat label="Monthly total" value={`$${money(monthly)}`} />
        <Stat label="Average per person" value={`$${money(perPerson)}`} highlight />
        <Stat label="Saved per year" value={`$${money(annualSaving)}`} />
      </div>

      <p className="mt-4 text-xs text-white/50">
        Based on ${INDIVIDUAL.price} per month for the first membership. All prices plus GST.
      </p>
    </div>
  );
}

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className="rounded-lg border border-white/10 p-4 text-center"
      style={highlight ? { backgroundColor: RED } : undefined}
    >
      <div className="text-2xl font-black tabular-nums">{value}</div>
      <div className={`mt-1 text-xs font-semibold uppercase tracking-wide ${highlight ? "text-white/90" : "text-white/55"}`}>
        {label}
      </div>
    </div>
  );
}
