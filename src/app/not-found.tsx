import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false } };

const links = [
  { label: "Classes", href: "/classes" },
  { label: "Membership", href: "/membership" },
  { label: "Trainers", href: "/trainers" },
  { label: "About", href: "/about" },
];

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="absolute -right-40 top-10 -z-10 h-[560px] w-[760px] rounded-full bg-orange/25 blur-3xl" />
      <svg aria-hidden viewBox="0 0 600 260" className="pointer-events-none absolute -bottom-6 right-0 -z-10 w-[70vw] select-none">
        <text x="600" y="250" textAnchor="end" className="font-display" fontSize="330" fontWeight="800" fill="rgba(255,255,255,0.04)">404</text>
      </svg>
      <div className="container-x py-36">
        <p className="eyebrow flex items-center gap-2 text-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden /> Error 404
        </p>
        <h1 className="display mt-5 text-[clamp(56px,9vw,136px)]">
          This page <span className="text-orange">isn&apos;t here.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
          The link may be out of date, or the page is still being built in this preview. Here are some good places to
          keep going.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg" arrow>Back to Home</ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">Contact Us</ButtonLink>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex items-center gap-1 font-medium text-white/80 hover:text-orange">
                {l.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
