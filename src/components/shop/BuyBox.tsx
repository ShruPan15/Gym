"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { BadgePercent, ShoppingBag, Store } from "lucide-react";
import { planById } from "@/config/plans";
import { productBySlug, shopSettings } from "@/config/products";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { stockLeft } from "@/lib/shop/inventory";
import { formatMoney } from "@/lib/shop/pricing";
import { useBilling } from "@/lib/membership/useBilling";
import { QtyStepper, StockBadge } from "./ProductCard";

/** Price, option selector, quantity and Add to Cart for a product page. */
export function BuyBox({ slug }: { slug: string }) {
  const p = productBySlug(slug)!;
  const { add, lines, stockVersion } = useCart();
  const { membership } = useBilling();
  void stockVersion;
  const firstAvailable = p.variants.find((v) => stockLeft(p.slug, v.id) > 0) ?? p.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [qty, setQty] = useState(1);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const stock = mounted ? stockLeft(p.slug, variantId) : p.variants.find((v) => v.id === variantId)!.stock;
  const inCart = lines.find((l) => l.slug === p.slug && l.variantId === variantId)?.qty ?? 0;
  const maxAdd = Math.max(0, Math.min(shopSettings.maxQtyPerLine, stock) - inCart);
  const pct = membership ? planById(membership.planId).shopDiscountPct : 0;

  useEffect(() => setQty((q) => Math.max(1, Math.min(q, maxAdd || 1))), [maxAdd]);

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <p className="display text-6xl text-navy">{formatMoney(p.priceCents)}</p>
        {pct > 0 && p.discountEligible && (
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#e7f6ee] px-2.5 py-1 text-xs font-bold text-[#0f6a3c]">
            <BadgePercent className="h-3.5 w-3.5" aria-hidden /> Your {pct}% member discount applies at checkout
          </p>
        )}
      </div>

      {p.optionName && (
        <fieldset>
          <legend className="text-sm font-semibold text-navy">
            {p.optionName}: <span className="font-normal text-muted">{p.variants.find((v) => v.id === variantId)?.label}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.variants.map((v) => {
              const out = mounted ? stockLeft(p.slug, v.id) <= 0 : v.stock <= 0;
              return (
                <label
                  key={v.id}
                  className={clsx(
                    "relative grid h-12 min-w-[56px] cursor-pointer place-items-center rounded-xl px-4 text-sm font-semibold ring-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange",
                    variantId === v.id ? "bg-navy text-white ring-navy" : "bg-white text-navy ring-navy/10 hover:ring-navy/40",
                    out && "cursor-not-allowed opacity-45 line-through",
                  )}
                >
                  <input type="radio" name="variant" value={v.id} checked={variantId === v.id} disabled={out} onChange={() => setVariantId(v.id)} className="sr-only" />
                  {v.label}
                  {out && <span className="sr-only"> (out of stock)</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <StockBadge n={stock} />

      {stock > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {maxAdd > 0 ? (
            <>
              <QtyStepper value={qty} max={maxAdd} onChange={(n) => setQty(Math.max(1, Math.min(maxAdd, n || 1)))} label={p.name} />
              <button
                type="button"
                onClick={() => add(p.slug, variantId, qty)}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-orange px-6 text-[15px] font-semibold text-navy shadow-[0_10px_30px_-10px_rgba(255,107,0,.7)] transition hover:bg-orange-300 active:scale-[0.99] sm:flex-none"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden /> Add to Cart
              </button>
            </>
          ) : (
            <p className="text-sm text-muted">You have all available stock of this item in your cart.</p>
          )}
          {inCart > 0 && (
            <Link href="/cart" className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">
              {inCart} in your cart, view cart
            </Link>
          )}
        </div>
      )}

      <div className="flex gap-3 rounded-xl bg-white p-5 ring-1 ring-navy/[0.06]">
        <Store className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
        <div className="text-sm leading-relaxed text-charcoal/85">
          <p className="font-semibold text-navy">Pickup only, at Iron Harbor Fitness</p>
          <p>
            Ready about {shopSettings.readyAfterMinutes / 60} hours after you order. Collect at the front desk within {shopSettings.holdDays} days. {site.contact.address}
          </p>
          {!p.discountEligible && <p className="mt-1 text-muted">Freshly made items aren&apos;t included in member discounts.</p>}
        </div>
      </div>
    </div>
  );
}
