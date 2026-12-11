import type { Metadata } from "next";
import { BadgePercent, Clock, Store } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { shopSettings } from "@/config/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Protein shakes, shaker bottles, apparel and gym accessories. Order online and collect at Iron Harbor Fitness.",
};

const perks = [
  { icon: Store, title: "Pickup at the gym", body: "No shipping. Collect your order at the front desk." },
  { icon: Clock, title: `Ready in about ${shopSettings.readyAfterMinutes / 60} hours`, body: "Choose a pickup day and time window at checkout." },
  { icon: BadgePercent, title: "Member discounts", body: "Plus members save 10%, Elite 15% on eligible items." },
];

export default function ShopPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        eyebrow="Iron Harbor shop"
        title="Fuel your"
        accent="fitness."
        intro="Fresh shakes from the recovery bar, training gear and the essentials. Order online, pick up at the gym."
        image="/images/facility-bar.webp"
      />
      <section aria-label="How ordering works" className="border-b border-navy/10 bg-white">
        <ul className="container-x grid divide-y divide-navy/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {perks.map((p) => (
            <li key={p.title} className="flex gap-4 py-7 md:px-8 md:first:pl-0 md:last:pr-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-50 text-orange-600">
                <p.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-semibold text-navy">{p.title}</h2>
                <p className="mt-1 text-sm text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Products" className="bg-off-white py-14 sm:py-20">
        <div className="container-x">
          <ShopCatalog />
          <p className="mt-10 text-sm text-muted">Sample products and prices for demonstration. Stock levels are simulated.</p>
        </div>
      </section>
    </>
  );
}
