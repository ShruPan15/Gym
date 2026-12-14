"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { CalendarCheck, Clock, CreditCard, Gauge, Loader2, MapPin, UserRound } from "lucide-react";
import { FormAlert } from "@/components/forms/Field";
import { buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TierBadge } from "@/components/classes/ClassMeta";
import { formatPrice } from "@/config/plans";
import { formatTime } from "@/config/schedule";
import { useAuth } from "@/lib/auth/AuthProvider";
import { BookingFailure, book, cancelBooking, eligibility, spotsLeft, type Booking } from "@/lib/booking/service";
import { sessionClass, sessionTrainer, type Session } from "@/lib/booking/sessions";
import { formatDay } from "@/lib/booking/time";
import { chargeDropIn } from "@/lib/membership/service";
import { outcomeMessage, testCards } from "@/lib/membership/testCards";
import { useBilling } from "@/lib/membership/useBilling";
import { sessionStatus, SpotsMeter, StatusBadge } from "./status";

const endTime = (s: Session) => {
  const [h, m] = s.time.split(":").map(Number);
  const t = h * 60 + m + s.durationMin;
  return formatTime(`${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
};

/** Session details + booking / cancellation, with every business rule checked. */
export function BookingDialog({ session: s, mine, onClose }: { session: Session | null; mine?: Booking; onClose: () => void }) {
  const { status: authStatus, user } = useAuth();
  const { membership } = useBilling();
  const [phase, setPhase] = useState<"idle" | "working" | "booked" | "cancelled" | "confirmCancel">("idle");
  const [error, setError] = useState("");
  const [card, setCard] = useState(testCards[0].number);
  const key = useRef(crypto.randomUUID().replace(/-/g, "").slice(0, 20));

  useEffect(() => {
    setPhase("idle");
    setError("");
    key.current = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  }, [s?.id]);

  if (!s) return <Modal open={false} onClose={onClose} title="" footer={null}>{null}</Modal>;

  const cls = sessionClass(s);
  const trainer = sessionTrainer(s);
  const spots = spotsLeft(s);
  const elig = user ? eligibility(s, membership) : null;
  const status = sessionStatus(s, spots, mine, elig);
  const next = `/schedule?day=${s.day}&session=${encodeURIComponent(s.id)}`;

  const doBook = async () => {
    if (!user || phase === "working") return;
    setError("");
    setPhase("working");
    try {
      let payment: { id: string } | undefined;
      if (elig?.kind === "drop-in") {
        const p = await chargeDropIn(user.id, elig.priceCents, `Drop-in: ${s.title}, ${formatDay(s.day, { day: "numeric", month: "short" })}`, card, key.current);
        if (p.status !== "succeeded") {
          const o = testCards.find((t) => t.number === card)?.outcome;
          setError(`${o && o !== "success" ? outcomeMessage[o] : "Your payment didn't go through."} You haven't been booked.`);
          key.current = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
          setPhase("idle");
          return;
        }
        payment = p;
      }
      book(user.id, s.id, membership, payment);
      setPhase("booked");
    } catch (e) {
      if (e instanceof Error && e.message === "duplicate_submission") return;
      setError(e instanceof BookingFailure ? e.message : "Something went wrong. Please try again.");
      setPhase("idle");
    }
  };

  const doCancel = () => {
    if (!user || !mine) return;
    try {
      cancelBooking(user.id, mine.id);
      setPhase("cancelled");
    } catch (e) {
      setError(e instanceof BookingFailure ? e.message : "Something went wrong.");
      setPhase("idle");
    }
  };

  const done = phase === "booked" || phase === "cancelled";
  const title = phase === "booked" ? "You're booked!" : phase === "cancelled" ? "Booking cancelled" : s.title;

  let footer: React.ReactNode;
  if (done) {
    footer = (
      <>
        <button type="button" onClick={onClose} className={buttonClass("ghost", "md")}>Done</button>
        <Link href="/dashboard/bookings" className={buttonClass("dark", "md")}>View My Bookings</Link>
      </>
    );
  } else if (authStatus !== "authenticated") {
    footer = (
      <>
        <button type="button" onClick={onClose} className={buttonClass("ghost", "md")}>Close</button>
        <Link href={`/login?next=${encodeURIComponent(next)}`} className={buttonClass("primary", "md")}>Log In to Book</Link>
      </>
    );
  } else if (status === "booked") {
    footer =
      phase === "confirmCancel" ? (
        <>
          <button type="button" onClick={() => setPhase("idle")} className={buttonClass("ghost", "md")}>Keep Booking</button>
          <button type="button" onClick={doCancel} className="inline-flex h-11 items-center justify-center rounded-full bg-danger px-5 text-sm font-semibold text-white hover:bg-[#b91c1c]">
            Yes, Cancel Booking
          </button>
        </>
      ) : (
        <>
          <button type="button" onClick={() => setPhase("confirmCancel")} className="inline-flex h-11 items-center justify-center rounded-full border border-danger/40 px-5 text-sm font-semibold text-danger hover:bg-danger hover:text-white">
            Cancel Booking
          </button>
          <button type="button" onClick={onClose} className={buttonClass("dark", "md")}>Close</button>
        </>
      );
  } else if (status === "available" || status === "limited" || status === "cancelled") {
    footer = (
      <>
        <button type="button" onClick={onClose} className={buttonClass("ghost", "md")}>Not Now</button>
        <button type="button" onClick={doBook} disabled={phase === "working"} aria-busy={phase === "working"} className={buttonClass("primary", "md")}>
          {phase === "working" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {phase === "working"
            ? elig?.kind === "drop-in" ? "Processing payment…" : "Booking…"
            : elig?.kind === "drop-in" ? `Pay ${formatPrice(elig.priceCents)} & Book (test)` : "Confirm Booking"}
        </button>
      </>
    );
  } else {
    footer = <button type="button" onClick={onClose} className={buttonClass("dark", "md")}>Close</button>;
  }

  return (
    <Modal open={!!s} onClose={onClose} title={title} footer={footer}>
      {phase === "booked" && (
        <FormAlert tone="success">
          {s.title} on {formatDay(s.day)} at {formatTime(s.time)} is in your bookings.
        </FormAlert>
      )}
      {phase === "cancelled" && <FormAlert tone="success">Your spot has been released. You can book again any time before the class starts.</FormAlert>}
      {error && <FormAlert tone="error">{error}</FormAlert>}

      <div className={clsx(done || error ? "mt-5" : "")}>
        {!done && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={status} opensOn={elig?.kind === "window" ? elig.opensOn : undefined} />
            <TierBadge tier={cls.tier} tone="light" />
          </div>
        )}
        <ul className="space-y-2.5 text-[15px] text-charcoal">
          <li className="flex items-center gap-3"><CalendarCheck className="h-4 w-4 text-orange-600" aria-hidden />{formatDay(s.day)}</li>
          <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-orange-600" aria-hidden />{formatTime(s.time)} – {endTime(s)} ({s.durationMin} min)</li>
          <li className="flex items-center gap-3"><UserRound className="h-4 w-4 text-orange-600" aria-hidden /><span>With <Link href={`/trainers/${trainer.slug}`} className="font-semibold underline underline-offset-2">{trainer.name}</Link></span></li>
          <li className="flex items-center gap-3"><Gauge className="h-4 w-4 text-orange-600" aria-hidden />{cls.difficulty}</li>
          <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-orange-600" aria-hidden />Iron Harbor Fitness, group studio</li>
        </ul>
        {!done && <div className="mt-4"><SpotsMeter spots={spots} capacity={s.capacity} /></div>}

        {!done && authStatus === "authenticated" && status !== "booked" && elig?.kind === "window" && (
          <p className="mt-5 rounded-xl bg-off-white p-4 text-sm text-charcoal/85">
            Your plan can book up to 7 days ahead. Booking for this class opens on {formatDay(elig.opensOn)}. Elite members get priority booking up to 14 days ahead.
          </p>
        )}

        {!done && (status === "available" || status === "limited" || status === "cancelled") && elig?.kind === "drop-in" && (
          <div className="mt-5 rounded-xl border border-dashed border-orange/70 bg-orange-50 p-4">
            <p className="text-sm text-navy">
              <strong>{elig.reason}</strong>, so this class is a {formatPrice(elig.priceCents)} drop-in.{" "}
              <Link href="/membership#compare" className="font-semibold underline underline-offset-2">See plans that include it</Link>.
            </p>
            <fieldset className="mt-3">
              <legend className="flex items-center gap-1.5 text-xs font-semibold text-charcoal/85"><CreditCard className="h-3.5 w-3.5" aria-hidden /> Test card (no real payment)</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {testCards.map((t) => (
                  <label key={t.number} className={clsx("flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3 py-2 text-[13px] ring-1", card === t.number ? "ring-navy" : "ring-navy/10")}>
                    <input type="radio" name="dropin-card" value={t.number} checked={card === t.number} onChange={() => setCard(t.number)} className="accent-[#0b1728]" />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {!done && status === "booked" && phase !== "confirmCancel" && (
          <p className="mt-5 text-sm text-muted">You can cancel any time before the class starts. Your spot is released for someone else.</p>
        )}
        {phase === "confirmCancel" && <p className="mt-5 font-medium text-navy">Cancel your spot in {s.title}?</p>}
        {!done && status === "full" && <p className="mt-5 text-sm text-muted">This class is full. Check other times for {cls.name} this week.</p>}
        {!done && status === "closed" && <p className="mt-5 text-sm text-muted">This class has started, so booking is closed.</p>}
      </div>
    </Modal>
  );
}
