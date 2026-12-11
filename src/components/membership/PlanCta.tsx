"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { formatPrice, planById, type PlanId } from "@/config/plans";
import { useBilling } from "@/lib/membership/useBilling";

/** Plan card button that knows the member's current plan. */
export function PlanCta({ planId, hot, onDark = hot, className = "relative mt-10 w-full", size = "lg" }: { planId: PlanId; hot: boolean; onDark?: boolean; className?: string; size?: "md" | "lg" }) {
  const { membership } = useBilling();
  const p = planById(planId);
  if (membership?.planId === planId) {
    return (
      <Link href="/dashboard/membership" className={buttonClass(onDark ? "secondary" : "ghost", size, className)}>
        Your Current Plan
      </Link>
    );
  }
  const verb = membership ? (p.priceCents > planById(membership.planId).priceCents ? "Upgrade to" : "Switch to") : "Choose";
  return (
    <Link
      href={`/membership/checkout?plan=${p.id}`}
      className={buttonClass(hot ? "primary" : "ghost", size, className)}
      aria-label={`${verb} ${p.name} membership, ${formatPrice(p.priceCents)} per month`}
    >
      {verb} {p.name}
    </Link>
  );
}
