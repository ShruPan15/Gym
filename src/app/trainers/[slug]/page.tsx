import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Award, CalendarDays, Info, Quote } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClassCard } from "@/components/classes/ClassCard";
import { TrainerCard } from "@/components/trainers/TrainerCard";
import { classBySlug, trainerBySlug, trainers } from "@/config/data";
import { formatDays, formatTime, slotsForTrainer } from "@/config/schedule";

export const dynamicParams = false;
export const generateStaticParams = () => trainers.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = trainerBySlug((await params).slug);
  return t ? { title: `${t.name} · ${t.specialty}`, description: t.intro } : {};
}

export default async function TrainerPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = trainerBySlug((await params).slug);
  if (!t) notFound();

  const slots = slotsForTrainer(t.slug);
  const classes = [...new Set(slots.map((s) => s.classSlug))].map(classBySlug).filter((c) => !!c);
  const others = trainers.filter((o) => o.slug !== t.slug).slice(0, 3);

  return (
    <>
      {/* Profile header */}
      <section className="grain relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="absolute -right-40 top-0 -z-10 h-[620px] w-[760px] rounded-full bg-orange/20 blur-3xl" />
        <div className="container-x grid items-end gap-12 pb-16 pt-32 sm:pt-36 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Trainers", href: "/trainers" }, { label: t.name }]} />
            <p className="mt-10 text-base font-semibold text-orange">{t.specialty}</p>
            <h1 className="display mt-3 text-[clamp(56px,9vw,136px)]">{t.name}</h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/80">{t.intro}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-dashed border-white/30 px-3.5 py-1.5 text-[13px] text-white/65">
              <Info className="h-4 w-4" aria-hidden /> Sample profile for demonstration
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#classes" size="lg" arrow>View Classes</ButtonLink>
              <ButtonLink href={`/schedule?trainer=${t.slug}`} size="lg" variant="secondary">Book a Class</ButtonLink>
            </div>
          </div>
          <ArtFrame
            src={t.image}
            variant={t.art}
            alt={`Portrait of ${t.name} (sample profile)`}
            priority
            className="aspect-[4/5] rounded-[var(--radius-card)] ring-1 ring-white/10 lg:col-span-5"
            imgClassName="object-top"
          />
        </div>
      </section>

      {/* Bio, expertise, qualifications */}
      <section aria-label="About this coach" className="bg-white py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Biography" title={`Meet ${t.name.split(" ")[0]}`} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/85">
              {t.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="space-y-5 lg:col-span-4 lg:col-start-9">
            <div className="rounded-[var(--radius-card)] bg-off-white p-7">
              <h2 className="font-semibold text-navy">Areas of expertise</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.focus.map((f) => (
                  <li key={f} className="rounded-full bg-white px-3 py-1.5 text-sm text-charcoal ring-1 ring-navy/10">{f}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] border border-dashed border-navy/20 p-7">
              <h2 className="flex items-center gap-2 font-semibold text-navy">
                <Award className="h-5 w-5 text-orange-600" aria-hidden /> Qualifications
              </h2>
              {t.qualifications.length ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-charcoal/80">
                  {t.qualifications.map((q) => <li key={q}>{q}</li>)}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Certifications and years of experience will be listed here once confirmed by Iron Harbor Fitness.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-label="Training philosophy" className="grain relative overflow-hidden bg-navy py-24 text-white sm:py-28">
        <div aria-hidden className="absolute -left-40 bottom-0 h-[380px] w-[560px] rounded-full bg-orange/25 blur-3xl" />
        <figure className="container-x relative max-w-5xl">
          <Quote className="h-10 w-10 text-orange" aria-hidden />
          <blockquote className="display mt-6 text-[clamp(36px,5vw,68px)] normal-case">“{t.philosophy}”</blockquote>
          <figcaption className="mt-8 text-white/60">{t.name}, on training philosophy</figcaption>
        </figure>
      </section>

      {/* Classes taught */}
      <section id="classes" aria-labelledby="classes-title" className="scroll-mt-24 bg-off-white py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Classes taught" title={<span id="classes-title">Train with</span>} accent={`${t.name.split(" ")[0]}.`} />
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {classes.map((c) => (
                <li key={c.slug}>
                  <ClassCard c={c} showTier className="h-[420px]" />
                </li>
              ))}
            </ul>
            <div className="lg:col-span-4">
              <h3 className="flex items-center gap-2 font-semibold text-navy">
                <CalendarDays className="h-5 w-5 text-orange-600" aria-hidden /> Weekly timetable
              </h3>
              <ul className="mt-4 divide-y divide-navy/10 rounded-[var(--radius-card)] bg-white ring-1 ring-navy/[0.06]">
                {slots.map((s) => (
                  <li key={s.title + s.time} className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-semibold text-navy">{s.title}</p>
                      <p className="text-sm text-muted">{formatDays(s.days)} · {s.durationMin} min</p>
                    </div>
                    <p className="whitespace-nowrap font-display text-2xl font-bold text-navy">{formatTime(s.time)}</p>
                  </li>
                ))}
              </ul>
              <Link
                href={`/schedule?trainer=${t.slug}`}
                className="mt-5 inline-flex items-center gap-1 font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600"
              >
                See dates and book <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other coaches */}
      <section aria-labelledby="more-title" className="bg-navy-950 py-24 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading tone="dark" eyebrow="The team" title={<span id="more-title">More</span>} accent="coaches." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <TrainerCard trainer={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Ready to train"
        accent={`with ${t.name.split(" ")[0]}?`}
        body="Choose a membership that includes the classes you want, then book your first session."
        primary={{ label: "Join Now", href: "/membership" }}
        secondary={{ label: "View Schedule", href: `/schedule?trainer=${t.slug}` }}
      />
    </>
  );
}
