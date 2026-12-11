"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { OrderDetails } from "@/components/shop/OrderDetails";
import { useAuth } from "@/lib/auth/AuthProvider";
import { orderById } from "@/lib/shop/orders";
import { useOrders } from "@/lib/shop/useOrders";

export function OrderView() {
  const id = useSearchParams().get("id") ?? "";
  const { user } = useAuth();
  const { ready, orders } = useOrders();
  void orders;
  if (!user || !ready) return null;
  const o = orderById(user.id, id);
  return (
    <div className="space-y-6">
      <Link href="/dashboard/orders" className="inline-flex items-center gap-2 font-semibold text-navy hover:text-orange-600">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All orders
      </Link>
      {o ? (
        <>
          <h2 className="display text-4xl text-navy">Order <span className="font-mono text-3xl normal-case">{o.number}</span></h2>
          <OrderDetails order={o} userId={user.id} />
        </>
      ) : (
        <p className="rounded-xl bg-white p-8 text-center text-muted ring-1 ring-navy/[0.06]">We couldn&apos;t find that order on your account.</p>
      )}
    </div>
  );
}
