/**
 * Cart pricing. Always computed from the catalogue and the member's plan —
 * never from prices stored in the browser.
 */
import { planById, type PlanId } from "@/config/plans";
import { productBySlug, shopSettings, type Product, type Variant } from "@/config/products";
import { stockLeft } from "./inventory";

export interface CartLine {
  slug: string;
  variantId: string;
  qty: number;
}

export interface ResolvedLine extends CartLine {
  product: Product;
  variant: Variant;
  available: number;
  unitCents: number;
  lineCents: number;
  problem?: "out_of_stock" | "insufficient_stock";
}

export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((l) => {
    const product = productBySlug(l.slug);
    const variant = product?.variants.find((v) => v.id === l.variantId);
    if (!product || !variant) return [];
    const available = stockLeft(l.slug, l.variantId);
    return [{
      ...l,
      product,
      variant,
      available,
      unitCents: product.priceCents,
      lineCents: product.priceCents * l.qty,
      problem: available <= 0 ? "out_of_stock" : l.qty > available ? "insufficient_stock" : undefined,
    }];
  });
}

export function totals(lines: ResolvedLine[], planId: PlanId | null) {
  const pct = planId ? planById(planId).shopDiscountPct : 0;
  const subtotal = lines.reduce((n, l) => n + l.lineCents, 0);
  const eligible = lines.filter((l) => l.product.discountEligible).reduce((n, l) => n + l.lineCents, 0);
  const discount = Math.round((eligible * pct) / 100);
  const tax = Math.round((subtotal - discount) * shopSettings.taxRate);
  return { subtotal, discount, discountPct: pct, eligible, tax, total: subtotal - discount + tax };
}

export const formatMoney = (cents: number) => `$${(cents / 100).toFixed(2)}`;
