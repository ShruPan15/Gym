import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Visit, call or message Iron Harbor Fitness. Opening hours, location and contact form.",
};

const details = [
  { icon: MapPin, label: "Visit", value: site.contact.address },
  { icon: Phone, label: "Call", value: site.contact.phone },
  { icon: Mail, label: "Email", value: site.contact.email },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact us"
        title="Get in"
        accent="touch."
        intro="Questions about memberships, classes or an order? Drop in, call or send us a message."
        image="/images/membership-hero.webp"
        imagePosition="65% 50%"
      />

      <section className="bg-off-white py-14 sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="space-y-6 lg:col-span-5">
            <ul className="grid gap-3">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-navy/[0.06]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy text-orange"><d.icon className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-muted">{d.label}</p>
                    <p className="mt-0.5 font-semibold text-navy [overflow-wrap:anywhere]">{d.value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06]">
              <h2 className="flex items-center gap-2 font-semibold text-navy"><Clock className="h-5 w-5 text-orange-600" aria-hidden /> Opening hours</h2>
              <dl className="mt-4 divide-y divide-navy/10 text-[15px]">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-charcoal">{h.days}</dt>
                    <dd className="font-semibold text-navy">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map placeholder until the address is confirmed */}
            <figure className="grain relative overflow-hidden rounded-[var(--radius-card)] bg-navy">
              <svg viewBox="0 0 400 240" className="block h-auto w-full" role="img" aria-label="Map placeholder. The location map will appear once the gym address is confirmed.">
                <defs>
                  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="240" fill="url(#grid)" />
                <path d="M-10 170 C80 150 140 190 220 150 S340 90 410 110" stroke="rgba(255,255,255,.18)" strokeWidth="14" fill="none" />
                <path d="M120 -10 L150 250" stroke="rgba(255,255,255,.14)" strokeWidth="10" />
                <path d="M290 -10 L250 250" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
                <path d="M-10 70 L410 50" stroke="rgba(255,255,255,.08)" strokeWidth="6" />
                <g transform="translate(205 118)">
                  <circle r="34" fill="rgba(255,107,0,.18)" />
                  <path d="M0 -26c-10 0-18 8-18 18 0 13 18 30 18 30s18-17 18-30c0-10-8-18-18-18z" fill="#FF6B00" />
                  <circle cy="-8" r="6.5" fill="#0B1728" />
                </g>
              </svg>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 to-transparent p-5 text-sm text-white/80">
                Map placeholder. The location map will be added once the address is confirmed.
              </figcaption>
            </figure>
          </div>

          <div className="order-first rounded-[20px] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-10 lg:order-none lg:col-span-7">
            <ContactForm />
          </div>
        </div>
        <p className="container-x mt-8 text-sm text-muted">
          Looking for a quick answer? Try our <Link href="/faq" className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">FAQ</Link>.
        </p>
      </section>
    </>
  );
}
