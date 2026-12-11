/**
 * SIMULATED pickup orders (test mode, this browser only). Stock and prices are
 * re-checked when the order is placed; a failed payment never creates an order.
 */
import { shopSettings } from "@/config/products";
import { gymTimeToUtc, type DayKey } from "@/lib/booking/time";
import { testCards, type TestOutcome } from "@/lib/membership/testCards";
import { adjustSold, stockLeft } from "./inventory";
import { resolveLines, totals, type CartLine } from "./pricing";
import type { PlanId } from "@/config/plans";

export type OrderStatus = "payment_pending" | "confirmed" | "preparing" | "ready" | "picked_up" | "cancelled";

export const statusLabel: Record<OrderStatus, string> = {
  payment_pending: "Payment pending",
  confirmed: "Order confirmed",
  preparing: "Preparing",
  ready: "Ready for pickup",
  picked_up: "Picked up",
  cancelled: "Cancelled",
};

export const pickupWindows = [
  { id: "morning", label: "Morning", range: "8:00 AM – 12:00 PM", start: "08:00", end: "12:00" },
  { id: "afternoon", label: "Afternoon", range: "12:00 PM – 5:00 PM", start: "12:00", end: "17:00" },
  { id: "evening", label: "Evening", range: "5:00 PM – 9:00 PM", start: "17:00", end: "21:00" },
] as const;
export type PickupWindowId = (typeof pickupWindows)[number]["id"];

export interface OrderItem {
  slug: string;
  variantId: string;
  name: string;
  variantLabel?: string;
  qty: number;
  unitCents: number;
}

export interface Order {
  id: string;
  number: string;
  userId: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountPct: number;
  tax: number;
  total: number;
  customer: { name: string; email: string; phone: string };
  pickup: { day: DayKey; window: PickupWindowId };
  readyAt: string;
  payment: { ref: string; status: "succeeded"; cardLast4: string; cardBrand: string };
  /** Demo-only manual progression (index into the lifecycle). */
  demoStage?: number;
  cancelledAt?: string;
}

const KEY = "ihf.orders.v1";
export const ORDERS_EVENT = "ihf:orders";
export const ORDERS_KEY = KEY;

const readAll = (): Order[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};
const writeAll = (list: Order[]) => {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(ORDERS_EVENT));
};

export const userOrders = (userId: string) =>
  readAll().filter((o) => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const orderById = (userId: string, id: string) => readAll().find((o) => o.userId === userId && (o.id === id || o.number === id));

const lifecycle: OrderStatus[] = ["confirmed", "preparing", "ready", "picked_up"];

/** Current status: time-based progression, unless cancelled or advanced in the demo. */
export function orderStatus(o: Order, now = Date.now()): OrderStatus {
  if (o.cancelledAt) return "cancelled";
  const byTime = now >= new Date(o.readyAt).getTime() ? 2 : now >= new Date(o.createdAt).getTime() + 15 * 60_000 ? 1 : 0;
  return lifecycle[Math.max(byTime, o.demoStage ?? 0)];
}

export { lifecycle as orderLifecycle };

/** When an order would be ready for a given pickup slot. Null if the slot can't be met. */
export function readyTimeFor(day: DayKey, windowId: PickupWindowId, now = Date.now()) {
  const w = pickupWindows.find((x) => x.id === windowId)!;
  const start = gymTimeToUtc(day, w.start);
  const end = gymTimeToUtc(day, w.end);
  const ready = Math.max(now + shopSettings.readyAfterMinutes * 60_000, start);
  return ready <= end - 30 * 60_000 ? ready : null;
}

export class OrderError extends Error {
  constructor(public code: "stock" | "payment" | "empty" | "pickup" | "duplicate", message: string, public outcome?: TestOutcome) {
    super(message);
  }
}

const inFlight = new Set<string>();
const code = () => [...crypto.getRandomValues(new Uint8Array(5))].map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");

export async function placeOrder(args: {
  userId: string;
  planId: PlanId | null;
  lines: CartLine[];
  customer: Order["customer"];
  pickup: Order["pickup"];
  cardNumber: string;
  idempotencyKey: string;
}) {
  const { idempotencyKey: key } = args;
  if (inFlight.has(key)) throw new OrderError("duplicate", "Your order is already being processed.");
  inFlight.add(key);
  try {
    const existing = readAll().find((o) => o.payment.ref === `pi_test_${key}`);
    if (existing) return existing;

    const resolved = resolveLines(args.lines);
    if (!resolved.length) throw new OrderError("empty", "Your cart is empty.");
    const problem = resolved.find((l) => l.problem);
    if (problem) {
      throw new OrderError("stock", `${problem.product.name}${problem.product.optionName ? ` (${problem.variant.label})` : ""} ${problem.available ? `only has ${problem.available} left` : "is now out of stock"}. Please update your cart.`);
    }
    const readyAt = readyTimeFor(args.pickup.day, args.pickup.window);
    if (!readyAt) throw new OrderError("pickup", "That pickup window is no longer available. Please choose another.");

    await new Promise((r) => setTimeout(r, 1300)); // simulated processing
    const tc = testCards.find((t) => t.number === args.cardNumber);
    const outcome: TestOutcome = tc?.outcome ?? "declined";
    if (outcome !== "success") throw new OrderError("payment", "Payment failed", outcome);

    // Re-check stock after the (simulated) network delay — someone may have bought the last one.
    if (resolveLines(args.lines).some((l) => l.problem)) throw new OrderError("stock", "Some items sold out while you were checking out. Your card wasn't charged.");

    const t = totals(resolved, args.planId);
    const now = new Date();
    const order: Order = {
      id: crypto.randomUUID(),
      number: `IHF-ORD-${code()}`,
      userId: args.userId,
      createdAt: now.toISOString(),
      items: resolved.map((l) => ({
        slug: l.slug,
        variantId: l.variantId,
        name: l.product.name,
        variantLabel: l.product.optionName ? `${l.product.optionName}: ${l.variant.label}` : undefined,
        qty: l.qty,
        unitCents: l.unitCents,
      })),
      subtotal: t.subtotal,
      discount: t.discount,
      discountPct: t.discountPct,
      tax: t.tax,
      total: t.total,
      customer: args.customer,
      pickup: args.pickup,
      readyAt: new Date(readyAt).toISOString(),
      payment: { ref: `pi_test_${key}`, status: "succeeded", cardLast4: args.cardNumber.slice(-4), cardBrand: tc?.brand ?? "Card" },
    };
    adjustSold(order.items, 1);
    writeAll([...readAll(), order]);
    return order;
  } finally {
    inFlight.delete(key);
  }
}

/** Members can cancel until the order is ready; stock is returned. */
export function cancelOrder(userId: string, id: string) {
  const all = readAll();
  const o = all.find((x) => x.userId === userId && x.id === id);
  if (!o) throw new Error("Order not found");
  const s = orderStatus(o);
  if (s !== "confirmed" && s !== "preparing") throw new Error("This order can no longer be cancelled.");
  o.cancelledAt = new Date().toISOString();
  adjustSold(o.items, -1);
  writeAll(all);
}

/** Demo helper: moves an order to its next lifecycle stage. */
export function advanceOrder(userId: string, id: string) {
  const all = readAll();
  const o = all.find((x) => x.userId === userId && x.id === id);
  if (!o || o.cancelledAt) return;
  const current = lifecycle.indexOf(orderStatus(o));
  o.demoStage = Math.min(lifecycle.length - 1, current + 1);
  writeAll(all);
}

export { stockLeft };
