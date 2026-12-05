"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, ShoppingBag, UserRound, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/config/site";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className={clsx(
          "mx-auto flex h-16 max-w-[1320px] items-center justify-between rounded-2xl pl-4 pr-2 transition-all duration-500 ease-[var(--ease-brand)] sm:pl-5",
          scrolled || open
            ? "bg-navy/95 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10 backdrop-blur-md"
            : "bg-navy/30 ring-1 ring-white/10 backdrop-blur-[6px]",
        )}
      >
        <Link href="/" aria-label="Iron Harbor Fitness — home" onClick={() => setOpen(false)}>
          <Logo className="scale-[0.92] origin-left" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors",
                    active ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-orange" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative grid h-11 w-11 place-items-center rounded-xl text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <ShoppingBag className="h-[19px] w-[19px]" aria-hidden />
            <span
              className={clsx(
                "absolute right-1.5 top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-orange px-1 text-[10px] font-bold text-navy transition-transform",
                count ? "scale-100" : "scale-0",
              )}
              aria-hidden
            >
              {count}
            </span>
          </Link>
          <Link
            href="/login"
            className="hidden h-11 items-center gap-2 rounded-xl px-3 text-[13.5px] font-medium text-white/85 transition hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            <UserRound className="h-[18px] w-[18px]" aria-hidden />
            Log in
          </Link>
          <Link
            href="/membership"
            className="group hidden h-10 items-center gap-1.5 rounded-xl bg-orange px-3.5 text-[13px] min-[370px]:inline-flex sm:h-11 sm:px-5 sm:text-[13.5px] whitespace-nowrap font-semibold text-navy transition hover:bg-orange-300"
          >
            Join Now
            <ArrowUpRight className="hidden h-4 w-4 transition-transform group-hover:rotate-45 sm:block" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-xl text-white transition hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-[1320px] rounded-2xl bg-navy p-3 ring-1 ring-white/10 lg:hidden"
      >
        <ul className="divide-y divide-white/10">
          {mainNav.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between px-3 py-3.5 text-white"
              >
                <span className="display text-[34px] font-bold">{item.label}</span>
                <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link href="/login" onClick={() => setOpen(false)} className="grid h-12 place-items-center rounded-xl border border-white/20 font-semibold text-white">
            Log in
          </Link>
          <Link href="/membership" onClick={() => setOpen(false)} className="grid h-12 place-items-center rounded-xl bg-orange font-semibold text-navy">
            Join Now
          </Link>
        </div>
      </div>
    </header>
  );
}
