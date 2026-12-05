"use client";

import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Plus, Quote, Store } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { buttonClass } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { facilities, featuredProducts, formatPrice, sampleTestimonials } from "@/config/data";
import { useCart } from "@/lib/cart";

const bento = [
  "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto",
  "lg:col-span-5 aspect-[16/10]",
  "lg:col-span-5 aspect-[16/10]",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/3]",
];

export function Facilities() {
  return (
    <section aria-labelledby="facilities-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading index="06" eyebrow="Gym facilities" title={<span id="facilities-title">Built to</span>} accent="train in." />
          <p className="max-w-sm text-sm text-muted lg:pb-3">
            Demonstration spaces shown — final amenities to be confirmed by Iron Harbor Fitness.
          </p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {facilities.map((f, i) => (
            <li key={f.name} className={clsx("group relative overflow-hidden rounded-[var(--radius-card)]", bento[i])}>
              <ArtFrame variant={f.art} note={f.photo} notePos="tr" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 text-white sm:p-6">
                <div>
                  <p className="font-mono text-[11px] text-white/60">0{i + 1}</p>
                  <h3 className={clsx("display mt-1", i === 0 ? "text-5xl sm:text-6xl" : "text-3xl")}>{f.name}</h3>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Shop() {
  const { add } = useCart();
  return (
    <section aria-labelledby="shop-title" className="bg-off-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading index="07" eyebrow="Shop" title={<span id="shop-title">Fuel your</span>} accent="fitness." />
          <div className="flex items-center gap-5">
            <p className="flex max-w-[220px] items-start gap-2 text-sm text-muted">
              <Store className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden />
              Order online, pick up at the front desk. No shipping.
            </p>
            <Link href="/shop" className={buttonClass("ghost", "md", "shrink-0")}>Shop Now</Link>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <li key={p.slug}>
              <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-3 ring-1 ring-navy/[0.06] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(11,23,40,.35)]">
                <Link href={`/shop/${p.slug}`} className="relative block overflow-hidden rounded-[10px]" aria-label={`View ${p.name}`}>
                  <ArtFrame variant={p.art} note={p.photo} className="aspect-square" />
                  <span className="absolute bottom-3 left-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-navy">{p.category}</span>
                </Link>
                <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
                  <h3 className="font-semibold leading-snug text-navy">
                    <Link href={`/shop/${p.slug}`} className="hover:text-orange-600">{p.name}</Link>
                  </h3>
                  {p.options && <p className="mt-1 text-[13px] text-muted">{p.options}</p>}
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <p className="display text-[32px] text-navy">{formatPrice(p.priceCents)}</p>
                    <button
                      type="button"
                      onClick={() => add({ slug: p.slug, name: p.name, priceCents: p.priceCents })}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-navy pl-3.5 pr-4 text-[13px] font-semibold text-white transition hover:bg-orange hover:text-navy active:scale-95"
                      aria-label={`Add ${p.name} to cart`}
                    >
                      <Plus className="h-4 w-4" aria-hidden /> Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section aria-labelledby="community-title" className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden className="grain absolute inset-0">
        <div className="absolute -left-40 bottom-0 h-[420px] w-[620px] rounded-full bg-orange/25 blur-3xl" />
      </div>
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading tone="dark" index="08" eyebrow="Community" title={<span id="community-title">Show up.</span>} accent="Get stronger." />
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-dashed border-white/30 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/60 lg:self-auto">
            Sample testimonials · placeholder content
          </p>
        </div>
        <ul className="mt-16 grid gap-5 lg:grid-cols-3">
          {sampleTestimonials.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-8">
                <Quote className="h-8 w-8 text-orange" aria-hidden />
                <blockquote className="mt-6 flex-1 text-xl leading-snug text-white/90">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-white/55">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-harbor-700 font-mono text-xs text-white/70">S{i + 1}</span>
                  {t.who}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="grain relative isolate overflow-hidden bg-orange text-navy">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-30%] h-[140%] w-[60%] rounded-full bg-[radial-gradient(closest-side,#ffb27a,transparent)] blur-2xl" />
        <div className="streaks absolute inset-0 opacity-40 mix-blend-overlay" />
      </div>
      <div className="container-x grid items-end gap-10 py-24 sm:py-32 lg:grid-cols-12">
        <h2 id="final-title" className="display text-[clamp(56px,8.5vw,136px)] lg:col-span-7">
          Your strongest chapter <span className="italic text-white [text-shadow:0_2px_30px_rgba(11,23,40,.25)]">starts here.</span>
        </h2>
        <div className="lg:col-span-5 lg:pb-4 xl:pl-10">
          <p className="text-lg font-medium leading-relaxed text-navy/80">
            Pick a plan, book your first class and meet the people who'll help you get there.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/membership" className={buttonClass("dark", "lg")}>
              Join Iron Harbor Fitness <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/membership#compare" className="inline-flex h-14 items-center rounded-full border border-navy/25 px-6 text-[15px] font-semibold transition hover:bg-navy/10">
              Explore Memberships
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
