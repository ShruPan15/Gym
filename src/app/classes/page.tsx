import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Crown, Ticket, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClassGrid } from "@/components/classes/ClassGrid";
import { classBySlug, trainerBySlug } from "@/config/data";
import { formatDays, formatTime, weekdayNames, weeklySchedule } from "@/config/schedule";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Strength, HIIT, Yoga, Pilates, Indoor Cycling, Boxing, Functional Fitness and Core & Mobility classes at Iron Harbor Fitness.",
};

const eligibility = [
  { icon: Users, title: "Standard classes", body: "Strength, HIIT, Yoga, Cycling, Functional and Core & Mobility.", plans: "Included with Plus & Elite" },
  { icon: Crown, title: "Premium classes", body: "Pilates and Boxing & Conditioning.", plans: "Included with Elite" },
  { icon: Ticket, title: "Pay per class", body: "Basic members, and Plus members for premium classes.", plans: "Book individual sessions" },
];

const starters = ["yoga", "core-mobility", "strength-training"];

const timetable = [...weeklySchedule].sort((a, b) => a.time.localeCompare(b.time));

export default function ClassesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Classes" }]}
        eyebrow="Explore our classes"
        title="Find your"
        accent="rhythm."
        intro="Eight coached class types for every goal and every level. Pick one, book a spot, show up — we'll take care of the rest."
        image="/images/facility-studio.webp"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/schedule" size="lg" arrow>View Schedule</ButtonLink>
          <ButtonLink href="#all-classes" size="lg" variant="secondary">Browse Classes</ButtonLink>
        </div>
      </PageHero>

      {/* Eligibility explainer */}
      <section aria-label="Which classes your membership includes" className="border-b border-navy/10 bg-white">
        <ul className="container-x grid divide-y divide-navy/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {eligibility.map((e) => (
            <li key={e.title} className="flex gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-50 text-orange-600">
                <e.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-semibold text-navy">{e.title}</h2>
                <p className="mt-1 text-sm text-muted">{e.body}</p>
                <p className="mt-2 text-sm font-semibold text-navy">{e.plans}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* All classes */}
      <section id="all-classes" aria-labelledby="all-title" className="scroll-mt-24 bg-off-white py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="All classes" title={<span id="all-title">Something for</span>} accent="everyone." />
            <Link href="/membership#compare" className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600 lg:pb-3">
              Compare what each membership includes
            </Link>
          </div>
          <div className="mt-12">
            <ClassGrid />
          </div>
        </div>
      </section>

      {/* Beginners */}
      <section aria-labelledby="start-title" className="bg-navy py-24 text-white sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading tone="dark" eyebrow="New here?" title={<span id="start-title">Not sure where</span>} accent="to start?" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              These classes are built with first-timers in mind. Every coach offers easier and harder options, so you
              can work at your own pace.
            </p>
          </div>
          <ul className="grid gap-3 lg:col-span-6 lg:col-start-7">
            {starters.map((slug) => {
              const c = classBySlug(slug)!;
              return (
                <li key={slug}>
                  <Link
                    href={`/classes/${slug}`}
                    className="group flex items-center justify-between gap-6 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6 transition hover:border-orange hover:bg-white/[0.06]"
                  >
                    <div>
                      <p className="display text-3xl">{c.name}</p>
                      <p className="mt-1 text-sm text-white/60">{c.durationMin} min · {c.difficulty}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 transition group-hover:bg-orange group-hover:text-navy">
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Week at a glance */}
      <section aria-labelledby="week-title" className="bg-white py-24 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Weekly timetable" title={<span id="week-title">The week</span>} accent="at a glance." />
            <ButtonLink href="/schedule" variant="ghost" arrow className="self-start lg:self-auto">See Dates &amp; Book</ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">Demonstration timetable. Times shown in the gym&apos;s local time.</p>

          {/* Desktop table */}
          <div className="mt-10 hidden overflow-hidden rounded-[var(--radius-card)] ring-1 ring-navy/10 md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Time</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Class</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Coach</th>
                  {weekdayNames.map((d) => (
                    <th key={d} scope="col" className="px-2 py-4 text-center font-semibold">
                      <abbr title={d} className="no-underline">{d.slice(0, 3)}</abbr>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {timetable.map((s) => (
                  <tr key={s.title + s.time} className="even:bg-off-white/60">
                    <td className="whitespace-nowrap px-5 py-4 font-display text-xl font-bold text-navy">{formatTime(s.time)}</td>
                    <td className="px-5 py-4">
                      <Link href={`/classes/${s.classSlug}`} className="font-semibold text-navy hover:text-orange-600">{s.title}</Link>
                      <span className="block text-muted">{s.durationMin} min</span>
                    </td>
                    <td className="px-5 py-4 text-charcoal/80">{trainerBySlug(s.trainerSlug)?.name}</td>
                    {weekdayNames.map((d, i) => (
                      <td key={d} className="px-2 py-4 text-center">
                        {(s.days as number[]).includes(i) ? (
                          <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-orange text-navy">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-label={`Runs ${d}`} />
                          </span>
                        ) : (
                          <span className="text-navy/20" aria-label={`Not on ${d}`}>–</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile list */}
          <ul className="mt-8 divide-y divide-navy/10 rounded-[var(--radius-card)] ring-1 ring-navy/10 md:hidden">
            {timetable.map((s) => (
              <li key={s.title + s.time} className="flex items-start justify-between gap-4 p-5">
                <div>
                  <Link href={`/classes/${s.classSlug}`} className="font-semibold text-navy">{s.title}</Link>
                  <p className="mt-0.5 text-sm text-muted">{formatDays(s.days)} · {s.durationMin} min</p>
                  <p className="text-sm text-muted">with {trainerBySlug(s.trainerSlug)?.name}</p>
                </div>
                <p className="whitespace-nowrap font-display text-2xl font-bold text-navy">{formatTime(s.time)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Your first class"
        accent="is waiting."
        body="Plus and Elite memberships include group classes. Choose a plan and book online in seconds."
        primary={{ label: "Explore Memberships", href: "/membership" }}
        secondary={{ label: "View Schedule", href: "/schedule" }}
      />
    </>
  );
}
