"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowLeft, Check, MapPin, Store } from "lucide-react";
import { FormAlert, SubmitButton, TextField } from "@/components/forms/Field";
import { TestCardFields, type CardState } from "@/components/forms/TestCardFields";
import { buttonClass } from "@/components/ui/Button";
import { shopSettings } from "@/config/products";
import { site } from "@/config/site";
import { useAuth } from "@/lib/auth/AuthProvider";
import { validate } from "@/lib/auth/validation";
import { addDays, formatDay, formatGymDateTime, todayKey } from "@/lib/booking/time";
import { useCart } from "@/lib/cart";
import { digitsOnly, outcomeMessage, validateCard } from "@/lib/membership/testCards";
import { useBilling } from "@/lib/membership/useBilling";
import { OrderError, pickupWindows, placeOrder, readyTimeFor, type PickupWindowId } from "@/lib/shop/orders";
import { formatMoney, resolveLines, totals } from "@/lib/shop/pricing";
import { OrderSummary } from "./OrderSummary";

const newKey = () => crypto.randomUUID().replace(/-/g, "").slice(0, 20);

export function ShopCheckout() {
  const { user } = useAuth();
  const { membership } = useBilling();
  const { lines, ready, clear, stockVersion } = useCart();
  const router = useRouter();
  void stockVersion;

  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [cErr, setCErr] = useState<Partial<Record<keyof typeof contact, string>>>({});
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(todayKey(), i)), []);
  const [day, setDay] = useState(days[0]);
  const [win, setWin] = useState<PickupWindowId | null>(null);
  const [card, setCard] = useState<CardState>({ name: "", number: "", expiry: "", cvc: "" });
  const [kErr, setKErr] = useState<Partial<Record<keyof CardState, string>>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [placed, setPlaced] = useState(false);
  const key = useRef(newKey());

  useEffect(() => {
    if (user) {
      setContact((c) => (c.email ? c : { name: `${user.firstName} ${user.lastName}`, email: user.email, phone: user.phone }));
      setCard((c) => (c.name ? c : { ...c, name: `${user.firstName} ${user.lastName}` }));
    }
  }, [user]);

  const windowReady = (d: string, w: PickupWindowId) => readyTimeFor(d, w);
  // Pick the first slot that can be met.
  useEffect(() => {
    if (win && windowReady(day, win)) return;
    const first = pickupWindows.find((w) => windowReady(day, w.id));
    if (first) setWin(first.id);
    else if (day === days[0]) setDay(days[1]);
    else setWin(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  const resolved = resolveLines(lines);
  const t = totals(resolved, membership?.planId ?? null);
  const readyAt = win ? windowReady(day, win) : null;

  if (!ready || !user) return null;
  if (placed) {
    return (
      <div className="grid min-h-[100svh] place-items-center bg-navy-950 text-white" role="status">
        <p className="flex items-center gap-3 text-lg"><Check className="h-6 w-6 text-orange" aria-hidden /> Order placed. Loading your confirmation…</p>
      </div>
    );
  }
  if (resolved.length === 0) {
    return (
      <div className="grid min-h-[100svh] place-items-center bg-off-white px-5 pt-24 text-center">
        <div>
          <h1 className="display text-5xl text-navy">Your cart is empty</h1>
          <p className="mt-3 text-muted">Add something from the shop to check out.</p>
          <Link href="/shop" className={buttonClass("primary", "lg", "mt-7")}>Shop Now</Link>
        </div>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const ce = { name: validate.required(contact.name, "name"), email: validate.email(contact.email), phone: contact.phone.trim() ? validate.phone(contact.phone) : "Enter a phone number so we can reach you about pickup." };
    const ke = validateCard(card);
    setCErr(ce);
    setKErr(ke);
    setError("");
    const firstC = (Object.keys(ce) as (keyof typeof ce)[]).find((k) => ce[k]);
    if (firstC) return document.getElementById(`co-${firstC}`)?.focus();
    if (!win || !readyAt) return setError("Please choose an available pickup window.");
    const firstK = (["name", "number", "expiry", "cvc"] as const).find((k) => ke[k]);
    if (firstK) return document.getElementById(`card-${firstK}`)?.focus();
    if (resolved.some((l) => l.problem)) return setError("Some items in your cart are no longer available. Return to your cart to update it.");

    setLoading(true);
    try {
      const order = await placeOrder({
        userId: user.id,
        planId: membership?.planId ?? null,
        lines,
        customer: { name: contact.name.trim(), email: contact.email.trim(), phone: contact.phone.trim() },
        pickup: { day, window: win },
        cardNumber: digitsOnly(card.number),
        idempotencyKey: key.current,
      });
      setPlaced(true);
      clear();
      router.replace(`/orders/confirmation?order=${order.id}`);
      return;
    } catch (err) {
      if (err instanceof OrderError) {
        if (err.code === "duplicate") return;
        setError(err.code === "payment" && err.outcome && err.outcome !== "success" ? `${outcomeMessage[err.outcome]} Your order hasn't been placed.` : err.message);
      } else setError("Something went wrong. You haven't been charged. Please try again.");
      key.current = newKey();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[100svh] bg-off-white">
      <header className="bg-navy-950 pb-10 pt-28 text-white sm:pt-32">
        <div className="container-x">
          <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to cart
          </Link>
          <h1 className="display mt-5 text-[clamp(48px,7vw,96px)]">Check<span className="text-orange">out.</span></h1>
        </div>
      </header>

      <form noValidate onSubmit={onSubmit} className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="space-y-6 lg:col-span-7">
          {error && <FormAlert tone="error">{error}</FormAlert>}

          <Panel step={1} title="Your details">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField id="co-name" className="sm:col-span-2" label="Full name" autoComplete="name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} error={cErr.name} />
              <TextField id="co-email" label="Email address" type="email" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} error={cErr.email} />
              <TextField id="co-phone" label="Phone number" type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} error={cErr.phone} />
            </div>
          </Panel>

          <Panel step={2} title="Pickup">
            <p className="flex items-start gap-3 rounded-xl bg-off-white p-4 text-[15px] text-charcoal">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
              <span><strong>Iron Harbor Fitness</strong>, front desk<br /><span className="text-muted">{site.contact.address}</span></span>
            </p>
            <fieldset className="mt-6 min-w-0">
              <legend className="text-sm font-semibold text-navy">Pickup day</legend>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                {days.map((d) => {
                  const possible = pickupWindows.some((w) => windowReady(d, w.id));
                  return (
                    <label key={d} className={clsx("relative flex min-w-[68px] shrink-0 cursor-pointer flex-col items-center rounded-xl px-3 py-2.5 ring-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange", day === d ? "bg-navy text-white ring-navy" : "bg-white text-navy ring-navy/10 hover:ring-navy/40", !possible && "cursor-not-allowed opacity-40")}>
                      <input type="radio" name="pickup-day" value={d} checked={day === d} disabled={!possible} onChange={() => setDay(d)} className="sr-only" />
                      <span className="text-xs font-semibold uppercase">{d === days[0] ? "Today" : formatDay(d, { weekday: "short" })}</span>
                      <span className="display text-2xl">{formatDay(d, { day: "numeric" })}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="text-sm font-semibold text-navy">Time window</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {pickupWindows.map((w) => {
                  const ok = !!windowReady(day, w.id);
                  return (
                    <label key={w.id} className={clsx("relative cursor-pointer rounded-xl p-3.5 ring-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange", win === w.id ? "bg-navy text-white ring-navy" : "bg-white text-navy ring-navy/10 hover:ring-navy/40", !ok && "cursor-not-allowed opacity-40")}>
                      <input type="radio" name="pickup-window" value={w.id} checked={win === w.id} disabled={!ok} onChange={() => setWin(w.id)} className="sr-only" />
                      <span className="block font-semibold">{w.label}</span>
                      <span className={clsx("block text-sm", win === w.id ? "text-white/70" : "text-muted")}>{ok ? w.range : "Not available"}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {readyAt && (
              <p className="mt-5 flex items-start gap-2 text-sm text-charcoal/85">
                <Store className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden />
                <span>
                  Estimated ready from <strong>{formatGymDateTime(readyAt)}</strong> (gym local time). We&apos;ll hold it for {shopSettings.holdDays} days. Bring your order number.
                </span>
              </p>
            )}
          </Panel>

          <Panel step={3} title="Payment">
            <TestCardFields card={card} setCard={setCard} errors={kErr} onPick={() => { setKErr({}); setError(""); }} />
          </Panel>

          <SubmitButton loading={loading} loadingText="Processing test payment…">
            Complete Purchase · {formatMoney(t.total)} (test)
          </SubmitButton>
        </div>

        <aside className="order-first space-y-4 lg:order-none lg:sticky lg:top-28 lg:col-span-5 lg:self-start" aria-label="Order summary">
          <OrderSummary totals={t} memberPlan={membership?.planId ?? null}>
            <ul className="space-y-3 border-b border-white/15 pb-5">
              {resolved.map((l) => (
                <li key={`${l.slug}:${l.variantId}`} className="flex justify-between gap-4 text-[15px]">
                  <span>
                    {l.qty} × {l.product.name}
                    {l.product.optionName && <span className="block text-sm text-white/60">{l.product.optionName}: {l.variant.label}</span>}
                    {l.problem && <span className="block text-sm text-orange-300">{l.problem === "out_of_stock" ? "Out of stock" : `Only ${l.available} left`}</span>}
                  </span>
                  <span>{formatMoney(l.lineCents)}</span>
                </li>
              ))}
            </ul>
          </OrderSummary>
        </aside>
      </form>
    </div>
  );
}

function Panel({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold text-navy">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-sm font-bold text-orange">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
