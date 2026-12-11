"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OrderStatusBadge } from "@/components/shop/OrderDetails";
import { orderStatus } from "@/lib/shop/orders";
import { formatMoney } from "@/lib/shop/pricing";
import { useOrders } from "@/lib/shop/useOrders";

/** Latest three shop orders for the dashboard overview. */
export function RecentOrders() {
  const { orders } = useOrders();
  return (
    <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
      <h2 className="text-lg font-semibold text-navy">Recent orders</h2>
      {orders.length === 0 ? (
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">No orders yet. Protein shakes, shakers and gear can be ordered online and collected at the front desk.</p>
      ) : (
        <ul className="mt-4 flex-1 divide-y divide-navy/10">
          {orders.slice(0, 3).map((o) => (
            <li key={o.id}>
              <Link href={`/dashboard/orders/view?id=${o.id}`} className="flex items-center justify-between gap-4 py-3 hover:text-orange-600">
                <span className="min-w-0">
                  <span className="block font-mono text-sm font-bold text-navy">{o.number}</span>
                  <span className="block truncate text-sm text-muted">{o.items.map((i) => i.name).join(", ")} · {formatMoney(o.total)}</span>
                </span>
                <OrderStatusBadge status={orderStatus(o)} />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href={orders.length ? "/dashboard/orders" : "/shop"} className="mt-6 inline-flex items-center gap-1 self-start font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
        {orders.length ? "View all orders" : "Shop products"} <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
