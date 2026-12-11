"use client";

import { useState } from "react";
import clsx from "clsx";
import { Check, Clock, FlaskConical, MapPin, PackageCheck, XCircle } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { shopSettings } from "@/config/products";
import { site } from "@/config/site";
import { formatDay, formatGymDateTime } from "@/lib/booking/time";
import { advanceOrder, cancelOrder, orderLifecycle, orderStatus, pickupWindows, statusLabel, type Order, type OrderStatus } from "@/lib/shop/orders";
import { formatMoney } from "@/lib/shop/pricing";

const statusStyle: Record<OrderStatus, string> = {
  payment_pending: "bg-orange-50 text-[#a34400]",
  confirmed: "bg-navy/[0.07] text-navy",
  preparing: "bg-orange-50 text-[#a34400]",
  ready: "bg-[#e7f6ee] text-[#0f6a3c]",
  picked_up: "bg-navy text-white",
  cancelled: "bg-[#fdecec] text-[#a11b1b]",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const Icon = status === "cancelled" ? XCircle : status === "ready" || status === "picked_up" ? PackageCheck : Clock;
  return (
    <span className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold", statusStyle[status])}>
      <Icon className="h-3.5 w-3.5" aria-hidden /> {statusLabel[status]}
    </span>
  );
}

const when = (iso: string | number) => formatGymDateTime(iso);

/** Full order view: status timeline, items, totals, pickup, payment, actions. */
export function OrderDetails({ order: o, userId, showDemoControls = true }: { order: Order; userId: string; showDemoControls?: boolean }) {
  const status = orderStatus(o);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState("");
  const w = pickupWindows.find((x) => x.id === o.pickup.window)!;
  const stageIdx = orderLifecycle.indexOf(status);

  return (
    <div className="space-y-6">
      {msg && <p role="status" className="rounded-xl bg-[#e7f6ee] px-4 py-3 text-[15px] text-[#0f6a3c]">{msg}</p>}

      {/* Timeline */}
      <section aria-label="Order status" className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-navy">Status</h2>
          <OrderStatusBadge status={status} />
        </div>
        {status === "cancelled" ? (
          <p className="mt-4 text-[15px] text-charcoal/85">This order was cancelled on {when(o.cancelledAt!)}. Items were returned to stock. In live mode a refund would be issued to your card.</p>
        ) : (
          <ol className="mt-6 grid gap-4 sm:grid-cols-4">
            {orderLifecycle.map((s, i) => {
              const done = i <= stageIdx;
              return (
                <li key={s} className="flex items-center gap-3 sm:flex-col sm:items-start" aria-current={i === stageIdx ? "step" : undefined}>
                  <span className={clsx("grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold", done ? "bg-orange text-navy" : "bg-off-white text-muted")}>
                    {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : i + 1}
                  </span>
                  <span className={clsx("text-sm font-semibold", done ? "text-navy" : "text-muted")}>
                    {statusLabel[s]}
                    {i === 2 && status !== "picked_up" && <span className="block font-normal text-muted">from {when(o.readyAt)}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
        {status !== "cancelled" && (
          <div className="mt-7 flex flex-wrap gap-3 border-t border-navy/10 pt-6">
            {(status === "confirmed" || status === "preparing") && (
              <button type="button" onClick={() => setConfirm(true)} className="inline-flex h-11 items-center rounded-full border border-danger/40 px-5 text-sm font-semibold text-danger transition hover:bg-danger hover:text-white">
                Cancel Order
              </button>
            )}
            {showDemoControls && status !== "picked_up" && (
              <button type="button" onClick={() => { advanceOrder(userId, o.id); setMsg("Demo: order moved to the next status."); }} className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-navy border border-dashed border-navy/25 hover:border-navy/50">
                <FlaskConical className="h-4 w-4 text-orange-600" aria-hidden /> Demo: next status
              </button>
            )}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-label="Items" className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
          <h2 className="text-xl font-semibold text-navy">Items</h2>
          <ul className="mt-4 divide-y divide-navy/10">
            {o.items.map((i) => (
              <li key={`${i.slug}:${i.variantId}`} className="flex justify-between gap-4 py-3 text-[15px]">
                <span className="text-navy">
                  {i.qty} × {i.name}
                  {i.variantLabel && <span className="block text-sm text-muted">{i.variantLabel}</span>}
                </span>
                <span className="font-medium text-navy">{formatMoney(i.unitCents * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-2 border-t border-navy/10 pt-4 text-[15px]">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatMoney(o.subtotal)}</dd></div>
            {o.discount > 0 && <div className="flex justify-between"><dt className="text-muted">Member discount ({o.discountPct}%)</dt><dd>−{formatMoney(o.discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted">{shopSettings.taxLabel}</dt><dd>{formatMoney(o.tax)}</dd></div>
            <div className="flex justify-between text-lg font-semibold text-navy"><dt>Total</dt><dd>{formatMoney(o.total)}</dd></div>
          </dl>
        </section>

        <div className="space-y-6">
          <section aria-label="Pickup" className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
            <h2 className="text-xl font-semibold text-navy">Pickup</h2>
            <p className="mt-4 flex items-start gap-3 text-[15px] text-charcoal">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
              <span><strong>Iron Harbor Fitness</strong>, front desk<br /><span className="text-muted">{site.contact.address}</span></span>
            </p>
            <dl className="mt-4 space-y-2 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Pickup slot</dt><dd className="text-right font-medium text-navy">{formatDay(o.pickup.day, { weekday: "short", day: "numeric", month: "short" })}, {w.range}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Ready from</dt><dd className="text-right font-medium text-navy">{when(o.readyAt)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Name</dt><dd className="text-right font-medium text-navy">{o.customer.name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Phone</dt><dd className="text-right font-medium text-navy">{o.customer.phone}</dd></div>
            </dl>
            <p className="mt-4 rounded-xl bg-off-white p-4 text-sm leading-relaxed text-charcoal/85">
              Show your order number <strong className="font-mono">{o.number}</strong> at the front desk. Orders are held for {shopSettings.holdDays} days after they&apos;re ready. Shakes are blended when you collect them.
            </p>
          </section>
          <section aria-label="Payment" className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
            <h2 className="text-xl font-semibold text-navy">Payment</h2>
            <dl className="mt-4 space-y-2 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Status</dt><dd className="font-medium text-success">Paid (test mode)</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Card</dt><dd className="font-medium text-navy">{o.payment.cardBrand} •••• {o.payment.cardLast4}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Reference</dt><dd className="break-all text-right font-mono text-sm text-navy">{o.payment.ref}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Placed</dt><dd className="font-medium text-navy">{when(o.createdAt)}</dd></div>
            </dl>
          </section>
        </div>
      </div>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Cancel order?"
        footer={
          <>
            <button type="button" onClick={() => setConfirm(false)} className={buttonClass("ghost", "md")}>Keep Order</button>
            <button
              type="button"
              onClick={() => {
                try {
                  cancelOrder(userId, o.id);
                  setMsg("Your order has been cancelled. In live mode, a refund would go back to your card.");
                } catch (e) {
                  setMsg(e instanceof Error ? e.message : "This order can't be cancelled.");
                }
                setConfirm(false);
              }}
              className="inline-flex h-11 items-center justify-center rounded-full bg-danger px-5 text-sm font-semibold text-white hover:bg-[#b91c1c]"
            >
              Yes, Cancel Order
            </button>
          </>
        }
      >
        <p>Order <strong>{o.number}</strong> will be cancelled and the items returned to stock. You can cancel until your order is ready for pickup.</p>
      </Modal>
    </div>
  );
}
