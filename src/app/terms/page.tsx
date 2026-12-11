import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "The terms that apply when you use the Iron Harbor Fitness website, memberships, class bookings and shop." };

export default function TermsPage() {
  return (
    <LegalPage
      name="Terms & Conditions"
      title="Terms &"
      accent="conditions."
      intro="The rules for using our website, memberships, class bookings and online shop."
      related={[
        { label: "Membership Policy", href: "/membership-policy" },
        { label: "Cancellation & Pickup Policy", href: "/cancellation-policy" },
        { label: "Privacy Policy", href: "/privacy" },
      ]}
      sections={[
        {
          id: "about",
          title: "About these terms",
          body: (
            <p>
              These terms apply to your use of the {site.name} website and the services you buy through it. By creating an account, buying a membership,
              booking a class or placing an order, you agree to these terms.
            </p>
          ),
        },
        {
          id: "accounts",
          title: "Your account",
          body: (
            <ul>
              <li>You must give accurate details and keep them up to date.</li>
              <li>Keep your password private. You&apos;re responsible for activity on your account.</li>
              <li>You must be [minimum age to be confirmed] or older to hold an account and membership.</li>
            </ul>
          ),
        },
        {
          id: "memberships",
          title: "Memberships",
          body: (
            <p>
              Memberships are billed monthly and continue until cancelled. Plan benefits, changes and cancellations are explained in our{" "}
              <Link href="/membership-policy">Membership Policy</Link>.
            </p>
          ),
        },
        {
          id: "classes",
          title: "Class bookings",
          body: (
            <p>
              Booking a class reserves a spot for you. Spaces are limited and first come, first served. Please cancel if you can&apos;t attend so the spot
              can go to someone else. See the <Link href="/cancellation-policy">Cancellation &amp; Pickup Policy</Link>.
            </p>
          ),
        },
        {
          id: "shop",
          title: "Shop orders",
          body: (
            <ul>
              <li>All orders are for pickup at the gym. We don&apos;t offer shipping or home delivery.</li>
              <li>Prices are shown in US dollars and include the member discount where eligible. Sales tax is added at checkout.</li>
              <li>We may cancel an order if an item becomes unavailable, and refund you in full.</li>
            </ul>
          ),
        },
        {
          id: "payments",
          title: "Payments",
          body: (
            <p>
              <strong>On this preview website all payments are in test mode and no money is taken.</strong> On the live website, payments will be
              processed securely by [payment provider to be confirmed]. We never store full card numbers.
            </p>
          ),
        },
        {
          id: "health",
          title: "Health and safety",
          body: (
            <p>
              Exercise carries some risk. Check with a medical professional before starting a new programme if you have any health concerns, follow
              coaches&apos; instructions and use equipment as intended. [Liability wording to be confirmed by legal advisers.]
            </p>
          ),
        },
        {
          id: "conduct",
          title: "Code of conduct",
          body: <p>We expect everyone to treat members and staff with respect. We may suspend or end memberships for serious or repeated misconduct.</p>,
        },
        {
          id: "law",
          title: "Changes and governing law",
          body: <p>We may update these terms and will post changes here. These terms are governed by the laws of [jurisdiction to be confirmed].</p>,
        },
      ]}
    />
  );
}
