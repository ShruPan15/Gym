"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { OrderStatusBadge } from "@/components/shop/OrderDetails";
import { buttonClass } from "@/components/ui/Button";
import { formatDay } from "@/lib/booking/time";
import { orderStatus, pickupWindows } from "@/lib/shop/orders";
import { formatMoney } from "@/lib/shop/pricing";
import { useOrders } from "@/lib/shop/useOrders";

export default function MyOrdersPage() {
  const { orders, ready } = useOrders();
  if (!ready) return null;
  if (orders.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-10 text-center">
        <ShoppingBag className="mx-auto h-9 w-9 text-orange-600" aria-hidden />
        <p className="mt-3 text-lg font-semibold text-navy">No orders yet</p>
        <p className="mt-1 text-muted">Order shakes and gear online, then collect them at the front desk.</p>
        <Link href="/shop" className={buttonClass("dark", "md", "mt-5")}>Shop Now</Link>
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {orders.map((o) => {
        const items = o.items.reduce((n, i) => n + i.qty, 0);
        return (
          <li key={o.id} className="grid gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-navy/[0.06] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-sm font-bold text-navy">{o.number}</p>
                <OrderStatusBadge status={orderStatus(o)} />
              </div>
              <p className="mt-2 text-[15px] text-navy">
                {o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}
              </p>
              <p className="mt-1 text-sm text-muted">
                Ordered {new Date(o.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })} · {items} item{items === 1 ? "" : "s"} · {formatMoney(o.total)} · Pickup {formatDay(o.pickup.day, { weekday: "short", day: "numeric", month: "short" })}, {pickupWindows.find((w) => w.id === o.pickup.window)?.label.toLowerCase()}
              </p>
            </div>
            <Link href={`/dashboard/orders/view?id=${o.id}`} className={buttonClass("ghost", "md")} aria-label={`View order details for ${o.number}`}>
              View Order Details <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
