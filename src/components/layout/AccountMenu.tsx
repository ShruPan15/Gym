"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useLogout } from "@/lib/auth/useLogout";

/** "Log in" link for visitors; account dropdown for signed-in members. */
export function AccountMenu() {
  const { status, user } = useAuth();
  const logOut = useLogout();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (status !== "authenticated" || !user) {
    return (
      <Link
        href="/login"
        className={clsx(
          "hidden h-11 items-center gap-2 rounded-xl px-3 text-[13.5px] font-medium text-white/85 transition hover:bg-white/10 hover:text-white sm:inline-flex",
          status === "loading" && "opacity-0",
        )}
      >
        <UserRound className="h-[18px] w-[18px]" aria-hidden />
        Log in
      </Link>
    );
  }

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="account-menu"
        className="inline-flex h-11 items-center gap-2 rounded-xl pl-1.5 pr-2.5 text-[13.5px] font-medium text-white/90 transition hover:bg-white/10"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-orange text-xs font-bold text-navy" aria-hidden>{initials}</span>
        <span className="max-w-[9rem] truncate">{user.firstName}</span>
        <ChevronDown className={clsx("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
        <span className="sr-only">account menu</span>
      </button>
      {open && (
        <div id="account-menu" role="menu" className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-xl bg-white p-1.5 text-navy shadow-2xl ring-1 ring-navy/10">
          <p className="truncate px-3 pb-2 pt-2.5 text-xs text-muted">{user.email}</p>
          <Link role="menuitem" href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-off-white">
            <LayoutDashboard className="h-4 w-4 text-orange-600" aria-hidden /> Dashboard
          </Link>
          <Link role="menuitem" href="/dashboard/profile" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-off-white">
            <UserRound className="h-4 w-4 text-orange-600" aria-hidden /> Profile &amp; settings
          </Link>
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setOpen(false);
              logOut();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-off-white"
          >
            <LogOut className="h-4 w-4 text-orange-600" aria-hidden /> Log out
          </button>
        </div>
      )}
    </div>
  );
}

/** Bottom buttons of the mobile menu. */
export function MobileAccountActions({ onNavigate }: { onNavigate: () => void }) {
  const { status } = useAuth();
  const logOut = useLogout();
  const authed = status === "authenticated";
  return (
    <div className="mt-3 grid grid-cols-2 gap-2">
      {authed ? (
        <>
          <Link href="/dashboard" onClick={onNavigate} className="grid h-12 place-items-center rounded-xl bg-orange font-semibold text-navy">
            My Account
          </Link>
          <button
            type="button"
            onClick={() => {
              onNavigate();
              logOut();
            }}
            className="grid h-12 place-items-center rounded-xl border border-white/20 font-semibold text-white"
          >
            Log out
          </button>
        </>
      ) : (
        <>
          <Link href="/login" onClick={onNavigate} className="grid h-12 place-items-center rounded-xl border border-white/20 font-semibold text-white">
            Log in
          </Link>
          <Link href="/membership" onClick={onNavigate} className="grid h-12 place-items-center rounded-xl bg-orange font-semibold text-navy">
            Join Now
          </Link>
        </>
      )}
    </div>
  );
}
