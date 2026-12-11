"use client";

import clsx from "clsx";
import { FlaskConical } from "lucide-react";
import { digitsOnly, formatCardNumber, formatExpiry, testCards } from "@/lib/membership/testCards";
import { TextField } from "./Field";

export type CardState = { name: string; number: string; expiry: string; cvc: string };

/** Test-mode card fields with tap-to-fill test cards. Card data is never stored. */
export function TestCardFields({ card, setCard, errors, onPick }: { card: CardState; setCard: (c: CardState) => void; errors: Partial<Record<keyof CardState, string>>; onPick?: () => void }) {
  return (
    <div>
      <p className="mb-5 flex items-start gap-3 rounded-xl border border-dashed border-orange/70 bg-orange-50 px-4 py-3 text-sm text-navy" role="note">
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden />
        <span><strong>Test mode.</strong> No real payment is taken and real cards aren&apos;t accepted. Card details are never stored.</span>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="card-name" className="sm:col-span-2" label="Name on card" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} error={errors.name} />
        <TextField id="card-number" className="sm:col-span-2" label="Card number" inputMode="numeric" autoComplete="off" placeholder="4242 4242 4242 4242" value={card.number} onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })} error={errors.number} />
        <TextField id="card-expiry" label="Expiry date" inputMode="numeric" autoComplete="off" placeholder="MM / YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} error={errors.expiry} />
        <TextField id="card-cvc" label="Security code (CVC)" inputMode="numeric" autoComplete="off" placeholder="123" maxLength={4} value={card.cvc} onChange={(e) => setCard({ ...card, cvc: digitsOnly(e.target.value) })} error={errors.cvc} />
      </div>
      <p className="mt-6 text-sm font-semibold text-navy">Test cards: tap to fill</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {testCards.map((t) => (
          <li key={t.number}>
            <button
              type="button"
              onClick={() => {
                setCard({ ...card, number: formatCardNumber(t.number), expiry: `12 / ${(new Date().getFullYear() + 3) % 100}`, cvc: "123" });
                onPick?.();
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
  );
}
