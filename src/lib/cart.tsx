"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productBySlug, shopSettings } from "@/config/products";
import { INVENTORY_EVENT, stockLeft } from "@/lib/shop/inventory";
import type { CartLine } from "@/lib/shop/pricing";

/**
 * Shopping cart (persists in this browser across pages and login).
 * Stores only product, variant and quantity; prices always come from the catalogue.
 */
interface CartCtx {
  lines: CartLine[];
  count: number;
  ready: boolean;
  add: (slug: string, variantId: string, qty?: number) => { added: number; limited: boolean };
  setQty: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  toast: string | null;
  /** Bumps when stock changes, so views re-read availability. */
  stockVersion: number;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "ihf.cart.v2";
const same = (l: CartLine, slug: string, variantId: string) => l.slug === slug && l.variantId === variantId;
const cap = (slug: string, variantId: string) => Math.min(shopSettings.maxQtyPerLine, stockLeft(slug, variantId));

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [stockVersion, setStockVersion] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => productBySlug(l.slug)));
      else {
        // Migrate the v1 cart (single-variant items added from the home page).
        const old = JSON.parse(localStorage.getItem("ihf.cart.v1") || "[]") as { slug: string; qty: number }[];
        setLines(old.filter((o) => productBySlug(o.slug)).map((o) => ({ slug: o.slug, variantId: productBySlug(o.slug)!.variants[0].id, qty: o.qty })));
        localStorage.removeItem("ihf.cart.v1");
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
    const onStock = () => setStockVersion((v) => v + 1);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setLines(JSON.parse(e.newValue || "[]"));
      if (e.key === "ihf.sold.v1") onStock();
    };
    window.addEventListener(INVENTORY_EVENT, onStock);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(INVENTORY_EVENT, onStock);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback(
    (slug: string, variantId: string, qty = 1) => {
      const p = productBySlug(slug);
      const variant = p?.variants.find((v) => v.id === variantId);
      if (!p || !variant) return { added: 0, limited: true };
      const current = lines.find((l) => same(l, slug, variantId))?.qty ?? 0;
      const max = cap(slug, variantId);
      const nextQty = Math.min(max, current + qty);
      const added = nextQty - current;
      if (added > 0) {
        setLines((prev) =>
          prev.some((l) => same(l, slug, variantId))
            ? prev.map((l) => (same(l, slug, variantId) ? { ...l, qty: nextQty } : l))
            : [...prev, { slug, variantId, qty: nextQty }],
        );
      }
      const name = `${p.name}${p.optionName ? ` (${variant.label})` : ""}`;
      setToast(added > 0 ? `${name} added to cart` : max <= 0 ? `${name} is out of stock` : `You already have the maximum available (${max}) in your cart`);
      return { added, limited: added < qty };
    },
    [lines],
  );

  const setQty = useCallback((slug: string, variantId: string, qty: number) => {
    const q = Math.max(1, Math.min(cap(slug, variantId) || 1, Math.floor(qty) || 1));
    setLines((prev) => prev.map((l) => (same(l, slug, variantId) ? { ...l, qty: q } : l)));
  }, []);

  const remove = useCallback((slug: string, variantId: string) => setLines((prev) => prev.filter((l) => !same(l, slug, variantId))), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, ready, add, setQty, remove, clear, toast, stockVersion, count: lines.reduce((n, l) => n + l.qty, 0) }),
    [lines, ready, add, setQty, remove, clear, toast, stockVersion],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
