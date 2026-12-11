/** Live stock = configured demo stock − quantities sold in this browser. */
import { productBySlug, shopSettings, type Product, type Variant } from "@/config/products";

const KEY = "ihf.sold.v1";
export const INVENTORY_EVENT = "ihf:inventory";

const readSold = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
};
const vkey = (slug: string, variantId: string) => `${slug}:${variantId}`;

export function stockLeft(slug: string, variantId: string, sold = typeof window === "undefined" ? {} : readSold()) {
  const v = productBySlug(slug)?.variants.find((x) => x.id === variantId);
  if (!v) return 0;
  return Math.max(0, v.stock - (sold[vkey(slug, variantId)] ?? 0));
}

export const productInStock = (p: Product) => p.variants.some((v) => stockLeft(p.slug, v.id) > 0);
export const productStock = (p: Product) => p.variants.reduce((n, v) => n + stockLeft(p.slug, v.id), 0);

export type Availability = "in" | "low" | "out";
export const availabilityOf = (n: number): Availability => (n <= 0 ? "out" : n <= shopSettings.lowStockAt ? "low" : "in");

/** Adjusts sold counts (positive to sell, negative to restock). */
export function adjustSold(items: { slug: string; variantId: string; qty: number }[], sign: 1 | -1) {
  const sold = readSold();
  for (const i of items) {
    const k = vkey(i.slug, i.variantId);
    sold[k] = Math.max(0, (sold[k] ?? 0) + sign * i.qty);
  }
  localStorage.setItem(KEY, JSON.stringify(sold));
  window.dispatchEvent(new Event(INVENTORY_EVENT));
}

export type { Variant };
