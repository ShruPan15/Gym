import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanCards } from "@/components/membership/PlanCards";
import { TrainerCard } from "@/components/trainers/TrainerCard";
import { trainers } from "@/config/data";

export function Membership() {
  return (
    <section aria-labelledby="plans-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Membership plans"
          title={<span id="plans-title">Your fitness.</span>}
          accent="Your pace."
          intro="Simple monthly pricing. Start where you are and change plans as your training grows."
        />
        <PlanCards className="mt-16" />
        <p className="mt-12 text-center text-sm text-muted">
          Benefits shown are proposed and subject to confirmation.{" "}
          <Link href="/membership#compare" className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
            Compare all features
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Trainers() {
  return (
    <section aria-labelledby="trainers-title" className="bg-navy-950 py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Meet our trainers"
            title={<span id="trainers-title">Coaches in</span>}
            accent="your corner."
          />
          <div className="flex items-center gap-6">
            <p className="max-w-xs text-sm text-white/55">Sample profiles shown for demonstration until the team is confirmed.</p>
            <Link href="/trainers" className={buttonClass("secondary", "md", "shrink-0")}>Meet Our Trainers</Link>
          </div>
        </div>
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <li key={t.slug}>
              <TrainerCard trainer={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
