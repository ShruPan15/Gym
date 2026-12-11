/**
 * SIMULATED class booking service (this browser only). In production these
 * rules — capacity, eligibility, duplicates, overlaps — must be enforced on
 * the server inside a transaction. They are centralised here so that swap is easy.
 */
import { bookingRules } from "@/config/schedule";
import { planById } from "@/config/plans";
import type { Membership } from "@/lib/membership/types";
import { sessionById, sessionClass, type Session } from "./sessions";
import { addDays, todayKey } from "./time";

export type BookingStatus = "booked" | "cancelled";

export interface Booking {
  id: string;
  userId: string;
  sessionId: string;
  status: BookingStatus;
  bookedAt: string;
  cancelledAt?: string;
  /** How the booking was paid for. */
  access: "membership" | "drop-in";
  paymentId?: string;
}

const KEY = "ihf.bookings.v1";
export const BOOKINGS_EVENT = "ihf:bookings";
export const BOOKINGS_KEY = KEY;

const readAll = (): Booking[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};
const writeAll = (list: Booking[]) => {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(BOOKINGS_EVENT));
};

export const userBookings = (userId: string) => readAll().filter((b) => b.userId === userId);

/** Spots left = capacity − demo members − confirmed bookings in this browser. Never negative. */
export function spotsLeft(s: Session, all = readAll()) {
  const ours = all.filter((b) => b.sessionId === s.id && b.status === "booked").length;
  return Math.max(0, s.capacity - s.seededTaken - ours);
}

export type Eligibility =
  | { kind: "included" }
  | { kind: "drop-in"; priceCents: number; reason: string }
  | { kind: "window"; opensOn: string };

/** Can this member book this class, and how? */
export function eligibility(s: Session, membership: Membership | null, now = Date.now()): Eligibility {
  const tier = sessionClass(s).tier;
  const planKey = membership?.planId ?? "none";
  const lastDay = addDays(todayKey(now), bookingRules.windowDays[planKey] - 1);
  if (s.day > lastDay) return { kind: "window", opensOn: addDays(s.day, -(bookingRules.windowDays[planKey] - 1)) };
  if (membership && planById(membership.planId).classAccess[tier]) return { kind: "included" };
  return {
    kind: "drop-in",
    priceCents: bookingRules.dropInCents[tier],
    reason: !membership
      ? "You don't have a membership yet"
      : `${sessionClass(s).name} isn't included in ${planById(membership.planId).name}`,
  };
}

export type BookingError = "not_found" | "started" | "full" | "duplicate" | "overlap" | "window" | "payment_required";

export class BookingFailure extends Error {
  constructor(public code: BookingError, message: string) {
    super(message);
  }
}

/** Validates every business rule. Returns the session if the booking may proceed. */
export function checkBookable(userId: string, sessionId: string, membership: Membership | null, now = Date.now()) {
  const s = sessionById(sessionId);
  if (!s) throw new BookingFailure("not_found", "We couldn't find that class.");
  if (s.startsAt <= now) throw new BookingFailure("started", "This class has already started, so booking is closed.");
  const all = readAll();
  const mine = all.filter((b) => b.userId === userId && b.status === "booked");
  if (mine.some((b) => b.sessionId === s.id)) throw new BookingFailure("duplicate", "You're already booked into this class.");
  if (spotsLeft(s, all) <= 0) throw new BookingFailure("full", "Sorry, this class is full.");
  const clash = mine.map((b) => sessionById(b.sessionId)).find((o) => o && o.startsAt < s.endsAt && s.startsAt < o.endsAt);
  if (clash) throw new BookingFailure("overlap", `This overlaps with ${clash.title} at the same time, which you've already booked.`);
  const e = eligibility(s, membership, now);
  if (e.kind === "window") throw new BookingFailure("window", "Booking for this class isn't open yet for your plan.");
  return { session: s, eligibility: e };
}

export function book(userId: string, sessionId: string, membership: Membership | null, payment?: { id: string }) {
  const { eligibility: e } = checkBookable(userId, sessionId, membership);
  if (e.kind === "drop-in" && !payment) throw new BookingFailure("payment_required", "This class needs a drop-in payment.");
  const booking: Booking = {
    id: crypto.randomUUID(),
    userId,
    sessionId,
    status: "booked",
    bookedAt: new Date().toISOString(),
    access: e.kind === "included" ? "membership" : "drop-in",
    paymentId: payment?.id,
  };
  writeAll([...readAll(), booking]);
  return booking;
}

/** Cancels an upcoming booking; the spot becomes available again. History is kept. */
export function cancelBooking(userId: string, bookingId: string, now = Date.now()) {
  const all = readAll();
  const b = all.find((x) => x.id === bookingId && x.userId === userId);
  if (!b || b.status !== "booked") throw new BookingFailure("not_found", "That booking can't be cancelled.");
  const s = sessionById(b.sessionId);
  if (s && s.startsAt <= now) throw new BookingFailure("started", "This class has already started and can't be cancelled.");
  b.status = "cancelled";
  b.cancelledAt = new Date().toISOString();
  writeAll(all);
  return b;
}

/** Display status for a booking. */
export function bookingState(b: Booking, s: Session | undefined, now = Date.now()): "upcoming" | "completed" | "cancelled" {
  if (b.status === "cancelled") return "cancelled";
  return s && s.endsAt <= now ? "completed" : "upcoming";
}
