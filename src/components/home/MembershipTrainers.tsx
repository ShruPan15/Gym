import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { buttonClass } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatPrice, plans, trainers } from "@/config/data";

export function Membership() {
  return (
    <section aria-labelledby="plans-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          index="04"
          eyebrow="Membership plans"
          title={<span id="plans-title">Your fitness.</span>}
          accent="Your pace."
          intro="Simple monthly pricing. Start where you are and change plans as your training grows."
        />

        <ul className="mx-auto mt-16 grid max-w-6xl items-stretch gap-5 lg:grid-cols-3 lg:gap-0">
          {plans.map((p) => {
            const hot = !!p.recommended;
            return (
              <li
                key={p.id}
                className={clsx(
                  "relative flex flex-col rounded-[var(--radius-card)] p-8 sm:p-10",
                  hot
                    ? "z-10 bg-navy text-white shadow-[0_40px_80px_-30px_rgba(11,23,40,.7)] lg:-my-6 lg:py-14"
                    : "border border-navy/10 bg-white text-navy lg:first:rounded-r-none lg:first:border-r-0 lg:last:rounded-l-none lg:last:border-l-0",
                )}
              >
                {hot && (
                  <>
                    <div aria-hidden className="grain pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--radius-card)]">
                      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-orange/40 blur-3xl" />
                    </div>
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">
                      <Sparkles className="h-3 w-3" aria-hidden /> Best value
                    </span>
                  </>
                )}
                <div className="relative flex-1">
                  <h3 className="display text-4xl">{p.name}</h3>
                  <p className={clsx("mt-2 text-[15px]", hot ? "text-white/65" : "text-muted")}>{p.pitch}</p>
                  <p className="mt-8 flex items-end gap-1.5">
                    <span className="display text-[88px] leading-[0.8]">{formatPrice(p.priceCents)}</span>
                    <span className={clsx("pb-1 text-sm", hot ? "text-white/60" : "text-muted")}>/ month</span>
                  </p>
                  <ul className={clsx("mt-9 space-y-3.5 border-t pt-8 text-[15px]", hot ? "border-white/15" : "border-navy/10")}>
                    {p.benefits.map((b) => (
                      <li key={b} className="flex gap-3">
                        <Check className={clsx("mt-0.5 h-[18px] w-[18px] shrink-0", hot ? "text-orange" : "text-orange-600")} strokeWidth={2.5} aria-hidden />
                        <span className={hot ? "text-white/85" : "text-charcoal"}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/membership/checkout?plan=${p.id}`}
                  className={buttonClass(hot ? "primary" : "ghost", "lg", "relative mt-10 w-full")}
                  aria-label={`Choose ${p.name} membership, ${formatPrice(p.priceCents)} per month`}
                >
                  Choose {p.name}
                </Link>
              </li>
            );
          })}
        </ul>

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
            index="05"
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
              <article className="group relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/10">
                <ArtFrame variant={t.art} note={t.photo} src={t.image} alt={`${t.name}, ${t.specialty} coach (sample profile)`} className="absolute inset-0" imgClassName="object-top grayscale-[60%] group-hover:grayscale-0 group-focus-within:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 z-10 rounded-[10px] p-4 transition-colors duration-500 group-hover:bg-orange group-focus-within:bg-orange">
                  <h3 className="display text-[30px] transition-colors group-hover:text-navy group-focus-within:text-navy">{t.name}</h3>
                  <p className="text-sm font-semibold text-orange transition-colors group-hover:text-navy group-focus-within:text-navy">{t.specialty}</p>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-3 text-sm text-navy/80">{t.intro}</p>
                    </div>
                  </div>
                  <Link
                    href={`/trainers/${t.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white/80 after:absolute after:inset-0 group-hover:text-navy group-focus-within:text-navy"
                  >
                    View Profile <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
