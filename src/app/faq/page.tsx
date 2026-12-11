import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { faqGroups } from "@/config/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about joining Iron Harbor Fitness, memberships and billing, class booking, shop pickup and your account.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="Help centre"
        title="Good"
        accent="questions."
        intro="Quick answers about joining, memberships, classes, the shop and your account."
      />
      <section className="bg-off-white py-14 sm:py-20">
        <div className="container-x">
          <FaqBrowser />
        </div>
      </section>
      <CtaBand
        title="Still have"
        accent="questions?"
        body="Our team is happy to help with anything not covered here."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "View Memberships", href: "/membership" }}
      />
    </>
  );
}
