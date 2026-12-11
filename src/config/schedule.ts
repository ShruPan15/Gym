/**
 * Weekly class timetable TEMPLATE (demo). The booking phase generates dated
 * sessions from this. Times are in the gym's local time zone.
 */
export const GYM_TIME_ZONE = "America/New_York"; // placeholder until the client confirms

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Monday
export const weekdayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export interface ScheduleSlot {
  days: Weekday[];
  time: string; // 24h "HH:MM"
  classSlug: string;
  title: string;
  durationMin: number;
  capacity: number;
  trainerSlug: string;
}

const weekdays: Weekday[] = [0, 1, 2, 3, 4];

export const weeklySchedule: ScheduleSlot[] = [
  { days: weekdays, time: "06:00", classSlug: "strength-training", title: "Morning Strength", durationMin: 45, capacity: 15, trainerSlug: "maya-okafor" },
  { days: weekdays, time: "07:00", classSlug: "hiit", title: "HIIT Express", durationMin: 30, capacity: 20, trainerSlug: "daniel-reyes" },
  { days: weekdays, time: "09:00", classSlug: "yoga", title: "Yoga Flow", durationMin: 60, capacity: 18, trainerSlug: "priya-shah" },
  { days: [1, 3, 5], time: "10:30", classSlug: "pilates", title: "Mat Pilates", durationMin: 45, capacity: 14, trainerSlug: "priya-shah" },
  { days: weekdays, time: "12:00", classSlug: "functional-fitness", title: "Functional Fitness", durationMin: 45, capacity: 15, trainerSlug: "jordan-lee" },
  { days: [0, 1, 2, 3, 4, 6], time: "17:30", classSlug: "indoor-cycling", title: "Indoor Cycling", durationMin: 45, capacity: 20, trainerSlug: "jordan-lee" },
  { days: weekdays, time: "18:30", classSlug: "boxing-conditioning", title: "Boxing & Conditioning", durationMin: 60, capacity: 16, trainerSlug: "daniel-reyes" },
  { days: [0, 2, 6], time: "19:45", classSlug: "core-mobility", title: "Core & Mobility", durationMin: 30, capacity: 18, trainerSlug: "maya-okafor" },
  { days: [5], time: "08:00", classSlug: "strength-training", title: "Weekend Strength", durationMin: 45, capacity: 15, trainerSlug: "maya-okafor" },
  { days: [5], time: "09:15", classSlug: "hiit", title: "Saturday HIIT", durationMin: 30, capacity: 20, trainerSlug: "daniel-reyes" },
  { days: [5], time: "09:00", classSlug: "core-mobility", title: "Saturday Mobility", durationMin: 30, capacity: 18, trainerSlug: "priya-shah" },
  { days: [6], time: "09:00", classSlug: "yoga", title: "Sunday Slow Flow", durationMin: 60, capacity: 18, trainerSlug: "priya-shah" },
];

export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
};

/** Compact day ranges, e.g. [0,1,2,3,4] → "Mon – Fri". */
export const formatDays = (days: Weekday[]) => {
  const short = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const sorted = [...days].sort((a, b) => a - b);
  const contiguous = sorted.every((d, i) => i === 0 || d === sorted[i - 1] + 1);
  if (contiguous && sorted.length > 2) return `${short[sorted[0]]} – ${short[sorted[sorted.length - 1]]}`;
  return sorted.map((d) => short[d]).join(", ");
};

export const slotsForClass = (slug: string) => weeklySchedule.filter((s) => s.classSlug === slug);
export const slotsForTrainer = (slug: string) => weeklySchedule.filter((s) => s.trainerSlug === slug);

/** Booking rules (demonstration values, easy to change). */
export const bookingRules = {
  /** How many days ahead each plan can book. Elite's longer window is its "priority booking". */
  windowDays: { none: 7, basic: 7, plus: 7, elite: 14 } as const,
  /** Pay-per-class (test mode) prices for classes not included in a member's plan. */
  dropInCents: { standard: 1500, premium: 2000 } as const,
  /** "Limited spots" badge threshold. */
  limitedAt: 3,
  /** Weeks of timetable visitors can browse ahead (including this week). */
  weeksAhead: 3,
};
