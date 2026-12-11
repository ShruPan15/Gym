"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { ArrowLeft, CalendarClock, Check, CreditCard, FlaskConical, Lock, RotateCcw, Sparkles } from "lucide-react";
import { Checkbox, FormAlert, SubmitButton, TextField } from "@/components/forms/Field";
import { Stepper } from "@/components/membership/Stepper";
import { buttonClass } from "@/components/ui/Button";
import { formatPrice, planById, plans, type PlanId } from "@/config/plans";
import { useAuth } from "@/lib/auth/AuthProvider";
import { checkout, formatDate, quote, resumeMembership, scheduleDowngrade } from "@/lib/membership/service";
import { digitsOnly, formatCardNumber, formatExpiry, outcomeMessage, testCards, validateCard } from "@/lib/membership/testCards";
import { useBilling } from "@/lib/membership/useBilling";

const isPlan = (v: string | null): v is PlanId => v === "basic" || v === "plus" || v === "elite";
const newKey = () => crypto.randomUUID().replace(/-/g, "").slice(0, 20);

export function CheckoutFlow() {
  const params = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { billing, membership } = useBilling();
  const requested = params.get("plan");

  const [planId, setPlanId] = useState<PlanId>(isPlan(requested) ? requested : "plus");
  const [step, setStep] = useState<"review" | "payment">("review");
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState("");
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof card, string>>>({});
  const [payError, setPayError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const attemptKey = useRef(newKey());
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (user && !card.name) setCard((c) => ({ ...c, name: `${user.firstName} ${user.lastName}` }));
  }, [user, card.name]);

  // Re-quote whenever the plan or the member's billing changes.
  const q = useMemo(() => (user && billing ? quote(user.id, planId) : null), [user, billing, planId]);
  const plan = planById(planId);

  const goTo = (s: "review" | "payment") => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => headingRef.current?.focus(), 50);
  };

  const onReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setAgreeError("Please confirm you agree to the membership terms.");
      document.getElementById("checkout-terms")?.focus();
      return;
    }
    goTo("payment");
  };

  const onPay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (processing || !user) return;
    const errs = validateCard(card);
    setErrors(errs);
    setPayError("");
    const first = (["name", "number", "expiry", "cvc"] as const).find((k) => errs[k]);
    if (first) return document.getElementById(`card-${first}`)?.focus();

    setProcessing(true);
    try {
      const res = await checkout(user.id, planId, { number: card.number }, attemptKey.current);
      if (res.payment.status === "succeeded") {
        setSucceeded(true);
        router.replace(`/membership/confirmation?payment=${res.payment.id}`);
        return;
      }
      const outcome = testCards.find((t) => t.number === digitsOnly(card.number))?.outcome;
      setPayError(outcome && outcome !== "success" ? outcomeMessage[outcome] : "Your payment didn't go through.");
      attemptKey.current = newKey(); // a retry is a new attempt
    } catch (err) {
      if (err instanceof Error && err.message === "duplicate_submission") return;
      setPayError("Something went wrong. You have not been charged. Please try again.");
      attemptKey.current = newKey();
    }
    setProcessing(false);
  };

  if (!user || !billing || !q) return null;
  if (succeeded) {
    return (
      <div className="grid min-h-[100svh] place-items-center bg-navy-950 text-white" role="status">
        <p className="flex items-center gap-3 text-lg"><Check className="h-6 w-6 text-orange" aria-hidden /> Payment successful. Loading your confirmation…</p>
      </div>
    );
  }

  const currentIdx = step === "review" ? 2 : 3;

  return (
    <div className="min-h-[100svh] bg-off-white">
      <header className="grain relative overflow-hidden bg-navy-950 pb-12 pt-28 text-white sm:pt-32">
        <div aria-hidden className="absolute -right-40 -top-20 h-[420px] w-[640px] rounded-full bg-orange/20 blur-3xl" />
        <div className="container-x relative">
          <Stepper current={q.kind === "new" || q.kind === "upgrade" ? currentIdx : 2} />
          <h1 ref={headingRef} tabIndex={-1} className="display mt-8 text-[clamp(44px,6vw,84px)] outline-none">
            {q.kind === "same" ? "You're all set." : q.kind === "downgrade" ? "Change your plan." : step === "review" ? "Review your" : "Secure"}{" "}
            {(q.kind === "new" || q.kind === "upgrade") && <span className="text-orange">{step === "review" ? "membership." : "test payment."}</span>}
          </h1>
        </div>
      </header>

      <div className="container-x grid gap-8 py-10 sm:py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {requested && !isPlan(requested) && (
            <FormAlert tone="info">We couldn&apos;t find that plan, so we&apos;ve selected Plus. You can change it below.</FormAlert>
          )}

          {/* Already on this plan */}
          {q.kind === "same" && (
            <Panel>
              <p className="text-lg text-charcoal">
                You&apos;re already a <strong>{plan.name}</strong> member, so there&apos;s nothing to pay.
                {membership?.status === "cancelling" && <> Your membership is set to end on {formatDate(membership.nextBillingDate)}.</>}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {membership?.status === "cancelling" ? (
                  <button
                    type="button"
                    onClick={() => {
                      resumeMembership(user.id);
                      router.push("/dashboard/membership?resumed=1");
                    }}
                    className={buttonClass("primary", "lg")}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden /> Keep My Membership
                  </button>
                ) : (
                  <Link href="/dashboard/membership" className={buttonClass("primary", "lg")}>Manage Membership</Link>
                )}
                <Link href="/membership#compare" className={buttonClass("ghost", "lg")}>Compare Plans</Link>
              </div>
            </Panel>
          )}

          {/* Downgrade: scheduled, no payment */}
          {q.kind === "downgrade" && membership && (
            <Panel>
              <p className="text-lg text-charcoal">
                You&apos;re moving from <strong>{planById(membership.planId).name}</strong> to <strong>{plan.name}</strong>.
              </p>
              <ul className="mt-5 space-y-3 text-[15px] text-charcoal/85">
                <li className="flex gap-3"><CalendarClock className="h-5 w-5 shrink-0 text-orange-600" aria-hidden />Your {planById(membership.planId).name} benefits continue until {formatDate(q.effective)}.</li>
                <li className="flex gap-3"><CreditCard className="h-5 w-5 shrink-0 text-orange-600" aria-hidden />From then, your plan is {formatPrice(plan.priceCents)} / month. Nothing to pay today.</li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    scheduleDowngrade(user.id, planId);
                    router.push("/dashboard/membership?changed=1");
                  }}
                  className={buttonClass("primary", "lg")}
                >
                  Confirm Change to {plan.name}
                </button>
                <Link href="/dashboard/membership" className={buttonClass("ghost", "lg")}>Keep {planById(membership.planId).name}</Link>
              </div>
            </Panel>
          )}

          {/* Review */}
          {(q.kind === "new" || q.kind === "upgrade") && step === "review" && (
            <form noValidate onSubmit={onReview} className="space-y-6">
              <Panel title="Your plan" action={<Link href="/membership#compare" className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">Compare plans</Link>}>
                <fieldset>
                  <legend className="sr-only">Choose a membership plan</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {plans.map((p) => {
                      const current = membership?.planId === p.id;
                      const selected = planId === p.id;
                      return (
                        <label
                          key={p.id}
                          className={clsx(
                            "relative flex cursor-pointer flex-col rounded-xl p-4 ring-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange",
                            selected ? "bg-navy text-white ring-navy" : "bg-white text-navy ring-navy/10 hover:ring-navy/30",
                          )}
                        >
                          <input type="radio" name="plan" value={p.id} checked={selected} onChange={() => setPlanId(p.id)} className="sr-only" />
                          <span className="flex items-center justify-between">
                            <span className="display text-2xl">{p.name}</span>
                            {selected && <Check className="h-5 w-5 text-orange" strokeWidth={3} aria-hidden />}
                          </span>
                          <span className={clsx("text-sm", selected ? "text-white/70" : "text-muted")}>{formatPrice(p.priceCents)} / month</span>
                          {(p.recommended || current) && (
                            <span className={clsx("mt-2 self-start rounded-full px-2 py-0.5 text-[11px] font-bold", current ? "bg-[#e7f6ee] text-success" : "bg-orange text-navy")}>
                              {current ? "Current plan" : "Best value"}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <h3 className="mt-7 font-semibold text-navy">{plan.name} includes</h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {plan.benefits.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[15px] text-charcoal/85">
                      <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-orange-600" strokeWidth={2.5} aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Billing">
                <dl className="divide-y divide-navy/10 text-[15px]">
                  <Row label="Billing frequency" value="Monthly" />
                  {q.kind === "new" ? (
                    <>
                      <Row label="Membership starts" value={`Today, ${formatDate(q.startsAt)}`} />
                      <Row label="Next billing date" value={`${formatDate(q.nextBillingDate)} (simulated)`} />
                    </>
                  ) : (
                    <>
                      <Row label="Upgrade takes effect" value="Immediately" />
                      <Row label="Next billing date" value={`${formatDate(q.nextBillingDate)}, then ${formatPrice(plan.priceCents)} / month`} />
                    </>
                  )}
                  <Row label="Fees" value="No initiation fee or contract" />
                </dl>
              </Panel>

              <Panel title="Terms">
                <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-charcoal/80">
                  <li>Your membership renews monthly until you cancel.</li>
                  <li>Cancel any time from your dashboard; access continues to the end of the paid period.</li>
                  <li>Upgrades apply immediately; downgrades apply from your next billing date.</li>
                </ul>
                <div className="mt-5">
                  <Checkbox
                    id="checkout-terms"
                    checked={agreed}
                    onChange={(c) => {
                      setAgreed(c);
                      if (c) setAgreeError("");
                    }}
                    error={agreeError}
                    label={
                      <>
                        I agree to the <Link href="/membership-policy" className="font-semibold underline underline-offset-2">Membership Policy</Link> and{" "}
                        <Link href="/terms" className="font-semibold underline underline-offset-2">Terms</Link>, and understand this is a test checkout.
                      </>
                    }
                  />
                </div>
              </Panel>

              <button type="submit" className={buttonClass("primary", "lg", "w-full")}>
                Continue to Payment
              </button>
            </form>
          )}

          {/* Payment */}
          {(q.kind === "new" || q.kind === "upgrade") && step === "payment" && (
            <form noValidate onSubmit={onPay} className="space-y-6">
              <div className="flex items-start gap-3 rounded-xl border border-dashed border-orange/70 bg-orange-50 px-5 py-4 text-[15px] text-navy" role="note">
                <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
                <p>
                  <strong>Test mode.</strong> No real payment will be taken and real cards aren&apos;t accepted. Card details are only used for
                  this simulation and are never stored.
                </p>
              </div>

              {payError && (
                <FormAlert tone="error">
                  <p className="font-semibold">{payError}</p>
                  <p className="mt-0.5 text-sm">You haven&apos;t been charged and your membership hasn&apos;t changed.</p>
                </FormAlert>
              )}

              <Panel title="Card details" action={<span className="inline-flex items-center gap-1.5 text-sm text-muted"><Lock className="h-4 w-4" aria-hidden /> Test checkout</span>}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField id="card-name" className="sm:col-span-2" label="Name on card" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} error={errors.name} />
                  <TextField
                    id="card-number"
                    className="sm:col-span-2"
                    label="Card number"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="4242 4242 4242 4242"
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                    error={errors.number}
                  />
                  <TextField id="card-expiry" label="Expiry date" inputMode="numeric" autoComplete="off" placeholder="MM / YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} error={errors.expiry} />
                  <TextField id="card-cvc" label="Security code (CVC)" inputMode="numeric" autoComplete="off" placeholder="123" maxLength={4} value={card.cvc} onChange={(e) => setCard({ ...card, cvc: digitsOnly(e.target.value) })} error={errors.cvc} />
                </div>

                <div className="mt-7">
                  <p className="text-sm font-semibold text-navy">Test cards: tap to fill</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {testCards.map((t) => (
                      <li key={t.number}>
                        <button
                          type="button"
                          onClick={() => {
                            const y = (new Date().getFullYear() + 3) % 100;
                            setCard({ ...card, number: formatCardNumber(t.number), expiry: `12 / ${y}`, cvc: "123" });
                            setErrors({});
                            setPayError("");
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left ring-1 ring-navy/10 transition hover:ring-navy/40"
                        >
                          <span>
                            <span className="block text-sm font-semibold text-navy">{t.label}</span>
                            <span className="block font-mono text-xs text-muted">{formatCardNumber(t.number)}</span>
                          </span>
                          <span className={clsx("h-2.5 w-2.5 shrink-0 rounded-full", t.outcome === "success" ? "bg-success" : "bg-danger")} aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>

              <SubmitButton loading={processing} loadingText="Processing test payment…">
                Pay {formatPrice(q.amountCents)} (test)
              </SubmitButton>
              <button type="button" onClick={() => goTo("review")} disabled={processing} className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-orange-600 disabled:opacity-50">
                <ArrowLeft className="h-4 w-4" aria-hidden /> Back to review
              </button>
            </form>
          )}
        </div>

        {/* Order summary */}
        {(q.kind === "new" || q.kind === "upgrade") && (
          <aside className="order-first lg:order-none lg:sticky lg:top-28 lg:col-span-5 lg:self-start" aria-label="Order summary">
            <div className="grain relative overflow-hidden rounded-[var(--radius-card)] bg-navy p-7 text-white">
              <div aria-hidden className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-orange/30 blur-3xl" />
              <h2 className="relative text-sm font-semibold text-orange">Order summary</h2>
              <div className="relative mt-4 flex items-baseline justify-between gap-4">
                <p className="display text-4xl">{plan.name}</p>
                <p className="text-white/70">{formatPrice(plan.priceCents)} / month</p>
              </div>
              <dl className="relative mt-6 space-y-3 border-t border-white/15 pt-5 text-[15px]">
                {q.kind === "upgrade" && membership && (
                  <div className="flex justify-between gap-4 text-white/75">
                    <dt>Upgrade from {planById(membership.planId).name}, prorated for {Math.round(q.fraction * 100)}% of this period</dt>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-white/75">{q.kind === "upgrade" ? "Price difference" : "First month"}</dt>
                  <dd>{formatPrice(q.amountCents)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/75">Initiation fee</dt>
                  <dd>$0</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-4">
                  <dt className="font-semibold">Due today</dt>
                  <dd className="display text-4xl">{formatPrice(q.amountCents)}</dd>
                </div>
                <p className="text-sm text-white/55">
                  Then {formatPrice(plan.priceCents)} / month from {formatDate(q.nextBillingDate)}. Test mode: no real charge.
                </p>
              </dl>
            </div>
            <p className="mt-4 flex items-center gap-2 px-1 text-sm text-muted">
              <Sparkles className="h-4 w-4 text-orange-600" aria-hidden /> Signed in as {user.email}
            </p>
          </aside>
        )}
      </div>
    </div>
  );
}

function Panel({ title, action, children }: { title?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
      {title && (
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-navy">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 first:pt-0 last:pb-0">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium text-navy">{value}</dd>
    </div>
  );
}
