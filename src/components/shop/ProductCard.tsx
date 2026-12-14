"use client";

import Link from "next/link";
import clsx from "clsx";
import { Minus, Plus } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import type { Product } from "@/config/products";
import { useCart } from "@/lib/cart";
import { availabilityOf, productStock } from "@/lib/shop/inventory";
import { formatMoney } from "@/lib/shop/pricing";

export function StockBadge({ n, className }: { n: number; className?: string }) {
  const a = availabilityOf(n);
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 text-[13px] font-medium",
        a === "in" ? "text-success" : a === "low" ? "text-[#a34400]" : "text-muted",
        className,
      )}
    >
      <span aria-hidden className={clsx("h-2 w-2 rounded-full", a === "in" ? "bg-success" : a === "low" ? "bg-orange" : "bg-navy/30")} />
      {a === "in" ? "In stock" : a === "low" ? `Only ${n} left` : "Out of stock"}
    </span>
  );
}

/** Catalogue card. Single-option products can be added directly; others link to options. */
export function ProductCard({ p }: { p: Product }) {
  const { add, stockVersion, ready } = useCart();
  void stockVersion; // re-render when stock changes
  // Live stock is only known in the browser; render catalogue stock until then (avoids hydration mismatch).
  const stock = ready ? productStock(p) : p.variants.reduce((n, v) => n + v.stock, 0);
  const multi = p.variants.length > 1;
  return (
    <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-3 ring-1 ring-navy/[0.06] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(11,23,40,.35)]">
      <div className="relative">
        <Link href={`/shop/${p.slug}`} className="block overflow-hidden rounded-[10px]" tabIndex={-1}>
          <ArtFrame variant={p.art} note={p.photo} src={p.image} alt={p.name} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className={clsx("aspect-square", stock === 0 && "opacity-60")} />
        </Link>
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-navy">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <h3 className="font-semibold leading-snug text-navy">
          <Link href={`/shop/${p.slug}`} className="hover:text-orange-600">{p.name}</Link>
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <StockBadge n={stock} />
          {multi && <span className="text-[13px] text-muted">{p.variants.length} {p.optionName?.toLowerCase()}s</span>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="display text-[32px] text-navy">{formatMoney(p.priceCents).replace(".00", "")}</p>
          {stock === 0 ? (
            <span className="inline-flex h-11 items-center rounded-full bg-off-white px-4 text-[13px] font-semibold text-muted">Out of stock</span>
          ) : multi ? (
            <Link href={`/shop/${p.slug}`} className="inline-flex h-11 items-center rounded-full bg-navy px-4 text-[13px] font-semibold text-white transition hover:bg-orange hover:text-navy">
              Choose {p.optionName}<span className="sr-only">: {p.name}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => add(p.slug, p.variants[0].id)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-navy pl-3.5 pr-4 text-[13px] font-semibold text-white transition hover:bg-orange hover:text-navy active:scale-95"
            >
              <Plus className="h-4 w-4" aria-hidden /> Add to Cart<span className="sr-only">: {p.name}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/** Accessible quantity stepper. */
export function QtyStepper({ value, max, onChange, label }: { value: number; max: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex h-11 items-center rounded-full ring-1 ring-navy/15" role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-off-white disabled:opacity-30">
        <Minus className="h-4 w-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Quantity"
        className="w-10 bg-transparent text-center text-[16px] font-semibold text-navy [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity" className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-off-white disabled:opacity-30">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
