import type { PlanId } from "@/config/plans";

export type MembershipStatus = "active" | "cancelling";

export interface Membership {
  id: string;
  /** Human-friendly member ID shown on the digital card. */
  memberId: string;
  planId: PlanId;
  status: MembershipStatus;
  startDate: string; // ISO — when this membership began
  periodStart: string; // ISO — current billing period
  nextBillingDate: string; // ISO — simulated, no real recurring billing
  /** Downgrade scheduled for the next billing date. */
  pendingPlanId?: PlanId;
  memberSince: string;
}

export type PaymentStatus = "succeeded" | "declined" | "failed";

export interface Payment {
  id: string; // test reference, e.g. pi_test_…
  type: "membership" | "drop-in";
  description: string;
  /** Set for membership payments. */
  planId?: PlanId;
  amountCents: number;
  status: PaymentStatus;
  cardBrand: string;
  cardLast4: string;
  failureReason?: string;
  createdAt: string;
}

export interface BillingRecord {
  membership: Membership | null;
  payments: Payment[];
}
