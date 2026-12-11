/**
 * Membership plans. Monthly prices are CONFIRMED by the client;
 * benefits and rules are PROPOSED demonstration content (easy to edit here).
 * Prices are integer cents.
 */
export const formatPrice = (cents: number) =>
  `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;

export type PlanId = "basic" | "plus" | "elite";
export type ClassTier = "standard" | "premium";

export interface Plan {
  id: PlanId;
  name: string;
  priceCents: number;
  pitch: string;
  idealFor: string;
  benefits: string[];
  shopDiscountPct: number;
  /** Which class tiers are included at no extra cost. */
  classAccess: Record<ClassTier, boolean>;
  priorityBooking: boolean;
  ptSessionsPerMonth: number;
  recommended?: boolean;
}

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    priceCents: 2900,
    pitch: "For independent training on your own schedule.",
    idealFor: "You know your routine and want great equipment.",
    benefits: [
      "Gym access during standard hours",
      "Strength and cardio equipment",
      "Locker room access",
      "Personal member dashboard",
      "Group classes available separately",
    ],
    shopDiscountPct: 0,
    classAccess: { standard: false, premium: false },
    priorityBooking: false,
    ptSessionsPerMonth: 0,
  },
  {
    id: "plus",
    name: "Plus",
    priceCents: 4900,
    pitch: "Variety, flexibility and group training.",
    idealFor: "You want coached classes and more ways to train.",
    benefits: [
      "Everything in Basic",
      "Standard group fitness classes",
      "Online class booking",
      "Additional training zones",
      "10% off eligible shop items",
    ],
    shopDiscountPct: 10,
    classAccess: { standard: true, premium: false },
    priorityBooking: false,
    ptSessionsPerMonth: 0,
    recommended: true,
  },
  {
    id: "elite",
    name: "Elite",
    priceCents: 7900,
    pitch: "The complete, premium Iron Harbor experience.",
    idealFor: "You want every class, priority spots and 1:1 coaching.",
    benefits: [
      "Everything in Plus",
      "Priority class booking",
      "1 personal training session / month",
      "Premium fitness classes included",
      "15% off eligible shop items",
      "Premium member benefits",
    ],
    shopDiscountPct: 15,
    classAccess: { standard: true, premium: true },
    priorityBooking: true,
    ptSessionsPerMonth: 1,
  },
];

export const planById = (id: PlanId) => plans.find((p) => p.id === id)!;

/** Feature comparison — `true`/`false` render as included/not included; strings render as text. */
export const comparison: { group: string; rows: { label: string; values: Record<PlanId, boolean | string> }[] }[] = [
  {
    group: "Gym access",
    rows: [
      { label: "Gym access during standard hours", values: { basic: true, plus: true, elite: true } },
      { label: "Strength and cardio equipment", values: { basic: true, plus: true, elite: true } },
      { label: "Locker room access", values: { basic: true, plus: true, elite: true } },
      { label: "Additional training zones", values: { basic: false, plus: true, elite: true } },
    ],
  },
  {
    group: "Classes",
    rows: [
      { label: "Standard group classes", values: { basic: "Pay per class", plus: true, elite: true } },
      { label: "Premium classes (Pilates, Boxing)", values: { basic: "Pay per class", plus: "Pay per class", elite: true } },
      { label: "Online class booking", values: { basic: false, plus: true, elite: true } },
      { label: "Priority class booking", values: { basic: false, plus: false, elite: true } },
    ],
  },
  {
    group: "Extras",
    rows: [
      { label: "Personal training", values: { basic: false, plus: false, elite: "1 session / month" } },
      { label: "Shop discount", values: { basic: false, plus: "10%", elite: "15%" } },
      { label: "Personal member dashboard", values: { basic: true, plus: true, elite: true } },
      { label: "Premium member benefits", values: { basic: false, plus: false, elite: true } },
    ],
  },
];

/** Demonstration billing & cancellation rules — clearly disclosed, to be confirmed by the client. */
export const billingNotes = [
  { title: "Monthly billing", body: "Plans are priced per month. No initiation fees or annual contracts are added." },
  { title: "Change any time", body: "Upgrades apply straight away. Downgrades take effect from your next billing date." },
  { title: "Cancel from your dashboard", body: "Cancel online at any time. Your access continues until the end of the period you've paid for." },
  { title: "Test mode", body: "Checkout on this site runs in test mode. No real payments are taken." },
];

export const membershipFaqs = [
  {
    q: "Which plan should I choose as a beginner?",
    a: "Most beginners start with Plus. Coached group classes are the easiest way to learn good technique and build a routine, and you can switch plans at any time.",
  },
  {
    q: "Can Basic members join group classes?",
    a: "Yes. Basic members can pay per class for eligible sessions. If you find yourself booking more than a few classes a month, Plus usually works out better value.",
  },
  {
    q: "What's the difference between standard and premium classes?",
    a: "Standard classes (like Strength, HIIT, Yoga and Indoor Cycling) are included with Plus and Elite. Premium classes (Pilates and Boxing & Conditioning) are included with Elite, and available to other members per class.",
  },
  {
    q: "How does the Elite personal training session work?",
    a: "Elite members get one 1:1 session with a coach each month. Use it for a programme review, technique work or goal setting.",
  },
  {
    q: "How do I cancel or change my membership?",
    a: "From the My Membership page in your dashboard. Upgrades apply immediately; downgrades and cancellations take effect at the end of your current billing period.",
  },
  {
    q: "Are these the final benefits and rules?",
    a: "Prices are confirmed. Benefits and the billing rules above are proposed for this preview and may change before launch.",
  },
];

export const tierLabel: Record<ClassTier, string> = {
  standard: "Included with Plus & Elite",
  premium: "Included with Elite",
};
