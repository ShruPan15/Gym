"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { formatTime } from "@/config/schedule";
import { bookingState } from "@/lib/booking/service";
import { sessionById, sessionTrainer } from "@/lib/booking/sessions";
import { formatDay } from "@/lib/booking/time";
import { useBookings } from "@/lib/booking/useBookings";

/** Next three upcoming classes for the dashboard overview. */
export function UpcomingBookings() {
  const { bookings } = useBookings();
  const upcoming = bookings
    .map((b) => ({ b, s: sessionById(b.sessionId) }))
    .filter((x): x is { b: typeof x.b; s: NonNullable<typeof x.s> } => !!x.s && bookingState(x.b, x.s) === "upcoming")
    .sort((a, b) => a.s.startsAt - b.s.startsAt);

  return (
    <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
      <h2 className="text-lg font-semibold text-navy">Upcoming classes</h2>
      {upcoming.length === 0 ? (
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
          You haven&apos;t booked any classes yet. Explore the timetable and reserve a spot. Your bookings will appear here.
        </p>
      ) : (
        <ul className="mt-4 flex-1 divide-y divide-navy/10">
          {upcoming.slice(0, 3).map(({ b, s }) => (
            <li key={b.id} className="flex items-center gap-4 py-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy text-orange"><CalendarCheck className="h-5 w-5" aria-hidden /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-navy">{s.title}</span>
                <span className="block text-sm text-muted">{formatDay(s.day, { weekday: "short", day: "numeric", month: "short" })} · {formatTime(s.time)} · {sessionTrainer(s).name}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <Link href={upcoming.length ? "/dashboard/bookings" : "/schedule"} className="mt-6 inline-flex items-center gap-1 self-start font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
        {upcoming.length ? `View all bookings (${upcoming.length} upcoming)` : "View schedule"} <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
