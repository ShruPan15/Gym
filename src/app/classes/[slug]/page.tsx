import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { ArrowUpRight, Backpack, CalendarDays, Check, Clock, Gauge, Ticket } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClassCard } from "@/components/classes/ClassCard";
import { IntensityMeter, TierBadge } from "@/components/classes/ClassMeta";
import { classBySlug, classTypes, formatPrice, plans, trainerBySlug } from "@/config/data";
import { formatDays, formatTime, slotsForClass } from "@/config/schedule";

export const dynamicParams = false;
export const generateStaticParams = () => classTypes.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = classBySlug((await params).slug);
  return c ? { title: `${c.name} Class`, description: c.blurb } : {};
}

export default async function ClassPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = classBySlug((await params).slug);
  if (!c) notFound();

  const slots = slotsForClass(c.slug);
  const coaches = c.trainerSlugs.map(trainerBySlug).filter((t) => !!t);
  const related = [
    ...classTypes.filter((o) => o.slug !== c.slug && o.category === c.category),
    ...classTypes.filter((o) => o.slug !== c.slug && o.category !== c.category),
  ].slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Classes", href: "/classes" }, { label: c.name }]}
        eyebrow={c.category}
        title={c.name}
        intro={c.blurb}
        image={c.image}
        imagePosition="70% 30%"
      >
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-white/85">
          <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-orange" aria-hidden />{c.durationMin} min</li>
          <li className="flex items-center gap-2"><Gauge className="h-4 w-4 text-orange" aria-hidden />{c.difficulty}</li>
          <li><IntensityMeter level={c.intensity} /></li>
          <li><TierBadge tier={c.tier} /></li>
        </ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={`/schedule?class=${c.slug}`} size="lg" arrow>Book Class</ButtonLink>
          <ButtonLink href="#times" size="lg" variant="secondary">View Times</ButtonLink>
        </div>
      </PageHero>

      <section aria-label="Class details" className="bg-white py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          {/* Main column */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About this class" title="What to" accent="expect." />
            <p className="mt-8 text-lg leading-relaxed text-charcoal/85">{c.description}</p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[var(--radius-card)] bg-off-white p-7">
                <h2 className="font-semibold text-navy">In this class you will</h2>
                <ul className="mt-4 space-y-3">
                  {c.youWill.map((y) => (
                    <li key={y} className="flex gap-3 text-[15px] text-charcoal/85">
                      <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-orange-600" strokeWidth={2.5} aria-hidden />
                      {y}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[var(--radius-card)] bg-off-white p-7">
                <h2 className="flex items-center gap-2 font-semibold text-navy">
                  <Backpack className="h-5 w-5 text-orange-600" aria-hidden /> What to bring
                </h2>
                <ul className="mt-4 space-y-3">
                  {c.bring.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] text-charcoal/85">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Coaches */}
            <h2 className="mt-14 font-semibold text-navy">Your {coaches.length > 1 ? "coaches" : "coach"}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {coaches.map((t) => (
                <li key={t.slug}>
                  <Link href={`/trainers/${t.slug}`} className="group flex items-center gap-4 rounded-[var(--radius-card)] p-3 ring-1 ring-navy/10 transition hover:ring-navy/40">
                    <ArtFrame src={t.image} variant={t.art} alt="" className="h-16 w-16 shrink-0 rounded-[10px]" imgClassName="object-top" />
                    <span>
                      <span className="block font-semibold text-navy group-hover:text-orange-600">{t.name}</span>
                      <span className="block text-sm text-muted">{t.specialty} · sample profile</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 text-navy/40 transition group-hover:rotate-45 group-hover:text-orange-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start">
            <div id="times" className="scroll-mt-28 rounded-[var(--radius-card)] bg-navy p-7 text-white">
              <h2 className="flex items-center gap-2 font-semibold">
                <CalendarDays className="h-5 w-5 text-orange" aria-hidden /> Weekly times
              </h2>
              <ul className="mt-4 divide-y divide-white/10">
                {slots.map((s) => (
                  <li key={s.title + s.time} className="flex items-center justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="text-sm text-white/60">{formatDays(s.days)} · {s.capacity} spots</p>
                    </div>
                    <p className="whitespace-nowrap font-display text-2xl font-bold">{formatTime(s.time)}</p>
                  </li>
                ))}
              </ul>
              <Link href={`/schedule?class=${c.slug}`} className={buttonClass("primary", "md", "mt-5 w-full")}>
                See Dates &amp; Book
              </Link>
            </div>

            <div className="rounded-[var(--radius-card)] p-7 ring-1 ring-navy/10">
              <h2 className="font-semibold text-navy">Membership eligibility</h2>
              <ul className="mt-4 space-y-3">
                {plans.map((p) => {
                  const included = p.classAccess[c.tier];
                  return (
                    <li key={p.id} className="flex items-center justify-between gap-4 text-[15px]">
                      <span className="font-medium text-navy">
                        {p.name} <span className="text-muted">· {formatPrice(p.priceCents)}/mo</span>
                      </span>
                      <span
                        className={clsx(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                          included ? "bg-[#e7f6ee] text-success" : "bg-off-white text-charcoal/75",
                        )}
                      >
                        {included ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : <Ticket className="h-3.5 w-3.5" aria-hidden />}
                        {included ? "Included" : "Pay per class"}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <Link href="/membership#compare" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
                Compare memberships
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="bg-navy-950 py-24 text-white sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading tone="dark" eyebrow="Keep exploring" title={<span id="related-title">You might</span>} accent="also like." />
            <ButtonLink href="/classes" variant="secondary" arrow className="self-start lg:self-auto">All Classes</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ClassCard c={r} showTier />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Book your"
        accent="first class."
        body={`${c.name} is ${c.tier === "premium" ? "included with Elite" : "included with Plus and Elite"}. Choose a plan and reserve your spot online.`}
        primary={{ label: "Join Now", href: "/membership" }}
        secondary={{ label: "View Schedule", href: `/schedule?class=${c.slug}` }}
      />
    </>
  );
}
