"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag, Store, Trash2, TriangleAlert } from "lucide-react";
import { FormAlert } from "@/components/forms/Field";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { buttonClass } from "@/components/ui/Button";
import { shopSettings } from "@/config/products";
import { useCart } from "@/lib/cart";
import { useBilling } from "@/lib/membership/useBilling";
import { formatMoney, resolveLines, totals } from "@/lib/shop/pricing";
import { QtyStepper } from "./ProductCard";
import { OrderSummary } from "./OrderSummary";

export function CartView() {
  const { lines, ready, setQty, remove, stockVersion } = useCart();
  const { membership } = useBilling();
  void stockVersion;
  const resolved = resolveLines(lines);
  const t = totals(resolved, membership?.planId ?? null);
  const problems = resolved.filter((l) => l.problem);

  return (
    <div className="min-h-[100svh] bg-off-white">
      <header className="bg-navy-950 pb-10 pt-28 text-white sm:pt-32">
        <div className="container-x">
          <h1 className="display text-[clamp(48px,7vw,96px)]">Your <span className="text-orange">cart.</span></h1>
          <p className="mt-3 text-white/70">Everything is collected at the gym. No shipping.</p>
        </div>
      </header>

      <div className="container-x py-10 sm:py-14">
        {!ready ? null : resolved.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-navy/20 bg-white p-10 text-center sm:p-16">
            <ShoppingBag className="mx-auto h-10 w-10 text-orange-600" aria-hidden />
            <h2 className="display mt-4 text-4xl text-navy">Your cart is empty</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">Grab a fresh shake for after your session, or pick up some new training gear.</p>
            <Link href="/shop" className={buttonClass("primary", "lg", "mt-7")}>Shop Now</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {problems.length > 0 && (
                <FormAlert tone="error">
                  Some items have changed availability. Update or remove them to continue to checkout.
                </FormAlert>
              )}
              <ul className="mt-4 divide-y divide-navy/10 rounded-[var(--radius-card)] bg-white ring-1 ring-navy/[0.06] first:mt-0">
                {resolved.map((l) => (
                  <li key={`${l.slug}:${l.variantId}`} className="grid grid-cols-[88px_1fr] gap-4 p-4 sm:grid-cols-[104px_1fr_auto] sm:p-5">
                    <Link href={`/shop/${l.slug}`} aria-label={l.product.name}>
                      <ArtFrame src={l.product.image} variant={l.product.art} alt="" className="aspect-square rounded-xl" />
                    </Link>
                    <div className="min-w-0">
                      <h2 className="font-semibold text-navy">
                        <Link href={`/shop/${l.slug}`} className="hover:text-orange-600">{l.product.name}</Link>
                      </h2>
                      {l.product.optionName && <p className="text-sm text-muted">{l.product.optionName}: {l.variant.label}</p>}
                      <p className="text-sm text-muted">{formatMoney(l.unitCents)} each</p>
                      {l.problem && (
                        <p className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-danger">
                          <TriangleAlert className="mt-px h-4 w-4 shrink-0" aria-hidden />
                          {l.problem === "out_of_stock" ? "Now out of stock. Please remove it." : `Only ${l.available} left. Reduce the quantity.`}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {l.available > 0 && (
                          <QtyStepper value={Math.min(l.qty, Math.max(l.qty, 1))} max={Math.min(shopSettings.maxQtyPerLine, l.available)} onChange={(n) => setQty(l.slug, l.variantId, n)} label={l.product.name} />
                        )}
                        <button
                          type="button"
                          onClick={() => remove(l.slug, l.variantId)}
                          className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted hover:bg-off-white hover:text-danger"
                          aria-label={`Remove ${l.product.name} from cart`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden /> Remove
                        </button>
                      </div>
                    </div>
                    <p className="col-start-2 text-right font-semibold text-navy sm:col-start-3">{formatMoney(l.lineCents)}</p>
                  </li>
                ))}
              </ul>
              <Link href="/shop" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-orange-600">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Continue Shopping
              </Link>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-28 lg:col-span-5 lg:self-start" aria-label="Order summary">
              <OrderSummary totals={t} memberPlan={membership?.planId ?? null} />
              <Link
                href="/checkout"
                aria-disabled={problems.length > 0}
                onClick={(e) => problems.length > 0 && e.preventDefault()}
                className={buttonClass("primary", "lg", `w-full ${problems.length ? "pointer-events-none opacity-50" : ""}`)}
              >
                Proceed to Checkout
              </Link>
              <p className="flex items-start gap-2 px-1 text-sm text-muted">
                <Store className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden />
                Pickup at Iron Harbor Fitness. You&apos;ll choose a day and time window at checkout.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
