import Link from "next/link";
import { planById, type PlanId } from "@/config/plans";
import { shopSettings } from "@/config/products";
import { formatMoney, type totals } from "@/lib/shop/pricing";

/** Subtotal, member discount, tax and total. */
export function OrderSummary({ totals: t, memberPlan, title = "Order summary", children }: { totals: ReturnType<typeof totals>; memberPlan: PlanId | null; title?: string; children?: React.ReactNode }) {
  return (
    <div className="grain relative overflow-hidden rounded-[var(--radius-card)] bg-navy p-7 text-white">
      <div aria-hidden className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-orange/30 blur-3xl" />
      <h2 className="relative text-sm font-semibold text-orange">{title}</h2>
      {children && <div className="relative mt-4">{children}</div>}
      <dl className="relative mt-5 space-y-3 text-[15px]">
        <div className="flex justify-between gap-4"><dt className="text-white/75">Subtotal</dt><dd>{formatMoney(t.subtotal)}</dd></div>
        <div className="flex justify-between gap-4">
          <dt className="text-white/75">{memberPlan && t.discountPct ? `${planById(memberPlan).name} member discount (${t.discountPct}%)` : "Member discount"}</dt>
          <dd>{t.discount ? `−${formatMoney(t.discount)}` : "$0.00"}</dd>
        </div>
        <div className="flex justify-between gap-4"><dt className="text-white/75">{shopSettings.taxLabel}</dt><dd>{formatMoney(t.tax)}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-white/75">Pickup</dt><dd>Free</dd></div>
        <div className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
          <dt className="font-semibold">Total</dt>
          <dd className="display text-4xl">{formatMoney(t.total)}</dd>
        </div>
      </dl>
      {!t.discountPct && (
        <p className="relative mt-4 text-sm text-white/60">
          Plus members save 10% and Elite 15% on eligible items. <Link href="/membership" className="underline underline-offset-2 hover:text-white">See memberships</Link>
        </p>
      )}
      {t.discountPct > 0 && t.eligible < t.subtotal && <p className="relative mt-4 text-sm text-white/60">Freshly made shakes aren&apos;t included in member discounts.</p>}
    </div>
  );
}
