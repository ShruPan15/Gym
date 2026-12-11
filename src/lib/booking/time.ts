/**
 * Time-zone helpers. All class times are defined in the gym's local time zone
 * (GYM_TIME_ZONE); comparisons use absolute UTC timestamps.
 */
import { GYM_TIME_ZONE } from "@/config/schedule";

export type DayKey = string; // "YYYY-MM-DD" in the gym's time zone

const partsIn = (ts: number, tz: string) => {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const o: Record<string, number> = {};
  for (const p of f.formatToParts(new Date(ts))) if (p.type !== "literal") o[p.type] = Number(p.value);
  return o as { year: number; month: number; day: number; hour: number; minute: number; second: number };
};

const offsetMs = (ts: number, tz: string) => {
  const p = partsIn(ts, tz);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ts / 1000) * 1000;
};

/** UTC timestamp for a wall-clock time on a given day in the gym's time zone. */
export function gymTimeToUtc(day: DayKey, hhmm: string, tz = GYM_TIME_ZONE) {
  const [y, m, d] = day.split("-").map(Number);
  const [hh, mi] = hhmm.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mi);
  let ts = guess - offsetMs(guess, tz);
  const second = guess - offsetMs(ts, tz); // correct across DST changes
  if (second !== ts) ts = second;
  return ts;
}

export function todayKey(now = Date.now(), tz = GYM_TIME_ZONE): DayKey {
  const p = partsIn(now, tz);
  return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

export function addDays(day: DayKey, n: number): DayKey {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday */
export function weekdayOf(day: DayKey) {
  const [y, m, d] = day.split("-").map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

export const mondayOf = (day: DayKey) => addDays(day, -weekdayOf(day));

export function formatDay(day: DayKey, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString(undefined, { ...opts, timeZone: "UTC" });
}

export const tzLabel = (tz = GYM_TIME_ZONE) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? tz;

/** Formats an absolute time in the gym's time zone, e.g. "Fri, Dec 11, 2:55 PM". */
export const formatGymDateTime = (t: string | number | Date, tz = GYM_TIME_ZONE) =>
  new Date(t).toLocaleString(undefined, { timeZone: tz, weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
