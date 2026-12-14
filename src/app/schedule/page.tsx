import type { Metadata } from "next";
import { Suspense } from "react";
import { ScheduleView } from "@/components/schedule/ScheduleView";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "See this week's classes at Iron Harbor Fitness, filter by class, trainer, level or time, and book your spot online.",
};

export default function SchedulePage() {
  return (
    <Suspense fallback={<ScheduleSkeleton />}>
      <ScheduleView />
    </Suspense>
  );
}

/** Same-height placeholder shown until the timetable renders in the browser. */
function ScheduleSkeleton() {
  return (
    <div className="min-h-[200svh] bg-off-white" aria-busy="true">
      <div className="bg-navy-950 pb-10 pt-28 text-white sm:pt-32">
        <div className="container-x">
          <p className="eyebrow text-white/70">Class schedule</p>
          <h1 className="display mt-4 text-[clamp(48px,7vw,104px)]">Book your <span className="text-orange">spot.</span></h1>
          <p className="mt-4 text-white/70">Loading this week&apos;s classes…</p>
          <div className="mt-10 h-[150px]" />
        </div>
      </div>
    </div>
  );
}
