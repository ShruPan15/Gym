"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import { orderById } from "@/lib/shop/orders";
import { formatMoney } from "@/lib/shop/pricing";
import { useOrders } from "@/lib/shop/useOrders";
import { OrderDetails } from "./OrderDetails";

export function OrderConfirmation() {
  const id = useSearchParams().get("order") ?? "";
  const { user } = useAuth();
  const { ready } = useOrders();
  useEffect(() => window.scrollTo(0, 0), []);
  if (!user || !ready) return null;
  const o = orderById(user.id, id);

  if (!o) {
    return (
      <section className="grid min-h-[100svh] place-items-center bg-navy-950 px-5 pt-24 text-center text-white">
        <div>
          <h1 className="display text-6xl">Order not found.</h1>
          <p className="mt-4 text-white/70">We couldn&apos;t find that order on your account.</p>
          <Link href="/dashboard/orders" className={buttonClass("primary", "lg", "mt-8")}>View My Orders</Link>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-off-white">
      <section className="grain relative overflow-hidden bg-navy-950 pb-14 pt-28 text-white sm:pt-32">
        <div aria-hidden className="absolute -right-40 -top-20 h-[460px] w-[680px] rounded-full bg-orange/25 blur-3xl" />
        <div className="container-x relative" role="status">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#3ddc84]/15 px-3 py-1.5 text-sm font-semibold text-[#7cf0b0]">
            <CheckCircle2 className="h-4 w-4" aria-hidden /> Test payment successful
          </p>
          <h1 className="display mt-5 text-[clamp(48px,7vw,104px)]">Order <span className="text-orange">confirmed.</span></h1>
          <p className="mt-4 text-lg text-white/75">
            Order number <strong className="font-mono text-white">{o.number}</strong> · {formatMoney(o.total)} paid (test mode)
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/dashboard/orders/view?id=${o.id}`} className={buttonClass("primary", "lg")}>
              View My Orders <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/shop" className={buttonClass("secondary", "lg")}>Continue Shopping</Link>
          </div>
        </div>
      </section>
      <div className="container-x py-10 sm:py-14">
        <OrderDetails order={o} userId={user.id} showDemoControls={false} />
        <p className="mt-6 text-sm text-muted">This is an on-screen confirmation. No email or SMS is sent in this demo.</p>
      </div>
    </div>
  );
}
