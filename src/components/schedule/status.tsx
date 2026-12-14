import clsx from "clsx";
import { Ban, CalendarCheck, CheckCircle2, CircleDot, Clock3, Lock, TriangleAlert, XCircle } from "lucide-react";
import { bookingRules } from "@/config/schedule";
import type { Booking, Eligibility } from "@/lib/booking/service";
import type { Session } from "@/lib/booking/sessions";
import { formatDay } from "@/lib/booking/time";

export type SessionStatus = "available" | "limited" | "full" | "booked" | "cancelled" | "completed" | "closed" | "window";

export function sessionStatus(s: Session, spots: number, mine: Booking | undefined, elig: Eligibility | null, now = Date.now()): SessionStatus {
  if (mine?.status === "booked") return s.endsAt <= now ? "completed" : "booked";
  if (s.startsAt <= now) return "closed";
  if (spots <= 0) return "full";
  if (mine?.status === "cancelled") return "cancelled";
  if (elig?.kind === "window") return "window";
  return spots <= bookingRules.limitedAt ? "limited" : "available";
}

const meta: Record<SessionStatus, { label: string; icon: typeof CircleDot; cls: string }> = {
  available: { label: "Available", icon: CircleDot, cls: "bg-[#e7f6ee] text-[#0f6a3c]" },
  limited: { label: "Limited spots", icon: TriangleAlert, cls: "bg-orange-50 text-[#a34400]" },
  full: { label: "Full", icon: Ban, cls: "bg-navy/[0.07] text-charcoal" },
  booked: { label: "Booked", icon: CalendarCheck, cls: "bg-navy text-white" },
  cancelled: { label: "Cancelled", icon: XCircle, cls: "bg-[#fdecec] text-[#a11b1b]" },
  completed: { label: "Completed", icon: CheckCircle2, cls: "bg-navy/[0.07] text-charcoal" },
  closed: { label: "Booking closed", icon: Lock, cls: "bg-navy/[0.07] text-charcoal/85" },
  window: { label: "Not open yet", icon: Clock3, cls: "bg-navy/[0.07] text-charcoal" },
};

/** Status pill: icon + text, never colour alone. */
export function StatusBadge({ status, opensOn, className }: { status: SessionStatus; opensOn?: string; className?: string }) {
  const m = meta[status];
  return (
    <span className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", m.cls, className)}>
      <m.icon className="h-3.5 w-3.5" aria-hidden />
      {status === "window" && opensOn ? `Opens ${formatDay(opensOn, { weekday: "short", day: "numeric", month: "short" })}` : m.label}
    </span>
  );
}

/** Capacity bar with a text equivalent. */
export function SpotsMeter({ spots, capacity }: { spots: number; capacity: number }) {
  const taken = capacity - spots;
  return (
    <span className="flex items-center gap-2 text-[13px] text-muted">
      <span aria-hidden className="h-1.5 w-16 overflow-hidden rounded-full bg-navy/10">
        <span className={clsx("block h-full rounded-full", spots === 0 ? "bg-navy/40" : spots <= bookingRules.limitedAt ? "bg-orange" : "bg-success")} style={{ width: `${(taken / capacity) * 100}%` }} />
      </span>
      {spots === 0 ? `Full · ${capacity} spots` : `${spots} of ${capacity} spots left`}
    </span>
  );
}
