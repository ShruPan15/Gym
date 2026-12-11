import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { shopSettings } from "@/config/products";
import { pickupWindows } from "@/lib/shop/orders";

export const metadata: Metadata = { title: "Cancellation & Pickup Policy", description: "How class booking cancellations and shop order pickup work at Iron Harbor Fitness." };

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      name="Cancellation & Pickup Policy"
      title="Cancellation &"
      accent="pickup."
      intro="How to cancel class bookings and shop orders, and how collecting your order works."
      related={[
        { label: "View the class schedule", href: "/schedule" },
        { label: "Shop", href: "/shop" },
        { label: "Membership Policy", href: "/membership-policy" },
      ]}
      sections={[
        {
          id: "class-cancellations",
          title: "Cancelling a class booking",
          body: (
            <ul>
              <li>You can cancel a booking any time before the class starts, from <Link href="/dashboard/bookings">My Bookings</Link> or the schedule.</li>
              <li>Your spot is released straight away so another member can book it.</li>
              <li>Classes that are included in your membership can be rebooked at no cost.</li>
              <li>Pay-per-class (drop-in) payments aren&apos;t refunded in this preview. [Refund rules for the live site to be confirmed.]</li>
              <li>[Late cancellation and no-show rules to be confirmed by Iron Harbor Fitness.]</li>
            </ul>
          ),
        },
        {
          id: "gym-cancellations",
          title: "If we cancel a class",
          body: <p>If we have to cancel a class, we&apos;ll let you know as soon as possible and any drop-in payment will be refunded in full. [Notification method to be confirmed.]</p>,
        },
        {
          id: "order-cancellations",
          title: "Cancelling a shop order",
          body: (
            <ul>
              <li>You can cancel an order from <Link href="/dashboard/orders">My Orders</Link> until it&apos;s ready for pickup.</li>
              <li>Cancelled orders are refunded in full to the card you paid with. (On this preview, payments are in test mode.)</li>
              <li>Once an order is ready for pickup, please speak to the front desk about any changes.</li>
            </ul>
          ),
        },
        {
          id: "pickup",
          title: "Collecting your order",
          body: (
            <ul>
              <li>All orders are collected at the Iron Harbor Fitness front desk. We don&apos;t ship or deliver.</li>
              <li>Orders are usually ready about {shopSettings.readyAfterMinutes / 60} hours after you place them, or from the start of the pickup window you choose.</li>
              <li>Pickup windows: {pickupWindows.map((w) => `${w.label.toLowerCase()} (${w.range})`).join(", ")}. [To be aligned with confirmed opening hours.]</li>
              <li>Bring your order number. We may ask for photo ID.</li>
              <li>Protein shakes are blended fresh when you collect them.</li>
            </ul>
          ),
        },
        {
          id: "uncollected",
          title: "Uncollected orders",
          body: <p>We hold orders for {shopSettings.holdDays} days after they&apos;re ready. [What happens to uncollected orders and any refund to be confirmed.]</p>,
        },
        {
          id: "returns",
          title: "Returns and exchanges",
          body: (
            <p>
              Apparel and gloves can be exchanged for another size at pickup, subject to stock. Fresh food and drink can&apos;t be returned. [Full returns
              policy to be confirmed.]
            </p>
          ),
        },
      ]}
    />
  );
}
