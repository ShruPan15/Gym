import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Iron Harbor Fitness collects, uses and protects your personal information." };

export default function PrivacyPage() {
  return (
    <LegalPage
      name="Privacy Policy"
      title="Privacy"
      accent="policy."
      intro="How we collect, use and protect your personal information when you use our website and services."
      related={[
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Membership Policy", href: "/membership-policy" },
        { label: "Contact us", href: "/contact" },
      ]}
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <p>
              {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates this website and the gym at {site.contact.address}. You can contact us about
              privacy at {site.contact.email}. [Registered business name and data protection contact to be confirmed.]
            </p>
          ),
        },
        {
          id: "what-we-collect",
          title: "Information we collect",
          body: (
            <>
              <p>We only collect what we need to run your membership, bookings and orders:</p>
              <ul>
                <li><strong>Account details:</strong> first and last name, email address, phone number and your password (stored only as a one-way hash).</li>
                <li><strong>Membership details:</strong> your plan, start date, billing dates and membership ID.</li>
                <li><strong>Bookings:</strong> the classes you book or cancel.</li>
                <li><strong>Orders:</strong> products ordered, pickup day and time, and order status.</li>
                <li><strong>Payments:</strong> a payment reference, amount, status and the last four digits of the card. We never store full card numbers or security codes.</li>
                <li><strong>Messages:</strong> anything you send us through the contact form.</li>
                <li><strong>Preferences:</strong> your notification settings.</li>
              </ul>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use your information",
          body: (
            <ul>
              <li>To create and manage your account and membership.</li>
              <li>To reserve class spots and manage capacity.</li>
              <li>To prepare your shop orders for pickup and contact you about them.</li>
              <li>To send the notifications you&apos;ve chosen, such as class reminders and order updates.</li>
              <li>To answer your questions and improve our services.</li>
              <li>To meet legal and accounting obligations.</li>
            </ul>
          ),
        },
        {
          id: "preview",
          title: "This website preview",
          body: (
            <>
              <p>
                <strong>The current website is a demonstration.</strong> Accounts, memberships, bookings and orders you create are stored only in
                your own web browser (local storage) on your device. They are not sent to us or to any server, and you can clear them at any time by
                clearing your browser&apos;s site data.
              </p>
              <p>All payments run in test mode. Only published test card numbers are accepted and no real payment information is collected.</p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Sharing your information",
          body: (
            <p>
              We don&apos;t sell your personal information. We share it only with service providers who help us run the gym and website, such as payment
              processing and hosting [providers to be confirmed], and only as needed for those services, or when required by law.
            </p>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and local storage",
          body: (
            <p>
              We use your browser&apos;s storage to keep you signed in, remember your cart and save your preferences. We don&apos;t use advertising
              cookies. [Analytics tools, if any, to be confirmed.]
            </p>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: <p>We keep your information while your account is active and for [retention period to be confirmed] afterwards, unless the law requires longer.</p>,
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <>
              <p>
                You can view and update your details at any time in <Link href="/dashboard/profile">Profile &amp; Settings</Link>. You can also ask us to
                provide a copy of your information, correct it or delete it by contacting {site.contact.email}.
              </p>
              <p>[Rights under applicable local privacy law to be confirmed.]</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: <p>We may update this policy from time to time. We&apos;ll post the new version here with its effective date.</p>,
        },
      ]}
    />
  );
}
