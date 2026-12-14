import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonClass } from "./Button";

/** Orange closing conversion band used at the bottom of pages. */
export function CtaBand({
  title = "Your strongest chapter",
  accent = "starts here.",
  body = "Pick a plan, book your first class and meet the people who'll help you get there.",
  primary = { label: "Join Iron Harbor Fitness", href: "/membership" },
  secondary = { label: "Explore Memberships", href: "/membership#compare" },
}: {
  title?: string;
  accent?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section aria-labelledby="cta-title" className="grain relative isolate overflow-hidden bg-orange-500 text-navy">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-30%] h-[140%] w-[60%] rounded-full bg-[radial-gradient(closest-side,#ffb27a,transparent)] blur-2xl" />
        <div className="streaks absolute inset-0 opacity-40 mix-blend-overlay" />
      </div>
      <div className="container-x grid items-end gap-10 py-24 sm:py-32 lg:grid-cols-12">
        <h2 id="cta-title" className="display text-[clamp(56px,8.5vw,136px)] lg:col-span-7">
          {title} <span className="italic text-white [text-shadow:0_2px_30px_rgba(11,23,40,.25)]">{accent}</span>
        </h2>
        <div className="lg:col-span-5 lg:pb-4 xl:pl-10">
          <p className="text-lg font-medium leading-relaxed text-navy">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={primary.href} className={buttonClass("dark", "lg")}>
              {primary.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="inline-flex h-14 items-center rounded-full border border-navy/25 px-6 text-[15px] font-semibold transition hover:bg-navy/10">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
