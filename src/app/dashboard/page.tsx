"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, CreditCard, ShoppingBag, UserRound } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { MembershipCard } from "@/components/membership/MembershipCard";
import { formatPrice, planById, plans } from "@/config/data";
import { useAuth } from "@/lib/auth/AuthProvider";
import { formatDate } from "@/lib/membership/service";
import { useBilling } from "@/lib/membership/useBilling";

const quickActions = [
  { label: "Book a Class", href: "/classes", icon: CalendarDays },
  { label: "Choose a Membership", href: "/membership", icon: CreditCard },
  { label: "Shop Products", href: "/#shop", icon: ShoppingBag },
  { label: "Edit Profile", href: "/dashboard/profile", icon: UserRound },
];

function Empty({ title, body, action }: { title: string; body: string; action: { label: string; href: string } }) {
  return (
    <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-7">
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{body}</p>
      <Link href={action.href} className="mt-6 inline-flex items-center gap-1 self-start font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
        {action.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { ready, membership: m } = useBilling();
  if (!user || !ready) return null;
  const actions = m
    ? quickActions.map((a) => (a.href === "/membership" ? { ...a, label: "Manage Membership", href: "/dashboard/membership" } : a))
    : quickActions;
  const since = new Date(user.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <div className="space-y-10">
      {/* Membership status */}
      {m ? (
        <section aria-labelledby="membership-h" className="grid items-center gap-8 rounded-[20px] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8 lg:grid-cols-12">
          <MembershipCard membership={m} name={`${user.firstName} ${user.lastName}`} className="lg:col-span-5" />
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-sm font-semibold text-orange-600">Your membership</p>
            <h2 id="membership-h" className="display mt-2 text-5xl text-navy">{planById(m.planId).name}</h2>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-[15px]">
              <div><dt className="text-muted">Status</dt><dd className="font-semibold text-navy">{m.status === "active" ? "Active" : "Cancelled"}</dd></div>
              <div><dt className="text-muted">Membership ID</dt><dd className="font-mono text-sm font-semibold text-navy">{m.memberId}</dd></div>
              <div><dt className="text-muted">Monthly cost</dt><dd className="font-semibold text-navy">{formatPrice(planById(m.planId).priceCents)}</dd></div>
              <div><dt className="text-muted">{m.status === "active" ? "Next billing" : "Access until"}</dt><dd className="font-semibold text-navy">{formatDate(m.nextBillingDate)}</dd></div>
            </dl>
            {m.pendingPlanId && <p className="mt-4 text-sm text-muted">Switching to {planById(m.pendingPlanId).name} on {formatDate(m.nextBillingDate)}.</p>}
            <Link href="/dashboard/membership" className={buttonClass("dark", "md", "mt-6")}>
              Manage Membership <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      ) : (
      <section aria-labelledby="membership-h" className="grain relative overflow-hidden rounded-[20px] bg-navy p-8 text-white sm:p-10">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange/30 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-orange">Membership</p>
            <h2 id="membership-h" className="display mt-2 text-4xl sm:text-5xl">No active membership yet</h2>
            <p className="mt-3 max-w-md text-white/70">
              Account created {since}. Choose a plan to unlock gym access, class booking and member discounts.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            {plans.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/membership/checkout?plan=${p.id}`}
                  className={`block rounded-xl p-5 transition ${p.recommended ? "bg-orange text-navy hover:bg-orange-300" : "bg-white/[0.07] ring-1 ring-white/10 hover:bg-white/15"}`}
                >
                  <span className="display block text-2xl">{p.name}</span>
                  <span className="mt-1 block text-sm opacity-80">{formatPrice(p.priceCents)} / month</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                    Choose <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      )}

      {/* Quick actions */}
      <section aria-labelledby="qa-h">
        <h2 id="qa-h" className="text-sm font-semibold text-muted">Quick actions</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {actions.map((a) => (
            <li key={a.label}>
              <Link href={a.href} className="group flex h-full items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-navy/[0.06] transition hover:ring-navy/30 sm:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-orange">
                  <a.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-[15px] font-semibold text-navy">{a.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Bookings & orders */}
      <div className="grid gap-5 md:grid-cols-2">
        <Empty
          title="Upcoming classes"
          body="You haven't booked any classes yet. Explore the timetable and reserve a spot. Your bookings will appear here."
          action={{ label: "Browse classes", href: "/classes" }}
        />
        <Empty
          title="Recent orders"
          body="No orders yet. Protein shakes, shakers and gear can be ordered online and collected at the front desk."
          action={{ label: "Shop products", href: "/#shop" }}
        />
      </div>

      <p className="rounded-xl border border-dashed border-navy/20 px-5 py-4 text-sm text-muted">
        Demo account: your details are stored only in this browser. Class bookings and shop orders arrive in the next phases of the build.
      </p>
    </div>
  );
}
