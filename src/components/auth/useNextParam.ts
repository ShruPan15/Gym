"use client";

import { useSearchParams } from "next/navigation";
import { safeNext } from "@/lib/auth/validation";
import { planById, type PlanId } from "@/config/plans";

/** Reads ?next= safely and describes the action the visitor was in the middle of. */
export function useNextParam() {
  const params = useSearchParams();
  const raw = params.get("next");
  const next = safeNext(raw);
  let intent: string | null = null;
  if (raw) {
    const url = new URL(next, "https://x.invalid");
    const plan = url.searchParams.get("plan") as PlanId | null;
    if (url.pathname.startsWith("/membership/checkout") && plan && ["basic", "plus", "elite"].includes(plan)) {
      intent = `You'll continue to checkout for the ${planById(plan).name} membership.`;
    } else if (url.pathname.startsWith("/schedule")) intent = "You'll go straight back to booking your class.";
    else if (url.pathname.startsWith("/cart") || url.pathname.startsWith("/checkout")) intent = "Your cart is saved and will be waiting for you.";
  }
  const withNext = (path: string) => (raw ? `${path}?next=${encodeURIComponent(next)}` : path);
  return { next, intent, withNext, params };
}
