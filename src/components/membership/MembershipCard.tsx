import clsx from "clsx";
import { LogoMark } from "@/components/ui/Logo";
import { planById } from "@/config/plans";
import type { Membership } from "@/lib/membership/types";
import { formatDate } from "@/lib/membership/service";

/** Branded digital membership card. Not a gym access credential (no QR code by design). */
export function MembershipCard({ membership: m, name, className }: { membership: Membership; name: string; className?: string }) {
  const plan = planById(m.planId);
  const elite = m.planId === "elite";
  return (
    <div
      className={clsx(
        "grain relative isolate min-h-[230px] w-full max-w-[440px] sm:aspect-[1.586] sm:min-h-0 overflow-hidden rounded-[22px] p-6 text-white shadow-[0_30px_60px_-25px_rgba(0,0,0,.7)] ring-1 ring-white/10 sm:p-7",
        elite ? "bg-[linear-gradient(135deg,#1c3352,#060e1a_60%)]" : "bg-[linear-gradient(135deg,#14263d,#0b1728)]",
        className,
      )}
      aria-label={`${plan.name} membership card for ${name}`}
      role="img"
    >
      <div aria-hidden className={clsx("absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full blur-3xl", m.planId === "basic" ? "bg-white/10" : "bg-orange/45")} />
      <div aria-hidden className="streaks absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(120deg,transparent_40%,black)]" />
      <div className="flex h-full min-h-[182px] flex-col justify-between gap-5">
        <div className="flex items-start justify-between">
          <span className="flex items-center gap-2">
            <LogoMark className="h-6 w-[45px]" />
            <span className="font-display text-lg font-extrabold uppercase italic leading-none">Iron Harbor</span>
          </span>
          <span className={clsx("rounded-full px-2.5 py-1 text-[11px] font-bold", m.status === "active" ? "bg-[#3ddc84]/15 text-[#7cf0b0]" : "bg-orange/20 text-orange-300")}>
            {m.status === "active" ? "Active" : `Ends ${formatDate(m.nextBillingDate, { day: "numeric", month: "short" })}`}
          </span>
        </div>
        <div>
          <p className="display text-[40px] leading-none sm:text-5xl">
            {plan.name} <span className="text-orange">member</span>
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-3 text-[11px] text-white/55 sm:grid-cols-3">
          <div className="col-span-2 sm:col-span-1">
            <dt>Member</dt>
            <dd className="mt-0.5 truncate text-sm font-semibold text-white">{name}</dd>
          </div>
          <div>
            <dt>Member ID</dt>
            <dd className="mt-0.5 whitespace-nowrap font-mono text-[13px] font-semibold tracking-wide text-white">{m.memberId}</dd>
          </div>
          <div>
            <dt>Since</dt>
            <dd className="mt-0.5 text-sm font-semibold text-white">{formatDate(m.memberSince, { month: "short", year: "numeric" })}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
