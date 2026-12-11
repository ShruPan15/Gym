/**
 * Dated class sessions generated from the weekly timetable template.
 * Demo occupancy from "other members" is deterministic per session so the
 * schedule shows realistic, stable availability (some classes full).
 */
import { classBySlug } from "@/config/classes";
import { trainerBySlug } from "@/config/trainers";
import { bookingRules, weeklySchedule } from "@/config/schedule";
import { addDays, gymTimeToUtc, mondayOf, todayKey, weekdayOf, type DayKey } from "./time";

export interface Session {
  id: string;
  day: DayKey;
  time: string; // "HH:MM" gym local
  title: string;
  classSlug: string;
  trainerSlug: string;
  durationMin: number;
  capacity: number;
  startsAt: number; // UTC ms
  endsAt: number;
  /** Spots taken by other (demo) members. */
  seededTaken: number;
}

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

function seededTaken(id: string, capacity: number) {
  const h = hash(id);
  if (h % 9 === 0) return capacity; // some sessions are full
  return Math.min(capacity - 1, Math.floor(capacity * (0.2 + ((h % 100) / 100) * 0.7)));
}

export function sessionsForDay(day: DayKey): Session[] {
  const wd = weekdayOf(day);
  return weeklySchedule
    .filter((s) => (s.days as number[]).includes(wd))
    .map((s) => {
      const id = `${day}_${s.time.replace(":", "")}_${s.classSlug}`;
      const startsAt = gymTimeToUtc(day, s.time);
      return {
        id,
        day,
        time: s.time,
        title: s.title,
        classSlug: s.classSlug,
        trainerSlug: s.trainerSlug,
        durationMin: s.durationMin,
        capacity: s.capacity,
        startsAt,
        endsAt: startsAt + s.durationMin * 60_000,
        seededTaken: seededTaken(id, s.capacity),
      };
    })
    .sort((a, b) => a.startsAt - b.startsAt);
}

/** First day visitors can browse (Monday of this week) and the last. */
export function scheduleRange(now = Date.now()) {
  const start = mondayOf(todayKey(now));
  return { start, end: addDays(start, bookingRules.weeksAhead * 7 - 1) };
}

export function sessionById(id: string): Session | undefined {
  const day = id.split("_")[0];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return undefined;
  return sessionsForDay(day).find((s) => s.id === id);
}

export const sessionClass = (s: Session) => classBySlug(s.classSlug)!;
export const sessionTrainer = (s: Session) => trainerBySlug(s.trainerSlug)!;
