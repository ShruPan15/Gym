"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartToast() {
  const { toast, count } = useCart();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {toast && (
        <div className="animate-rise pointer-events-auto flex items-center gap-3 rounded-2xl bg-navy py-3 pl-4 pr-3 text-sm text-white shadow-2xl ring-1 ring-white/10">
          <CheckCircle2 className="h-5 w-5 text-[#3ddc84]" aria-hidden />
          <span>{toast}</span>
          <Link href="/cart" className="rounded-lg bg-white/10 px-3 py-1.5 font-semibold hover:bg-white/20">
            View cart ({count})
          </Link>
        </div>
      )}
    </div>
  );
}
