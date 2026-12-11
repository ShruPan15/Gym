"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Check, Minus } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { comparison, formatPrice, plans, type PlanId } from "@/config/data";

function Value({ v, dark = false }: { v: boolean | string; dark?: boolean }) {
  if (v === true)
    return (
      <span className="inline-flex items-center gap-1.5 font-medium">
        <span className={clsx("grid h-6 w-6 place-items-center rounded-full", dark ? "bg-orange text-navy" : "bg-navy text-orange")}>
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </span>
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className={dark ? "text-white/30" : "text-navy/25"}>
        <Minus className="inline h-4 w-4" aria-hidden />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className={clsx("text-sm font-semibold", dark ? "text-white" : "text-navy")}>{v}</span>;
}

/** Feature comparison: full table on desktop, plan-by-plan view on mobile. */
export function Comparison() {
  const [mobilePlan, setMobilePlan] = useState<PlanId>("plus");
  const selected = plans.find((p) => p.id === mobilePlan)!;

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-hidden rounded-[var(--radius-card)] ring-1 ring-navy/10 md:block">
        <table className="w-full text-left">
          <caption className="sr-only">Membership feature comparison</caption>
          <thead>
            <tr className="bg-off-white">
              <th scope="col" className="w-[40%] px-6 py-6 align-bottom text-sm font-semibold text-muted">Features</th>
              {plans.map((p) => (
                <th key={p.id} scope="col" className={clsx("px-6 py-6 text-center align-bottom", p.recommended && "bg-navy text-white")}>
                  {p.recommended && <span className="mb-2 inline-block rounded-full bg-orange px-2.5 py-0.5 text-xs font-bold text-navy">Best value</span>}
                  <span className="display block text-3xl">{p.name}</span>
                  <span className={clsx("mt-1 block text-sm font-normal", p.recommended ? "text-white/60" : "text-muted")}>
                    {formatPrice(p.priceCents)} / month
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {comparison.map((g) => (
            <tbody key={g.group} className="divide-y divide-navy/10 border-t border-navy/10">
              <tr>
                <th colSpan={4} scope="colgroup" className="bg-white px-6 pb-2 pt-7 text-xs font-bold uppercase tracking-wide text-orange-600">
                  {g.group}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="px-6 py-4 text-[15px] font-medium text-charcoal">{r.label}</th>
                  {plans.map((p) => (
                    <td key={p.id} className={clsx("px-6 py-4 text-center", p.recommended && "bg-navy/[0.04]")}>
                      <Value v={r.values[p.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
          <tfoot>
            <tr className="border-t border-navy/10">
              <td className="px-6 py-6" />
              {plans.map((p) => (
                <td key={p.id} className={clsx("px-4 py-6 text-center", p.recommended && "bg-navy/[0.04]")}>
                  <Link href={`/membership/checkout?plan=${p.id}`} className={buttonClass(p.recommended ? "primary" : "ghost", "md", "w-full")}>
                    Choose {p.name}
                  </Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile: pick a plan, see its features */}
      <div className="md:hidden">
        <div role="tablist" aria-label="Choose a plan to compare" className="grid grid-cols-3 gap-1 rounded-full bg-off-white p-1">
          {plans.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={mobilePlan === p.id}
              aria-controls="mobile-compare"
              onClick={() => setMobilePlan(p.id)}
              className={clsx(
                "h-11 rounded-full text-sm font-semibold transition",
                mobilePlan === p.id ? "bg-navy text-white" : "text-navy",
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div id="mobile-compare" role="tabpanel" className="mt-5 rounded-[var(--radius-card)] ring-1 ring-navy/10">
          <div className="flex items-baseline justify-between border-b border-navy/10 px-5 py-5">
            <p className="display text-3xl text-navy">{selected.name}</p>
            <p className="text-sm text-muted">{formatPrice(selected.priceCents)} / month</p>
          </div>
          {comparison.map((g) => (
            <div key={g.group} className="px-5 pb-2 pt-5">
              <p className="text-xs font-bold uppercase tracking-wide text-orange-600">{g.group}</p>
              <ul className="mt-2 divide-y divide-navy/10">
                {g.rows.map((r) => (
                  <li key={r.label} className="flex items-center justify-between gap-4 py-3 text-[15px]">
                    <span className="text-charcoal">{r.label}</span>
                    <Value v={r.values[selected.id]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="p-5">
            <Link href={`/membership/checkout?plan=${selected.id}`} className={buttonClass(selected.recommended ? "primary" : "dark", "lg", "w-full")}>
              Choose {selected.name}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
