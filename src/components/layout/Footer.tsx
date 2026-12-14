import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { mainNav, site } from "@/config/site";
import { plans, formatPrice } from "@/config/data";

function SocialIcon({ label }: { label: string }) {
  // Simple monoline marks (lucide dropped brand icons).
  const paths: Record<string, React.ReactNode> = {
    Instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
    Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
    YouTube: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" />
      </>
    ),
    TikTok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.4 5 4.6" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[label]}
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="container-x grid gap-12 pb-10 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
            A welcoming, community-driven gym for every level. Strength is built through consistency,
            confidence and community.
          </p>
          <ul className="mt-8 flex gap-2">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={`${s.label} (link to be confirmed)`}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white/75 transition hover:border-orange hover:text-orange"
                >
                  <SocialIcon label={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
          <div>
            <h3 className="eyebrow text-white/60">Explore</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {mainNav.slice(1).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 transition hover:text-orange">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-white/60">Membership</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {plans.map((p) => (
                <li key={p.id}>
                  <Link href={`/membership?plan=${p.id}`} className="text-white/80 transition hover:text-orange">
                    {p.name} <span className="text-white/60">· {formatPrice(p.priceCents)}/mo</span>
                  </Link>
                </li>
              ))}
              <li><Link href="/faq" className="text-white/80 transition hover:text-orange">FAQ</Link></li>
              <li><Link href="/login" className="text-white/80 transition hover:text-orange">Member Login</Link></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="eyebrow text-white/60">Opening Hours</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {site.hours.map((h) => (
                <li key={h.days} className="flex flex-col">
                  <span className="text-white/80">{h.days}</span>
                  <span className="text-white/60">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-white/60">Visit</h3>
          <ul className="mt-5 space-y-4 text-[15px] text-white/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />{site.contact.address}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />{site.contact.phone}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />{site.contact.email}</li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />Details in [brackets] await confirmation</li>
          </ul>
        </div>
      </div>

      {/* Decorative wordmark drawn as SVG (not text), so it doesn't read as low-contrast content */}
      <svg aria-hidden viewBox="0 0 1000 170" className="pointer-events-none block w-full select-none" preserveAspectRatio="xMidYMax meet">
        <text x="500" y="160" textAnchor="middle" className="font-display" fontSize="210" fontWeight="800" fill="rgba(255,255,255,0.04)" style={{ textTransform: "uppercase", letterSpacing: "-0.01em" }}>
          IRON HARBOR
        </text>
      </svg>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Iron Harbor Fitness. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/membership-policy" className="hover:text-white">Membership Policy</Link></li>
            <li><Link href="/cancellation-policy" className="hover:text-white">Cancellation &amp; Pickup</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
