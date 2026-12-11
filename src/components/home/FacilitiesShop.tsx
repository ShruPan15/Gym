"use client";

import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Quote, Store } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { buttonClass } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { facilities, sampleTestimonials } from "@/config/data";
import { products } from "@/config/products";
import { ProductCard } from "@/components/shop/ProductCard";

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
              <ArtFrame variant={f.art} note={f.photo} src={f.image} alt={`${f.name} (demonstration image)`} notePos="tr" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 text-white sm:p-6">
                <div>
                  <h3 className={clsx("display", i === 0 ? "text-5xl sm:text-6xl" : "text-3xl")}>{f.name}</h3>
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
  return (
    <section id="shop" aria-labelledby="shop-title" className="scroll-mt-20 bg-off-white py-24 sm:py-32">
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
          {products.filter((p) => p.featured).map((p) => (
            <li key={p.slug}>
              <ProductCard p={p} />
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
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-dashed border-white/30 px-3.5 py-1.5 text-[13px] font-medium text-white/60 lg:self-auto">
            Sample testimonials, placeholder content
          </p>
        </div>
        <ul className="mt-16 grid gap-5 lg:grid-cols-3">
          {sampleTestimonials.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-8">
                <Quote className="h-8 w-8 text-orange" aria-hidden />
                <blockquote className="mt-6 flex-1 text-xl leading-snug text-white/90">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-white/55">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-harbor-700 text-xs font-semibold text-white/70">S{i + 1}</span>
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

export { CtaBand as FinalCta } from "@/components/ui/CtaBand";
