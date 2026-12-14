"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { CalendarDays, ChevronLeft, ChevronRight, LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { classCategories, classTypes, type ClassCategory, type Difficulty } from "@/config/classes";
import { formatTime } from "@/config/schedule";
import { trainers } from "@/config/trainers";
import { useAuth } from "@/lib/auth/AuthProvider";
import { eligibility, spotsLeft, type Booking } from "@/lib/booking/service";
import { scheduleRange, sessionById, sessionClass, sessionsForDay, sessionTrainer, type Session } from "@/lib/booking/sessions";
import { addDays, formatDay, mondayOf, todayKey, tzLabel, type DayKey } from "@/lib/booking/time";
import { useBookings } from "@/lib/booking/useBookings";
import { useBilling } from "@/lib/membership/useBilling";
import { BookingDialog } from "./BookingDialog";
import { sessionStatus, SpotsMeter, StatusBadge } from "./status";

type TimeOfDay = "" | "morning" | "afternoon" | "evening";
interface Filters {
  category: "" | ClassCategory;
  classSlug: string;
  trainer: string;
  difficulty: "" | Difficulty;
  time: TimeOfDay;
  availableOnly: boolean;
}
const emptyFilters: Filters = { category: "", classSlug: "", trainer: "", difficulty: "", time: "", availableOnly: false };

const timeOf = (t: string): TimeOfDay => {
  const h = Number(t.slice(0, 2));
  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
};

const selectCls =
  "h-11 w-full rounded-xl border border-navy/15 bg-white px-3 text-[15px] text-navy focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/20";

export function ScheduleView() {
  const params = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { membership } = useBilling();
  const { bookings, version } = useBookings();

  const today = todayKey();
  const range = scheduleRange();
  const clampDay = (d: string | null) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= range.start && d <= range.end ? d : today);

  const [day, setDay] = useState<DayKey>(() => clampDay(params.get("day")));
  const [view, setView] = useState<"week" | "day">("week");
  const [filters, setFilters] = useState<Filters>(() => ({
    ...emptyFilters,
    classSlug: classTypes.some((c) => c.slug === params.get("class")) ? params.get("class")! : "",
    trainer: trainers.some((t) => t.slug === params.get("trainer")) ? params.get("trainer")! : "",
  }));
  const [showFilters, setShowFilters] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  // Deep link: /schedule?session=… opens that class (e.g. after logging in).
  useEffect(() => {
    const id = params.get("session");
    if (id && sessionById(id)) setOpenId(id);
  }, [params]);

  const weekStart = mondayOf(day);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const canPrev = weekStart > range.start;
  const canNext = addDays(weekStart, 7) <= range.end;

  // Latest booking per session for this member.
  const mineBySession = useMemo(() => {
    const m = new Map<string, Booking>();
    for (const b of bookings) {
      const prev = m.get(b.sessionId);
      if (!prev || prev.status !== "booked") m.set(b.sessionId, b);
    }
    return m;
  }, [bookings]);

  const passes = (s: Session) => {
    const c = sessionClass(s);
    if (filters.category && c.category !== filters.category) return false;
    if (filters.classSlug && s.classSlug !== filters.classSlug) return false;
    if (filters.trainer && s.trainerSlug !== filters.trainer) return false;
    if (filters.difficulty && c.difficulty !== filters.difficulty) return false;
    if (filters.time && timeOf(s.time) !== filters.time) return false;
    if (filters.availableOnly && (spotsLeft(s) <= 0 || s.startsAt <= Date.now())) return false;
    return true;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const week = useMemo(() => days.map((d) => ({ day: d, sessions: sessionsForDay(d).filter(passes) })), [weekStart, filters, version]);
  const daySessions = week.find((w) => w.day === day)?.sessions ?? [];
  const activeFilters = Object.entries(filters).filter(([, v]) => v).length;

  const describe = (s: Session) => {
    const spots = spotsLeft(s);
    const mine = mineBySession.get(s.id);
    const elig = user ? eligibility(s, membership) : null;
    return { spots, mine, elig, status: sessionStatus(s, spots, mine, elig) };
  };

  const setF = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters((f) => ({ ...f, [k]: v }));
  const goWeek = (n: number) => setDay(addDays(weekStart, n * 7));
  const close = () => {
    setOpenId(null);
    if (params.get("session")) router.replace(`/schedule?day=${day}`, { scroll: false });
  };

  const open = openId ? sessionById(openId) ?? null : null;

  return (
    <div className="bg-off-white">
      <header className="grain relative overflow-hidden bg-navy-950 pb-10 pt-28 text-white sm:pt-32">
        <div aria-hidden className="absolute -right-40 -top-20 h-[420px] w-[640px] rounded-full bg-orange/20 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow flex items-center gap-2 text-white/70"><span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden /> Class schedule</p>
          <h1 className="display mt-4 text-[clamp(48px,7vw,104px)]">Book your <span className="text-orange">spot.</span></h1>
          <p className="mt-4 max-w-xl text-white/70">
            Times are in the gym&apos;s local time ({tzLabel()}). Demonstration timetable; spaces shown include other members&apos; sample bookings.
          </p>

          {/* Week navigation + day strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => goWeek(-1)} disabled={!canPrev} aria-label="Previous week" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-orange hover:text-orange disabled:opacity-30">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => goWeek(1)} disabled={!canNext} aria-label="Next week" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-orange hover:text-orange disabled:opacity-30">
                <ChevronRight className="h-5 w-5" />
              </button>
              <p className="ml-2 font-semibold" aria-live="polite">
                {formatDay(days[0], { day: "numeric", month: "short" })} – {formatDay(days[6], { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setDay(today)} className="h-11 rounded-full border border-white/20 px-4 text-sm font-semibold transition hover:border-white">
                Today
              </button>
              <div role="group" aria-label="View" className="hidden rounded-full bg-white/10 p-1 lg:flex">
                {(["week", "day"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={clsx("inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition", view === v ? "bg-white text-navy" : "text-white/75 hover:text-white")}
                  >
                    {v === "week" ? <LayoutGrid className="h-4 w-4" aria-hidden /> : <List className="h-4 w-4" aria-hidden />}
                    {v === "week" ? "Week" : "Day"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div role="tablist" aria-label="Choose a day" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
            {week.map(({ day: d, sessions }) => {
              const selected = d === day;
              const past = d < today;
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  ref={selected ? (el) => el?.scrollIntoView({ block: "nearest", inline: "center" }) : undefined}
                  onClick={() => {
                    setDay(d);
                    if (view === "week") setView("day");
                  }}
                  className={clsx(
                    "flex min-w-[64px] shrink-0 flex-col items-center rounded-2xl px-3 py-3 transition",
                    selected ? "bg-orange text-navy" : "bg-white/[0.06] text-white hover:bg-white/15",
                    past && !selected && "text-white/60",
                  )}
                >
                  <span className="text-xs font-semibold uppercase">{formatDay(d, { weekday: "short" })}</span>
                  <span className="display text-3xl">{formatDay(d, { day: "numeric" })}</span>
                  <span className={clsx("text-[11px]", selected ? "text-navy/70" : "text-white/55")}>
                    {d === today ? "Today" : `${sessions.length} class${sessions.length === 1 ? "" : "es"}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="container-x py-8 sm:py-10">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            aria-controls="schedule-filters"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy ring-1 ring-navy/10 hover:ring-navy/40 md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters{activeFilters ? ` (${activeFilters})` : ""}
          </button>
          {filters.classSlug && (
            <span className="inline-flex items-center gap-2 rounded-full bg-navy py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white">
              Showing {classTypes.find((c) => c.slug === filters.classSlug)?.name}
              <button type="button" onClick={() => setF("classSlug", "")} aria-label="Show all classes" className="grid h-7 w-7 place-items-center rounded-full bg-white/15 hover:bg-white/25">
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          )}
        </div>
        <div id="schedule-filters" className={clsx("mt-3 gap-3 rounded-[var(--radius-card)] bg-white p-4 ring-1 ring-navy/[0.06] md:mt-0 md:grid md:grid-cols-2 lg:grid-cols-6", showFilters ? "grid" : "hidden")}>
          <label className="text-sm font-semibold text-navy">
            Category
            <select className={clsx(selectCls, "mt-1.5")} value={filters.category} onChange={(e) => setF("category", e.target.value as Filters["category"])}>
              <option value="">All categories</option>
              {classCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy">
            Trainer
            <select className={clsx(selectCls, "mt-1.5")} value={filters.trainer} onChange={(e) => setF("trainer", e.target.value)}>
              <option value="">All trainers</option>
              {trainers.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy">
            Difficulty
            <select className={clsx(selectCls, "mt-1.5")} value={filters.difficulty} onChange={(e) => setF("difficulty", e.target.value as Filters["difficulty"])}>
              <option value="">All levels</option>
              {(["Beginner", "All Levels", "Intermediate", "Advanced"] as const).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy">
            Time of day
            <select className={clsx(selectCls, "mt-1.5")} value={filters.time} onChange={(e) => setF("time", e.target.value as TimeOfDay)}>
              <option value="">Any time</option>
              <option value="morning">Morning (before 12 PM)</option>
              <option value="afternoon">Afternoon (12–5 PM)</option>
              <option value="evening">Evening (after 5 PM)</option>
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl px-1 pb-3 text-sm font-semibold text-navy lg:pb-2.5">
            <input type="checkbox" checked={filters.availableOnly} onChange={(e) => setF("availableOnly", e.target.checked)} className="h-5 w-5 accent-[#0b1728]" />
            Available spots only
          </label>
          <button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            disabled={!activeFilters}
            className="self-end rounded-xl pb-3 text-left text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 disabled:no-underline disabled:opacity-40 lg:pb-2.5"
          >
            Clear filters
          </button>
        </div>

        {/* Day list (always on small screens; on desktop when "Day" view is chosen) */}
        <section aria-label={`Classes on ${formatDay(day)}`} className={clsx("mt-8", view === "week" && "lg:hidden")}>
          <h2 className="text-xl font-semibold text-navy">{formatDay(day)}</h2>
          {daySessions.length === 0 ? (
            <EmptyDay onClear={activeFilters ? () => setFilters(emptyFilters) : undefined} />
          ) : (
            <ul className="mt-4 space-y-3">
              {daySessions.map((s) => {
                const d = describe(s);
                const c = sessionClass(s);
                return (
                  <li key={s.id}>
                    <article className={clsx("grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 rounded-[var(--radius-card)] bg-white p-5 ring-1 sm:grid-cols-[110px_1fr_auto] sm:p-6", d.status === "booked" ? "ring-2 ring-navy" : "ring-navy/[0.06]")}>
                      <div className="row-span-2 sm:row-span-1">
                        <p className="font-display text-3xl font-bold leading-none text-navy">{formatTime(s.time)}</p>
                        <p className="mt-1 text-sm text-muted">{s.durationMin} min</p>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold text-navy">
                          <button type="button" onClick={() => setOpenId(s.id)} className="text-left hover:text-orange-600">{s.title}</button>
                        </h3>
                        <p className="text-sm text-muted">{c.name} · {sessionTrainer(s).name} · {c.difficulty}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                          <StatusBadge status={d.status} opensOn={d.elig?.kind === "window" ? d.elig.opensOn : undefined} />
                          {d.status !== "closed" && d.status !== "completed" && <SpotsMeter spots={d.spots} capacity={s.capacity} />}
                          {user && d.elig?.kind === "drop-in" && ["available", "limited", "cancelled"].includes(d.status) && (
                            <span className="text-[13px] font-medium text-[#a34400]">Drop-in ${(d.elig.priceCents / 100).toFixed(0)}</span>
                          )}
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <SessionAction status={d.status} onOpen={() => setOpenId(s.id)} title={s.title} />
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Week grid (desktop) */}
        {view === "week" && (
          <section aria-label="Week view" className="mt-8 hidden gap-3 lg:grid lg:grid-cols-7">
            {week.map(({ day: d, sessions }) => (
              <div key={d} className={clsx("rounded-[var(--radius-card)] p-2", d === today ? "bg-orange-50 ring-1 ring-orange/40" : "bg-white ring-1 ring-navy/[0.06]")}>
                <h2 className="px-2 pb-2 pt-1 text-sm font-semibold text-navy">
                  {formatDay(d, { weekday: "short", day: "numeric" })}
                  {d === today && <span className="ml-1.5 text-xs font-semibold text-orange-600">Today</span>}
                </h2>
                {sessions.length === 0 ? (
                  <p className="px-2 py-4 text-xs text-muted">No matching classes</p>
                ) : (
                  <ul className="space-y-2">
                    {sessions.map((s) => {
                      const st = describe(s);
                      const muted = st.status === "closed" || st.status === "completed" || st.status === "full";
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => setOpenId(s.id)}
                            className={clsx(
                              "w-full rounded-xl p-2.5 text-left transition",
                              st.status === "booked" ? "bg-navy text-white" : muted ? "bg-transparent text-charcoal/75 ring-1 ring-navy/[0.08]" : "bg-off-white text-navy hover:bg-navy/[0.06]",
                            )}
                          >
                            <span className="block font-display text-lg font-bold leading-none">{formatTime(s.time)}</span>
                            <span className="mt-1 block text-[13px] font-semibold leading-tight">{s.title}</span>
                            <span className={clsx("mt-1 block text-[11px]", st.status === "booked" ? "text-white/70" : muted ? "" : "text-muted")}>
                              {st.status === "booked" ? "✓ Booked" : st.status === "full" ? "Full" : st.status === "closed" ? "Closed" : st.status === "completed" ? "Completed" : st.status === "window" ? "Not open yet" : `${st.spots} left`}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}
      </div>

      <BookingDialog session={open} mine={open ? mineBySession.get(open.id) : undefined} onClose={close} />
    </div>
  );
}

function SessionAction({ status, onOpen, title }: { status: ReturnType<typeof sessionStatus>; onOpen: () => void; title: string }) {
  const base = "inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold transition sm:w-auto";
  if (status === "available" || status === "limited" || status === "cancelled")
    return <button type="button" onClick={onOpen} className={clsx(base, "bg-orange text-navy hover:bg-orange-300")}>Book Now<span className="sr-only">: {title}</span></button>;
  if (status === "booked")
    return <button type="button" onClick={onOpen} className={clsx(base, "bg-navy text-white hover:bg-harbor")}>Manage<span className="sr-only"> booking: {title}</span></button>;
  if (status === "closed" || status === "completed") return null;
  return <button type="button" onClick={onOpen} className={clsx(base, "text-navy ring-1 ring-navy/15 hover:ring-navy/40")}>Details<span className="sr-only">: {title}</span></button>;
}

function EmptyDay({ onClear }: { onClear?: () => void }) {
  return (
    <div className="mt-4 rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-8 text-center">
      <CalendarDays className="mx-auto h-8 w-8 text-orange-600" aria-hidden />
      <p className="mt-3 font-semibold text-navy">No classes match on this day.</p>
      <p className="mt-1 text-sm text-muted">Try another day{onClear ? " or clear your filters" : ""}.</p>
      {onClear && (
        <button type="button" onClick={onClear} className="mt-4 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">
          Clear filters
        </button>
      )}
    </div>
  );
}
