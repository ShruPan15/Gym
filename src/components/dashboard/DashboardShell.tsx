"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { CalendarDays, CreditCard, LayoutDashboard, LogOut, ShoppingBag, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useLogout } from "@/lib/auth/useLogout";

const tabs = [
  { label: "Overview", short: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Membership", short: "Membership", href: "/dashboard/membership", icon: CreditCard },
  { label: "My Bookings", short: "Bookings", href: "/dashboard/bookings", icon: CalendarDays },
  { label: "My Orders", short: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { label: "Profile & Settings", short: "Profile", href: "/dashboard/profile", icon: UserRound },
];

/** Mobile member navigation, per the brief: Dashboard, Book Classes, Membership, Profile. */
const mobileNav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Book", href: "/schedule", icon: CalendarDays },
  { label: "Membership", href: "/dashboard/membership", icon: CreditCard },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Profile", href: "/dashboard/profile", icon: UserRound },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const logOut = useLogout();
  const greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  })();

  return (
    <div className="min-h-[100svh] bg-off-white pb-24 lg:pb-0">
      <header className="grain relative overflow-hidden bg-navy-950 pt-28 text-white sm:pt-32">
        <div aria-hidden className="absolute -right-40 -top-20 h-[420px] w-[640px] rounded-full bg-orange/20 blur-3xl" />
        <div className="container-x relative">
          <p className="text-white/60">{greeting},</p>
          <h1 className="display mt-1 text-[clamp(48px,7vw,96px)]">
            {user?.firstName} <span className="text-orange">{user?.lastName}.</span>
          </h1>
          <div className="mt-8 flex items-end justify-between gap-4">
            <nav aria-label="Account" className="-mb-px flex gap-1 overflow-x-auto">
              {tabs.map((t) => {
                const active = t.href === "/dashboard" ? pathname === t.href : pathname.startsWith(t.href);
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "inline-flex shrink-0 items-center gap-2 rounded-t-xl px-3 py-3.5 text-sm font-semibold transition sm:px-4",
                      active ? "bg-off-white text-navy" : "text-white/70 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    <t.icon className="h-4 w-4" aria-hidden />
                    <span className="sm:hidden">{t.short}</span>
                    <span className="hidden sm:inline">{t.label}</span>
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={logOut}
              className="mb-2 hidden shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white sm:inline-flex"
            >
              <LogOut className="h-4 w-4" aria-hidden /> Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container-x py-10 sm:py-14">{children}</div>

      <nav aria-label="Member" className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 backdrop-blur lg:hidden">
        <ul className="grid grid-cols-5">
          {mobileNav.map((n) => {
            const active = pathname === n.href;
            return (
              <li key={n.label}>
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold", active ? "text-orange-600" : "text-navy/70")}
                >
                  <n.icon className="h-5 w-5" aria-hidden />
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
