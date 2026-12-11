import type { Metadata } from "next";
import { Suspense } from "react";
import { ScheduleView } from "@/components/schedule/ScheduleView";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "See this week's classes at Iron Harbor Fitness, filter by class, trainer, level or time, and book your spot online.",
};

export default function SchedulePage() {
  return (
    <Suspense>
      <ScheduleView />
    </Suspense>
  );
}
