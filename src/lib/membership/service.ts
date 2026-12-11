/**
 * SIMULATED membership billing (test mode). No real money moves and nothing is
 * charged on a schedule — "next billing date" is informational only.
 * Prices always come from config/plans.ts, never from the URL or the page.
 */
import { planById, type PlanId } from "@/config/plans";
import { testCards, type TestOutcome } from "./testCards";
import type { BillingRecord, Membership, Payment } from "./types";

const KEY = "ihf.billing.v1";
const EVENT = "ihf:billing";

const readAll = (): Record<string, BillingRecord> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
};
const writeAll = (all: Record<string, BillingRecord>) => {
  localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event(EVENT));
};

export const BILLING_EVENT = EVENT;
export const BILLING_KEY = KEY;

const addMonth = (d: Date) => {
  const n = new Date(d);
  n.setMonth(n.getMonth() + 1);
  return n;
};
const rand = (n: number) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");

/** Reads a member's record, rolling forward any state whose date has passed. */
export function getBilling(userId: string): BillingRecord {
  const all = readAll();
  const rec: BillingRecord = all[userId] ?? { membership: null, payments: [] };
  const m = rec.membership;
  if (m && new Date(m.nextBillingDate) <= new Date()) {
    if (m.status === "cancelling") rec.membership = null; // cancellation took effect
    else {
      // Simulated renewal: move the period forward and apply any scheduled downgrade.
      m.periodStart = m.nextBillingDate;
      m.nextBillingDate = addMonth(new Date(m.nextBillingDate)).toISOString();
      if (m.pendingPlanId) {
        m.planId = m.pendingPlanId;
        delete m.pendingPlanId;
      }
    }
    all[userId] = rec;
    writeAll(all);
  }
  return rec;
}

const save = (userId: string, rec: BillingRecord) => {
  const all = readAll();
  all[userId] = rec;
  writeAll(all);
};

/** What a checkout for `planId` means for this member right now. */
export function quote(userId: string, planId: PlanId, now = new Date()) {
  const { membership: m } = getBilling(userId);
  const plan = planById(planId);
  if (!m) return { kind: "new" as const, amountCents: plan.priceCents, startsAt: now, nextBillingDate: addMonth(now) };
  if (m.planId === planId) return { kind: "same" as const, amountCents: 0, membership: m };
  const current = planById(m.planId);
  if (plan.priceCents < current.priceCents) {
    return { kind: "downgrade" as const, amountCents: 0, effective: new Date(m.nextBillingDate), membership: m };
  }
  // Upgrade: charge the price difference for the days left in this period.
  const start = new Date(m.periodStart).getTime();
  const end = new Date(m.nextBillingDate).getTime();
  const fraction = Math.min(1, Math.max(0, (end - now.getTime()) / (end - start)));
  // Minimum charge of $1 keeps the test payment meaningful near the end of a period.
  const amountCents = Math.max(100, Math.round((plan.priceCents - current.priceCents) * fraction));
  return { kind: "upgrade" as const, amountCents, fraction, nextBillingDate: new Date(m.nextBillingDate), membership: m };
}

const inFlight = new Set<string>();

/**
 * Runs a simulated test-mode charge and, only if it succeeds, activates or
 * upgrades the membership. Guarded against duplicate submissions.
 */
export async function checkout(userId: string, planId: PlanId, card: { number: string }, idempotencyKey: string) {
  if (inFlight.has(idempotencyKey)) throw new Error("duplicate_submission");
  inFlight.add(idempotencyKey);
  try {
    await new Promise((r) => setTimeout(r, 1400)); // simulated processing time
    const rec = getBilling(userId);
    // Already processed this attempt (e.g. double click / refresh) → return the existing result.
    const existing = rec.payments.find((p) => p.id === `pi_test_${idempotencyKey}`);
    if (existing) return { payment: existing, membership: rec.membership };

    const q = quote(userId, planId);
    if (q.kind === "same" || q.kind === "downgrade") throw new Error("no_payment_needed");

    const tc = testCards.find((t) => t.number === card.number.replace(/\D/g, ""));
    const outcome: TestOutcome = tc?.outcome ?? "declined";
    const plan = planById(planId);
    const payment: Payment = {
      id: `pi_test_${idempotencyKey}`,
      type: "membership",
      description: q.kind === "upgrade" ? `Upgrade to ${plan.name} (prorated)` : `${plan.name} membership — first month`,
      planId,
      amountCents: q.amountCents,
      status: outcome === "success" ? "succeeded" : outcome === "processing_error" ? "failed" : "declined",
      cardBrand: tc?.brand ?? "Card",
      cardLast4: card.number.replace(/\D/g, "").slice(-4),
      failureReason: outcome === "success" ? undefined : outcome.replace(/_/g, " "),
      createdAt: new Date().toISOString(),
    };
    rec.payments = [payment, ...rec.payments];

    // A failed payment never activates anything.
    if (payment.status === "succeeded") {
      const now = new Date();
      if (q.kind === "new") {
        rec.membership = {
          id: crypto.randomUUID(),
          memberId: `IHF-${now.getFullYear()}-${rand(5)}`,
          planId,
          status: "active",
          startDate: now.toISOString(),
          periodStart: now.toISOString(),
          nextBillingDate: addMonth(now).toISOString(),
          memberSince: now.toISOString(),
        };
      } else if (rec.membership) {
        rec.membership = { ...rec.membership, planId, status: "active", pendingPlanId: undefined };
      }
    }
    save(userId, rec);
    return { payment, membership: rec.membership };
  } finally {
    inFlight.delete(idempotencyKey);
  }
}

/** Schedules a cheaper plan from the next billing date (no payment). */
export function scheduleDowngrade(userId: string, planId: PlanId) {
  const rec = getBilling(userId);
  if (!rec.membership) return rec;
  rec.membership = { ...rec.membership, pendingPlanId: planId, status: "active" };
  save(userId, rec);
  return rec;
}

export function cancelScheduledChange(userId: string) {
  const rec = getBilling(userId);
  if (rec.membership) {
    delete rec.membership.pendingPlanId;
    save(userId, rec);
  }
  return rec;
}

/** Cancels at the end of the paid period; access continues until then. */
export function cancelMembership(userId: string) {
  const rec = getBilling(userId);
  if (rec.membership) {
    rec.membership = { ...rec.membership, status: "cancelling", pendingPlanId: undefined };
    save(userId, rec);
  }
  return rec;
}

export function resumeMembership(userId: string) {
  const rec = getBilling(userId);
  if (rec.membership) {
    rec.membership = { ...rec.membership, status: "active" };
    save(userId, rec);
  }
  return rec;
}

export const formatDate = (iso: string | Date, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso).toLocaleDateString(undefined, opts);

export type { Membership, Payment };

/** Simulated pay-per-class charge. Only a successful payment should lead to a booking. */
export async function chargeDropIn(userId: string, amountCents: number, description: string, cardNumber: string, idempotencyKey: string) {
  if (inFlight.has(idempotencyKey)) throw new Error("duplicate_submission");
  inFlight.add(idempotencyKey);
  try {
    await new Promise((r) => setTimeout(r, 1100));
    const rec = getBilling(userId);
    const id = `pi_test_${idempotencyKey}`;
    const existing = rec.payments.find((p) => p.id === id);
    if (existing) return existing;
    const tc = testCards.find((t) => t.number === cardNumber);
    const outcome: TestOutcome = tc?.outcome ?? "declined";
    const payment: Payment = {
      id,
      type: "drop-in",
      description,
      amountCents,
      status: outcome === "success" ? "succeeded" : outcome === "processing_error" ? "failed" : "declined",
      cardBrand: tc?.brand ?? "Card",
      cardLast4: cardNumber.slice(-4),
      failureReason: outcome === "success" ? undefined : outcome.replace(/_/g, " "),
      createdAt: new Date().toISOString(),
    };
    rec.payments = [payment, ...rec.payments];
    save(userId, rec);
    return payment;
  } finally {
    inFlight.delete(idempotencyKey);
  }
}
