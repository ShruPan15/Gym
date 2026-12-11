import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { buttonClass } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { classBySlug, trainers } from "@/config/data";
import { slotsForTrainer } from "@/config/schedule";

export const metadata: Metadata = {
  title: "Our Trainers",
  description: "Meet the Iron Harbor Fitness coaching team: strength, boxing, HIIT, yoga, Pilates and functional fitness.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Trainers" }]}
        eyebrow="Our trainers"
        title="Coaches in"
        accent="your corner."
        intro="Friendly experts who meet you where you are, teach you to move well and help you make steady progress."
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/30 px-3.5 py-1.5 text-[13px] text-white/70">
          <Info className="h-4 w-4" aria-hidden />
          Sample profiles shown for demonstration until the team is confirmed.
        </p>
      </PageHero>

      <section aria-label="Trainer directory" className="bg-off-white py-20 sm:py-28">
        <ul className="container-x grid gap-6 md:grid-cols-2">
          {trainers.map((t) => {
            const classes = [...new Set(slotsForTrainer(t.slug).map((s) => s.classSlug))]
              .map((slug) => classBySlug(slug)?.name)
              .filter(Boolean);
            return (
              <li key={t.slug}>
                <article className="group grid h-full overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-navy/[0.06] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(11,23,40,.35)] sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <ArtFrame
                    src={t.image}
                    variant={t.art}
                    alt={`${t.name}, ${t.specialty} coach (sample profile)`}
                    className="aspect-[4/5] sm:aspect-auto sm:min-h-[420px]"
                    imgClassName="object-top"
                  />
                  <div className="flex flex-col p-7 sm:p-8">
                    <p className="text-sm font-semibold text-orange-600">{t.specialty}</p>
                    <h2 className="display mt-2 text-[44px] text-navy">{t.name}</h2>
                    <p className="mt-3 leading-relaxed text-charcoal/80">{t.bio[0]}</p>

                    <dl className="mt-6 grid gap-4 border-t border-navy/10 pt-6 text-sm">
                      <div>
                        <dt className="font-semibold text-navy">Training focus</dt>
                        <dd className="mt-2 flex flex-wrap gap-1.5">
                          {t.focus.map((f) => (
                            <span key={f} className="rounded-full bg-off-white px-2.5 py-1 text-[13px] text-charcoal/80">{f}</span>
                          ))}
                        </dd>
                      </div>
                      <div className="flex flex-wrap gap-x-8 gap-y-3">
                        <div>
                          <dt className="font-semibold text-navy">Coaches</dt>
                          <dd className="mt-1 text-muted">{classes.join(", ")}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-navy">Experience</dt>
                          <dd className="mt-1 text-muted">{t.experienceYears ? `${t.experienceYears} years` : "To be confirmed"}</dd>
                        </div>
                      </div>
                    </dl>

                    <div className="mt-auto pt-8">
                      <Link
                        href={`/trainers/${t.slug}`}
                        className={buttonClass("dark", "md")}
                        aria-label={`View ${t.name}'s profile`}
                      >
                        View Profile <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand
        title="Train with a coach"
        accent="who gets you."
        body="Every class is led by a coach who'll help you move well and progress at your own pace."
        primary={{ label: "Explore Classes", href: "/classes" }}
        secondary={{ label: "View Memberships", href: "/membership" }}
      />
    </>
  );
}
