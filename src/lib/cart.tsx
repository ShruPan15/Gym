"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/** Minimal client cart (demo). Persists to localStorage — no personal data stored. */
export interface CartLine {
  slug: string;
  name: string;
  priceCents: number;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  add: (line: Omit<CartLine, "qty">) => void;
  toast: string | null;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "ihf.cart.v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.slug === line.slug);
      return hit
        ? prev.map((l) => (l.slug === line.slug ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, { ...line, qty: 1 }];
    });
    setToast(`${line.name} added to cart`);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo(
    () => ({ lines, add, toast, count: lines.reduce((n, l) => n + l.qty, 0) }),
    [lines, add, toast],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
