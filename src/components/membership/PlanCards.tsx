import Link from "next/link";
import clsx from "clsx";
import { Check, Sparkles } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { formatPrice, plans } from "@/config/data";

/** The three membership pricing cards. Plus is emphasised as best value. */
export function PlanCards({ className, showIdealFor = false }: { className?: string; showIdealFor?: boolean }) {
  return (
    <ul className={clsx("mx-auto grid max-w-6xl items-stretch gap-5 lg:grid-cols-3 lg:gap-0", className)}>
      {plans.map((p) => {
        const hot = !!p.recommended;
        return (
          <li
            key={p.id}
            className={clsx(
              "relative flex flex-col rounded-[var(--radius-card)] p-8 sm:p-10",
              hot
                ? "z-10 bg-navy text-white shadow-[0_40px_80px_-30px_rgba(11,23,40,.7)] lg:-my-6 lg:py-14"
                : "border border-navy/10 bg-white text-navy lg:first:rounded-r-none lg:first:border-r-0 lg:last:rounded-l-none lg:last:border-l-0",
            )}
          >
            {hot && (
              <>
                <div aria-hidden className="grain pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--radius-card)]">
                  <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-orange/40 blur-3xl" />
                </div>
                <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">
                  <Sparkles className="h-3 w-3" aria-hidden /> Best value
                </span>
              </>
            )}
            <div className="relative flex-1">
              <h3 className="display text-4xl">{p.name}</h3>
              <p className={clsx("mt-2 text-[15px]", hot ? "text-white/65" : "text-muted")}>{p.pitch}</p>
              <p className="mt-8 flex items-end gap-1.5">
                <span className="display text-[88px] leading-[0.8]">{formatPrice(p.priceCents)}</span>
                <span className={clsx("pb-1 text-sm", hot ? "text-white/60" : "text-muted")}>/ month</span>
              </p>
              {showIdealFor && (
                <p className={clsx("mt-6 rounded-lg px-3.5 py-2.5 text-sm", hot ? "bg-white/[0.07] text-white/80" : "bg-off-white text-charcoal/80")}>
                  <span className="font-semibold">Ideal if</span> {p.idealFor.charAt(0).toLowerCase() + p.idealFor.slice(1)}
                </p>
              )}
              <ul className={clsx("mt-8 space-y-3.5 border-t pt-8 text-[15px]", hot ? "border-white/15" : "border-navy/10")}>
                {p.benefits.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check className={clsx("mt-0.5 h-[18px] w-[18px] shrink-0", hot ? "text-orange" : "text-orange-600")} strokeWidth={2.5} aria-hidden />
                    <span className={hot ? "text-white/85" : "text-charcoal"}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/membership/checkout?plan=${p.id}`}
              className={buttonClass(hot ? "primary" : "ghost", "lg", "relative mt-10 w-full")}
              aria-label={`Choose ${p.name} membership, ${formatPrice(p.priceCents)} per month`}
            >
              Choose {p.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
