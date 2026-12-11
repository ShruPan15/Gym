"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { formatPrice, plans } from "@/config/data";

/** Persistent mobile Join CTA on the membership page; appears after the hero. */
export function JoinBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const from = formatPrice(Math.min(...plans.map((p) => p.priceCents)));

  return (
    <div
      className={clsx(
        "fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl bg-navy py-2.5 pl-5 pr-2.5 text-white shadow-2xl ring-1 ring-white/10 transition-all duration-500 lg:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
      aria-hidden={!show}
    >
      <p className="text-sm">
        Plans from <span className="font-display text-xl font-bold">{from}</span>
        <span className="text-white/60">/mo</span>
      </p>
      <a href="#plans" tabIndex={show ? 0 : -1} className="inline-flex h-11 items-center rounded-xl bg-orange px-5 text-sm font-semibold text-navy">
        Join Now
      </a>
    </div>
  );
}
