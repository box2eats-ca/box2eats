// Membership pricing - single source of truth. Update values here and they
// flow through the homepage pricing section, the family calculator and the
// (Phase 2) Memberships & Pricing page. All prices are in CAD and subject to
// GST. No em dashes anywhere (site-wide rule).

export const GST_NOTE = "All prices are subject to GST.";

/**
 * Format a CAD amount for display. Whole dollars stay plain ($189), amounts
 * with cents show exactly two decimals ($151.50, $155.67). Shared by the
 * homepage pricing table, the /memberships table and the family calculator so
 * money reads consistently everywhere.
 */
export const money = (n: number) =>
  n.toLocaleString("en-CA", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });

export const INDIVIDUAL = {
  price: 189,
  period: "month",
  gstLabel: "+ GST",
  features: [
    "Unlimited classes",
    "Access to all three gyms",
    "Month-to-month membership",
    "No long-term contract",
    "30-day cancellation policy",
  ],
} as const;

// Family discount: every additional eligible family membership saves $50/month.
// So member #1 pays the base price and each additional member pays base minus
// the discount. monthly = base + (n - 1) * (base - discount).
export const FAMILY = {
  discountPerExtraMember: 50,
  headline: "Families that train together, save together.",
  blurb:
    "Save $50 per month on every additional eligible family membership. Two family members can train for an average of just $164 per person, per month, saving a combined $600 a year.",
  // Reference table straight from the brief, used for the static display.
  rows: [
    { members: 1, monthly: 189, perPerson: 189 },
    { members: 2, monthly: 328, perPerson: 164 },
    { members: 3, monthly: 467, perPerson: 155.67 },
    { members: 4, monthly: 606, perPerson: 151.5 },
  ],
} as const;

/** Compute the family monthly total and per-person average for n members. */
export function familyMonthly(members: number): { monthly: number; perPerson: number; annualSaving: number } {
  const n = Math.max(1, Math.round(members));
  const extra = INDIVIDUAL.price - FAMILY.discountPerExtraMember; // 139
  const monthly = INDIVIDUAL.price + (n - 1) * extra;
  const perPerson = monthly / n;
  const annualSaving = (n * INDIVIDUAL.price - monthly) * 12;
  return { monthly, perPerson, annualSaving };
}
