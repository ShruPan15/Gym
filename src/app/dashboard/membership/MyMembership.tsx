"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { ArrowDownRight, ArrowUpRight, Check, CircleAlert, RotateCcw } from "lucide-react";
import { FormAlert } from "@/components/forms/Field";
import { MembershipCard } from "@/components/membership/MembershipCard";
import { buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatPrice, planById, plans, type PlanId } from "@/config/plans";
import { useAuth } from "@/lib/auth/AuthProvider";
import { cancelMembership, cancelScheduledChange, formatDate, resumeMembership, scheduleDowngrade } from "@/lib/membership/service";
import type { Payment } from "@/lib/membership/types";
import { useBilling } from "@/lib/membership/useBilling";

const statusStyle: Record<Payment["status"], string> = {
  succeeded: "bg-[#e7f6ee] text-[#0f6a3c]",
  declined: "bg-[#fdecec] text-[#a11b1b]",
  failed: "bg-[#fdecec] text-[#a11b1b]",
};
const statusLabel: Record<Payment["status"], string> = { succeeded: "Succeeded", declined: "Declined", failed: "Failed" };

export function MyMembership() {
  const { user } = useAuth();
  const { ready, membership: m, payments } = useBilling();
  const params = useSearchParams();
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState<null | { kind: "cancel" } | { kind: "downgrade"; planId: PlanId }>(null);

  useEffect(() => {
    if (params.get("changed")) setNotice("Your plan change is scheduled.");
    else if (params.get("resumed")) setNotice("Great news, your membership will continue.");
  }, [params]);

  if (!ready || !user) return null;

  if (!m) {
    return (
      <div className="space-y-8">
        <section className="rounded-[20px] bg-white p-8 ring-1 ring-navy/[0.06] sm:p-10">
          <h2 className="display text-5xl text-navy">No active membership</h2>
          <p className="mt-3 max-w-xl text-muted">Choose a plan to unlock gym access, class booking and member discounts. You can change or cancel at any time.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {plans.map((p) => (
              <li key={p.id}>
                <Link href={`/membership/checkout?plan=${p.id}`} className={clsx("block rounded-xl p-5 transition", p.recommended ? "bg-navy text-white" : "ring-1 ring-navy/10 hover:ring-navy/40")}>
                  <span className="display block text-3xl">{p.name}</span>
                  <span className={clsx("block text-sm", p.recommended ? "text-white/70" : "text-muted")}>{formatPrice(p.priceCents)} / month</span>
                  <span className={clsx("mt-4 inline-flex items-center gap-1 text-sm font-semibold", p.recommended && "text-orange")}>
                    Choose {p.name} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <PaymentHistory payments={payments} />
      </div>
    );
  }

  const plan = planById(m.planId);
  const pending = m.pendingPlanId ? planById(m.pendingPlanId) : null;
  const ends = formatDate(m.nextBillingDate, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="space-y-8">
      {notice && <FormAlert tone="success" onDismiss={() => setNotice("")}>{notice}</FormAlert>}

      {m.status === "cancelling" && (
        <div className="flex flex-col gap-4 rounded-xl bg-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3 text-navy">
            <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
            <span>Your membership is cancelled and ends on <strong>{ends}</strong>. You keep full access until then.</span>
          </p>
          <button
            type="button"
            onClick={() => {
              resumeMembership(user.id);
              setNotice("Great news, your membership will continue.");
            }}
            className={buttonClass("dark", "md", "shrink-0")}
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Keep My Membership
          </button>
        </div>
      )}
      {pending && m.status === "active" && (
        <div className="flex flex-col gap-4 rounded-xl bg-white p-5 ring-1 ring-navy/10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-navy">
            Your plan changes to <strong>{pending.name}</strong> ({formatPrice(pending.priceCents)} / month) on <strong>{ends}</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              cancelScheduledChange(user.id);
              setNotice(`You'll stay on ${plan.name}.`);
            }}
            className={buttonClass("ghost", "md", "shrink-0")}
          >
            Keep {plan.name}
          </button>
        </div>
      )}

      <section className="grid gap-6 lg:grid-cols-12" aria-label="Current membership">
        <div className="space-y-6 lg:col-span-5">
          <MembershipCard membership={m} name={`${user.firstName} ${user.lastName}`} />
          <p className="text-[13px] text-muted">Digital card for your reference. It isn&apos;t a gym access pass.</p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06] lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display text-4xl text-navy">{plan.name} membership</h2>
            <span className={clsx("rounded-full px-3 py-1 text-xs font-bold", m.status === "active" ? "bg-[#e7f6ee] text-[#0f6a3c]" : "bg-orange-50 text-orange-600")}>
              {m.status === "active" ? "Active" : "Cancelled, active until " + formatDate(m.nextBillingDate)}
            </span>
          </div>
          <dl className="mt-6 grid gap-x-8 gap-y-4 text-[15px] sm:grid-cols-2">
            <Detail label="Monthly cost" value={`${formatPrice(plan.priceCents)} / month`} />
            <Detail label="Membership ID" value={m.memberId} />
            <Detail label="Start date" value={formatDate(m.startDate)} />
            <Detail label={m.status === "cancelling" ? "Access ends" : "Next billing date"} value={`${formatDate(m.nextBillingDate)}${m.status === "active" ? " (simulated)" : ""}`} />
          </dl>
          <h3 className="mt-8 font-semibold text-navy">Included benefits</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {plan.benefits.map((b) => (
              <li key={b} className="flex gap-2.5 text-[15px] text-charcoal/85">
                <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-orange-600" strokeWidth={2.5} aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Change plan */}
      <section aria-labelledby="change-h" className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
        <h2 id="change-h" className="text-xl font-semibold text-navy">Change membership</h2>
        <p className="mt-1 text-[15px] text-muted">Upgrades apply straight away (you pay the prorated difference). Downgrades apply from your next billing date.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {plans.map((p) => {
            const current = p.id === m.planId;
            const up = p.priceCents > plan.priceCents;
            return (
              <li key={p.id} className={clsx("flex flex-col rounded-xl p-5", current ? "bg-navy text-white" : "ring-1 ring-navy/10")}>
                <span className="display text-3xl">{p.name}</span>
                <span className={clsx("text-sm", current ? "text-white/70" : "text-muted")}>{formatPrice(p.priceCents)} / month</span>
                <div className="mt-5">
                  {current ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange"><Check className="h-4 w-4" aria-hidden /> Current plan</span>
                  ) : up ? (
                    <Link href={`/membership/checkout?plan=${p.id}`} className={buttonClass("primary", "md", "w-full")}>
                      <ArrowUpRight className="h-4 w-4" aria-hidden /> Upgrade
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled={m.pendingPlanId === p.id}
                      onClick={() => setModal({ kind: "downgrade", planId: p.id })}
                      className={buttonClass("ghost", "md", "w-full")}
                    >
                      <ArrowDownRight className="h-4 w-4" aria-hidden /> {m.pendingPlanId === p.id ? "Scheduled" : "Switch"}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <PaymentHistory payments={payments} />

      {m.status === "active" && (
        <section aria-labelledby="cancel-h" className="rounded-[var(--radius-card)] border border-dashed border-navy/20 p-7">
          <h2 id="cancel-h" className="text-xl font-semibold text-navy">Cancel membership</h2>
          <p className="mt-1 max-w-2xl text-[15px] text-muted">
            You can cancel any time. You&apos;ll keep access until {ends}, and there&apos;s no cancellation fee.
          </p>
          <button type="button" onClick={() => setModal({ kind: "cancel" })} className="mt-5 inline-flex h-12 items-center rounded-full border border-danger/40 px-6 text-[15px] font-semibold text-danger transition hover:bg-danger hover:text-white">
            Cancel Membership
          </button>
        </section>
      )}

      <Modal
        open={modal?.kind === "cancel"}
        onClose={() => setModal(null)}
        title="Cancel membership?"
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className={buttonClass("ghost", "md")}>Keep Membership</button>
            <button
              type="button"
              onClick={() => {
                cancelMembership(user.id);
                setModal(null);
                setNotice(`Your membership has been cancelled. You have access until ${ends}.`);
              }}
              className="inline-flex h-11 items-center justify-center rounded-full bg-danger px-5 text-sm font-semibold text-white hover:bg-[#b91c1c]"
            >
              Yes, Cancel
            </button>
          </>
        }
      >
        <p>
          Your {plan.name} membership will end on <strong>{ends}</strong>. You&apos;ll keep full access until then, and you won&apos;t be charged
          again. You can change your mind any time before that date.
        </p>
      </Modal>

      <Modal
        open={modal?.kind === "downgrade"}
        onClose={() => setModal(null)}
        title={modal?.kind === "downgrade" ? `Switch to ${planById(modal.planId).name}?` : ""}
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className={buttonClass("ghost", "md")}>Keep {plan.name}</button>
            <button
              type="button"
              onClick={() => {
                if (modal?.kind !== "downgrade") return;
                scheduleDowngrade(user.id, modal.planId);
                setNotice(`Your switch to ${planById(modal.planId).name} is scheduled for ${ends}.`);
                setModal(null);
              }}
              className={buttonClass("dark", "md")}
            >
              Confirm Switch
            </button>
          </>
        }
      >
        {modal?.kind === "downgrade" && (
          <p>
            You&apos;ll keep your {plan.name} benefits until <strong>{ends}</strong>. After that your plan becomes{" "}
            {planById(modal.planId).name} at {formatPrice(planById(modal.planId).priceCents)} / month. Nothing to pay today.
          </p>
        )}
      </Modal>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold text-navy">{value}</dd>
    </div>
  );
}

function PaymentHistory({ payments }: { payments: Payment[] }) {
  return (
    <section aria-labelledby="pay-h" className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="pay-h" className="text-xl font-semibold text-navy">Test payment history</h2>
        <p className="text-sm text-muted">Simulated payments. No real charges.</p>
      </div>
      {payments.length === 0 ? (
        <p className="mt-5 text-[15px] text-muted">No payments yet.</p>
      ) : (
        <>
          <table className="mt-5 hidden w-full text-left text-[15px] md:table">
            <thead className="border-b border-navy/10 text-sm text-muted">
              <tr>
                <th scope="col" className="py-3 pr-4 font-medium">Date</th>
                <th scope="col" className="py-3 pr-4 font-medium">Description</th>
                <th scope="col" className="py-3 pr-4 font-medium">Card</th>
                <th scope="col" className="py-3 pr-4 font-medium">Status</th>
                <th scope="col" className="py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/10">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="whitespace-nowrap py-3.5 pr-4 text-charcoal">{formatDate(p.createdAt)}</td>
                  <td className="py-3.5 pr-4 text-navy">
                    {p.description}
                    <span className="block font-mono text-xs text-muted">{p.id}</span>
                  </td>
                  <td className="whitespace-nowrap py-3.5 pr-4 text-charcoal">•••• {p.cardLast4}</td>
                  <td className="py-3.5 pr-4">
                    <span className={clsx("rounded-full px-2.5 py-1 text-xs font-bold", statusStyle[p.status])}>{statusLabel[p.status]}</span>
                  </td>
                  <td className="whitespace-nowrap py-3.5 text-right font-semibold text-navy">{formatPrice(p.amountCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-5 divide-y divide-navy/10 md:hidden">
            {payments.map((p) => (
              <li key={p.id} className="flex items-start justify-between gap-4 py-3.5">
                <div>
                  <p className="font-medium text-navy">{p.description}</p>
                  <p className="text-sm text-muted">{formatDate(p.createdAt)} · •••• {p.cardLast4}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-navy">{formatPrice(p.amountCents)}</p>
                  <span className={clsx("mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold", statusStyle[p.status])}>{statusLabel[p.status]}</span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
