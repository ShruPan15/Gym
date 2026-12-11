import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { formatPrice, plans } from "@/config/plans";
import { bookingRules } from "@/config/schedule";

export const metadata: Metadata = { title: "Membership Policy", description: "Iron Harbor Fitness membership plans, billing, changes and cancellation." };

export default function MembershipPolicyPage() {
  return (
    <LegalPage
      name="Membership Policy"
      title="Membership"
      accent="policy."
      intro="Everything you need to know about plans, billing, changing your plan and cancelling."
      related={[
        { label: "Compare memberships", href: "/membership#compare" },
        { label: "Cancellation & Pickup Policy", href: "/cancellation-policy" },
        { label: "Terms & Conditions", href: "/terms" },
      ]}
      sections={[
        {
          id: "plans",
          title: "Plans and prices",
          body: (
            <>
              <ul>
                {plans.map((p) => (
                  <li key={p.id}>
                    <strong>{p.name}: {formatPrice(p.priceCents)} per month.</strong> {p.pitch}
                  </li>
                ))}
              </ul>
              <p>Prices are confirmed. Plan benefits shown on the <Link href="/membership">Membership</Link> page are proposed and may change before launch.</p>
            </>
          ),
        },
        {
          id: "billing",
          title: "Billing",
          body: (
            <ul>
              <li>Memberships are billed monthly, starting on the day you join.</li>
              <li>There are no initiation fees and no annual contracts.</li>
              <li>Your next billing date is shown in your dashboard under My Membership.</li>
              <li><strong>Preview website:</strong> payments are in test mode and nothing is charged automatically. Billing dates are shown for demonstration only.</li>
            </ul>
          ),
        },
        {
          id: "classes",
          title: "Classes included",
          body: (
            <ul>
              <li><strong>Basic:</strong> group classes are available to book per class.</li>
              <li><strong>Plus:</strong> standard classes are included; premium classes (Pilates, Boxing &amp; Conditioning) are available per class.</li>
              <li><strong>Elite:</strong> all classes are included, with priority booking up to {bookingRules.windowDays.elite} days ahead (other plans: {bookingRules.windowDays.plus} days).</li>
              <li>Per-class prices: {formatPrice(bookingRules.dropInCents.standard)} for standard and {formatPrice(bookingRules.dropInCents.premium)} for premium classes.</li>
            </ul>
          ),
        },
        {
          id: "changes",
          title: "Changing your plan",
          body: (
            <ul>
              <li><strong>Upgrades</strong> apply immediately. You pay the difference in price for the days left in your current billing period.</li>
              <li><strong>Downgrades</strong> apply from your next billing date, so you keep your current benefits until then. You can undo a scheduled downgrade at any time before it applies.</li>
            </ul>
          ),
        },
        {
          id: "cancel",
          title: "Cancelling",
          body: (
            <ul>
              <li>You can cancel online at any time from My Membership in your dashboard.</li>
              <li>Your access continues until the end of the period you&apos;ve already paid for. You won&apos;t be charged again.</li>
              <li>There&apos;s no cancellation fee. You can change your mind and keep your membership any time before it ends.</li>
            </ul>
          ),
        },
        {
          id: "access",
          title: "Gym access and guests",
          body: (
            <p>
              Members can use the gym during standard opening hours. [Guest passes, membership freezes and access rules to be confirmed by Iron Harbor
              Fitness.] Your digital membership card in the dashboard is for reference and isn&apos;t an access pass.
            </p>
          ),
        },
      ]}
    />
  );
}
