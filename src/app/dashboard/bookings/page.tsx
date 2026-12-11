"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { FormAlert } from "@/components/forms/Field";
import { StatusBadge } from "@/components/schedule/status";
import { buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatTime } from "@/config/schedule";
import { useAuth } from "@/lib/auth/AuthProvider";
import { BookingFailure, bookingState, cancelBooking, type Booking } from "@/lib/booking/service";
import { sessionById, sessionClass, sessionTrainer, type Session } from "@/lib/booking/sessions";
import { formatDay } from "@/lib/booking/time";
import { useBookings } from "@/lib/booking/useBookings";

type Tab = "upcoming" | "completed" | "cancelled";
const tabs: { id: Tab; label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

export default function MyBookingsPage() {
  const { user } = useAuth();
  const { bookings } = useBookings();
  const [tab, setTab] = useState<Tab>("upcoming");
  const [toCancel, setToCancel] = useState<{ b: Booking; s: Session } | null>(null);
  const [msg, setMsg] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  const grouped = useMemo(() => {
    const out: Record<Tab, { b: Booking; s: Session }[]> = { upcoming: [], completed: [], cancelled: [] };
    for (const b of bookings) {
      const s = sessionById(b.sessionId);
      if (!s) continue;
      out[bookingState(b, s)].push({ b, s });
    }
    out.upcoming.sort((x, y) => x.s.startsAt - y.s.startsAt);
    out.completed.sort((x, y) => y.s.startsAt - x.s.startsAt);
    out.cancelled.sort((x, y) => (y.b.cancelledAt ?? "").localeCompare(x.b.cancelledAt ?? ""));
    return out;
  }, [bookings]);

  if (!user) return null;
  const list = grouped[tab];

  return (
    <div className="space-y-6">
      {msg && <FormAlert tone={msg.tone} onDismiss={() => setMsg(null)}>{msg.text}</FormAlert>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Bookings" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1 ring-1 ring-navy/[0.06] [scrollbar-width:none]">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="bookings-panel"
              onClick={() => setTab(t.id)}
              className={clsx("h-10 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition sm:px-4", tab === t.id ? "bg-navy text-white" : "text-navy hover:bg-off-white")}
            >
              {t.label} <span className={tab === t.id ? "text-white/60" : "text-muted"}>({grouped[t.id].length})</span>
            </button>
          ))}
        </div>
        <Link href="/schedule" className={buttonClass("primary", "md")}>
          Book a Class <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div id="bookings-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {list.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-10 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-orange-600" aria-hidden />
            <p className="mt-3 text-lg font-semibold text-navy">
              {tab === "upcoming" ? "No upcoming bookings" : tab === "completed" ? "No completed classes yet" : "No cancelled bookings"}
            </p>
            <p className="mt-1 text-muted">{tab === "upcoming" ? "Find a class that fits your week and reserve a spot." : "They'll appear here."}</p>
            {tab === "upcoming" && <Link href="/schedule" className={buttonClass("dark", "md", "mt-5")}>View Schedule</Link>}
          </div>
        ) : (
          <ul className="space-y-3">
            {list.map(({ b, s }) => {
              const c = sessionClass(s);
              return (
                <li key={b.id} className="grid gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-navy/[0.06] sm:grid-cols-[150px_1fr_auto] sm:items-center sm:p-6">
                  <div>
                    <p className="text-sm font-semibold text-orange-600">{formatDay(s.day, { weekday: "short", day: "numeric", month: "short" })}</p>
                    <p className="font-display text-3xl font-bold leading-none text-navy">{formatTime(s.time)}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">
                      <Link href={`/classes/${c.slug}`} className="hover:text-orange-600">{s.title}</Link>
                    </h3>
                    <p className="text-sm text-muted">
                      {sessionTrainer(s).name} · {s.durationMin} min · {b.access === "drop-in" ? "Drop-in (test payment)" : "Included in membership"}
                    </p>
                    <div className="mt-2">
                      <StatusBadge status={tab === "upcoming" ? "booked" : tab === "completed" ? "completed" : "cancelled"} />
                    </div>
                  </div>
                  {tab === "upcoming" && (
                    <button
                      type="button"
                      onClick={() => setToCancel({ b, s })}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-danger/40 px-5 text-sm font-semibold text-danger transition hover:bg-danger hover:text-white"
                      aria-label={`Cancel booking for ${s.title} on ${formatDay(s.day)}`}
                    >
                      Cancel Booking
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="text-sm text-muted">You can cancel any time before a class starts; your spot is released for other members. Drop-in payments are test payments and are not refunded in this demo.</p>

      <Modal
        open={!!toCancel}
        onClose={() => setToCancel(null)}
        title="Cancel booking?"
        footer={
          <>
            <button type="button" onClick={() => setToCancel(null)} className={buttonClass("ghost", "md")}>Keep Booking</button>
            <button
              type="button"
              onClick={() => {
                if (!toCancel) return;
                try {
                  cancelBooking(user.id, toCancel.b.id);
                  setMsg({ tone: "success", text: `Your booking for ${toCancel.s.title} has been cancelled and the spot released.` });
                } catch (e) {
                  setMsg({ tone: "error", text: e instanceof BookingFailure ? e.message : "We couldn't cancel that booking." });
                }
                setToCancel(null);
              }}
              className="inline-flex h-11 items-center justify-center rounded-full bg-danger px-5 text-sm font-semibold text-white hover:bg-[#b91c1c]"
            >
              Yes, Cancel
            </button>
          </>
        }
      >
        {toCancel && (
          <p>
            You&apos;re about to cancel <strong>{toCancel.s.title}</strong> on {formatDay(toCancel.s.day)} at {formatTime(toCancel.s.time)}. Your spot will be released.
          </p>
        )}
      </Modal>
    </div>
  );
}
