"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MembershipCard } from "@/components/membership/MembershipCard";
import { Stepper } from "@/components/membership/Stepper";
import { buttonClass } from "@/components/ui/Button";
import { formatPrice, planById } from "@/config/plans";
import { useAuth } from "@/lib/auth/AuthProvider";
import { formatDate } from "@/lib/membership/service";
import { useBilling } from "@/lib/membership/useBilling";

export function Confirmation() {
  const id = useSearchParams().get("payment");
  const { user } = useAuth();
  const { ready, membership, payments } = useBilling();
  useEffect(() => window.scrollTo(0, 0), []);
  if (!ready || !user) return null;

  const payment = payments.find((p) => p.id === id && p.status === "succeeded" && p.type === "membership");

  if (!payment || !payment.planId || !membership) {
    return (
      <section className="grid min-h-[100svh] place-items-center bg-navy-950 px-5 pt-24 text-white">
        <div className="max-w-lg text-center">
          <h1 className="display text-6xl">Confirmation not found.</h1>
          <p className="mt-4 text-white/70">We couldn&apos;t find that payment on your account. Your membership details are always available in your dashboard.</p>
          <Link href="/dashboard/membership" className={buttonClass("primary", "lg", "mt-8")}>Go to My Membership</Link>
        </div>
      </section>
    );
  }

  const plan = planById(payment.planId);
  const isUpgrade = payment.description.startsWith("Upgrade");
  const name = `${user.firstName} ${user.lastName}`;

  return (
    <div className="bg-off-white">
      <section className="grain relative overflow-hidden bg-navy-950 pb-16 pt-28 text-white sm:pt-32">
        <div aria-hidden className="absolute -right-40 -top-20 h-[460px] w-[680px] rounded-full bg-orange/25 blur-3xl" />
        <div className="container-x relative">
          <Stepper current={5} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6" role="status">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#3ddc84]/15 px-3 py-1.5 text-sm font-semibold text-[#7cf0b0]">
                <CheckCircle2 className="h-4 w-4" aria-hidden /> Test payment successful
              </p>
              <h1 className="display mt-5 text-[clamp(48px,7vw,104px)]">
                {isUpgrade ? "You're now" : "Welcome to"} <span className="text-orange">{isUpgrade ? `${plan.name}.` : "Iron Harbor."}</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-white/75">
                {isUpgrade
                  ? `Your ${plan.name} benefits are active now, ${user.firstName}.`
                  : `Your ${plan.name} membership is active, ${user.firstName}. Time to book your first class.`}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/dashboard" className={buttonClass("primary", "lg")}>
                  View Dashboard <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/classes" className={buttonClass("secondary", "lg")}>Explore Classes</Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <MembershipCard membership={membership} name={name} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-6 py-12 sm:py-16 lg:grid-cols-2" aria-label="Membership and payment details">
        <div className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
          <h2 className="text-xl font-semibold text-navy">Membership details</h2>
          <dl className="mt-5 divide-y divide-navy/10 text-[15px]">
            <Row label="Membership" value={plan.name} />
            <Row label="Membership ID" value={membership.memberId} mono />
            <Row label="Start date" value={formatDate(membership.startDate)} />
            <Row label="Monthly cost" value={`${formatPrice(plan.priceCents)} / month`} />
            <Row label="Next billing date" value={`${formatDate(membership.nextBillingDate)} (simulated)`} />
          </dl>
        </div>
        <div className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-navy/[0.06]">
          <h2 className="text-xl font-semibold text-navy">Payment</h2>
          <dl className="mt-5 divide-y divide-navy/10 text-[15px]">
            <Row label="Description" value={payment.description} />
            <Row label="Paid today" value={formatPrice(payment.amountCents)} />
            <Row label="Card" value={`${payment.cardBrand} •••• ${payment.cardLast4} (test)`} />
            <Row label="Reference" value={payment.id} mono />
            <Row label="Status" value="Succeeded (test mode, no real charge)" />
          </dl>
        </div>
      </section>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 first:pt-0 last:pb-0">
      <dt className="text-muted">{label}</dt>
      <dd className={mono ? "break-all font-mono text-sm font-semibold text-navy" : "font-medium text-navy"}>{value}</dd>
    </div>
  );
}
