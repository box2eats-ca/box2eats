"use client";

import { useState } from "react";
import { FAMILY, INDIVIDUAL, familyMonthly, money } from "@/content/pricing";

const RED = "#E11D2A";

export default function FamilyCalculator() {
  const [members, setMembers] = useState(2);
  const { monthly, perPerson, annualSaving } = familyMonthly(members);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.06)] sm:p-8">
      <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">Family membership calculator</h3>
      <p className="mt-2 text-sm text-neutral-600">
        See your household total. You save ${FAMILY.discountPerExtraMember} a month on every additional eligible member.
      </p>

      <div className="mt-6 flex items-center gap-4">
        <span className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Family members</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer members"
            disabled={members <= 1}
            onClick={() => setMembers((m) => Math.max(1, m - 1))}
            className="h-9 w-9 rounded border border-neutral-300 text-lg font-bold text-neutral-900 transition hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-black/40 disabled:opacity-40 disabled:hover:bg-transparent"
          >
            -
          </button>
          <span className="w-8 text-center text-2xl font-black tabular-nums text-neutral-900" aria-label={`${members} family members`}>
            {members}
          </span>
          <button
            type="button"
            aria-label="More members"
            disabled={members >= 8}
            onClick={() => setMembers((m) => Math.min(8, m + 1))}
            className="h-9 w-9 rounded border border-neutral-300 text-lg font-bold text-neutral-900 transition hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-black/40 disabled:opacity-40 disabled:hover:bg-transparent"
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

      <p className="mt-4 text-xs text-neutral-500">
        Based on ${INDIVIDUAL.price} per month for the first membership. All prices plus GST.
      </p>
    </div>
  );
}

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={`rounded-lg border p-4 text-center ${highlight ? "border-transparent" : "border-neutral-200 bg-neutral-50"}`}
      style={highlight ? { backgroundColor: RED } : undefined}
    >
      <div className={`text-2xl font-black tabular-nums ${highlight ? "text-white" : "text-neutral-900"}`}>{value}</div>
      <div className={`mt-1 text-xs font-semibold uppercase tracking-wide ${highlight ? "text-white/90" : "text-neutral-500"}`}>
        {label}
      </div>
    </div>
  );
}
