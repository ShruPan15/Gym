import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, CreditCard, FlaskConical, RefreshCw } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Comparison } from "@/components/membership/Comparison";
import { JoinBar } from "@/components/membership/JoinBar";
import { PlanCards } from "@/components/membership/PlanCards";
import { billingNotes, formatPrice, membershipFaqs, plans } from "@/config/data";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: `Iron Harbor Fitness memberships: Basic ${formatPrice(plans[0].priceCents)}, Plus ${formatPrice(plans[1].priceCents)} and Elite ${formatPrice(plans[2].priceCents)} per month.`,
};

const billingIcons = [CreditCard, RefreshCw, CalendarClock, FlaskConical];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Membership" }]}
        eyebrow="Membership plans"
        title="Your fitness."
        accent="Your pace."
        intro="Three simple monthly plans. Start where you are, and switch as your training grows."
        image="/images/membership-hero.webp"
        imagePosition="65% 50%"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#plans" size="lg" arrow>Choose a Plan</ButtonLink>
          <ButtonLink href="#compare" size="lg" variant="secondary">Compare Features</ButtonLink>
        </div>
      </PageHero>

      {/* Plans */}
      <section id="plans" aria-labelledby="plans-title" className="scroll-mt-20 bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Pick your plan"
            title={<span id="plans-title">Simple monthly</span>}
            accent="pricing."
            intro="Every plan includes full gym access and your own member dashboard."
          />
          <PlanCards className="mt-16" showIdealFor />
          <p className="mt-12 text-center text-sm text-muted">
            Monthly prices are confirmed. Benefits shown are proposed and subject to confirmation.
          </p>
        </div>
      </section>

      {/* Billing info */}
      <section aria-labelledby="billing-title" className="bg-navy py-20 text-white sm:py-24">
        <div className="container-x">
          <h2 id="billing-title" className="display text-4xl sm:text-5xl">
            Clear billing. <span className="text-orange">No surprises.</span>
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {billingNotes.map((b, i) => {
              const Icon = billingIcons[i];
              return (
                <li key={b.title} className="bg-navy p-7">
                  <Icon className="h-6 w-6 text-orange" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-6 font-semibold">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{b.body}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-white/50">
            Demonstration rules for this preview. Final terms will be set out in the{" "}
            <Link href="/membership-policy" className="underline underline-offset-4 hover:text-white">Membership Policy</Link>.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" aria-labelledby="compare-title" className="scroll-mt-20 bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Compare plans" title={<span id="compare-title">Every feature,</span>} accent="side by side." />
          <div className="mt-14">
            <Comparison />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-off-white py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Membership FAQs" title={<span id="faq-title">Good</span>} accent="questions." />
            <p className="mt-6 text-muted">Can&apos;t find what you need?</p>
            <ButtonLink href="/contact" variant="ghost" arrow className="mt-4">Contact Us</ButtonLink>
          </div>
          <Faq items={membershipFaqs} className="lg:col-span-8" />
        </div>
      </section>

      <CtaBand
        title="Start today."
        accent="Get stronger."
        body="Choose your plan, complete a quick test checkout and your membership is ready in your dashboard."
        primary={{ label: "Choose Plus", href: "/membership/checkout?plan=plus" }}
        secondary={{ label: "Compare Plans", href: "#compare" }}
      />
      <JoinBar />
    </>
  );
}
