/**
 * Test-mode card catalogue (numbers match Stripe's public test cards).
 * Only these numbers are accepted, so a real card can never be entered.
 * Card details are used for the simulated charge only and are never stored.
 */
export type TestOutcome = "success" | "declined" | "insufficient_funds" | "processing_error";

export const testCards: { number: string; label: string; outcome: TestOutcome; brand: string }[] = [
  { number: "4242424242424242", label: "Successful payment", outcome: "success", brand: "Visa" },
  { number: "4000000000000002", label: "Card declined", outcome: "declined", brand: "Visa" },
  { number: "4000000000009995", label: "Insufficient funds", outcome: "insufficient_funds", brand: "Visa" },
  { number: "4000000000000119", label: "Processing error", outcome: "processing_error", brand: "Visa" },
];

export const outcomeMessage: Record<Exclude<TestOutcome, "success">, string> = {
  declined: "Your card was declined. Try a different card.",
  insufficient_funds: "Your card has insufficient funds. Try a different card.",
  processing_error: "We couldn't process your payment because of a temporary error. Please try again.",
};

export const digitsOnly = (v: string) => v.replace(/\D/g, "");
export const formatCardNumber = (v: string) => digitsOnly(v).slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
export const formatExpiry = (v: string) => {
  const d = digitsOnly(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
};

export function validateCard(c: { name: string; number: string; expiry: string; cvc: string }, now = new Date()) {
  const errors: Partial<Record<keyof typeof c, string>> = {};
  if (!c.name.trim()) errors.name = "Enter the name on the card.";
  const num = digitsOnly(c.number);
  if (!num) errors.number = "Enter a card number.";
  else if (!testCards.some((t) => t.number === num))
    errors.number = "Test mode: real cards aren't accepted. Use one of the test cards below.";
  const [mm, yy] = digitsOnly(c.expiry).match(/^(\d{2})(\d{2})$/)?.slice(1) ?? [];
  if (!mm) errors.expiry = "Enter the expiry date as MM / YY.";
  else {
    const m = Number(mm);
    const y = 2000 + Number(yy);
    const endOfMonth = new Date(y, m, 1);
    if (m < 1 || m > 12) errors.expiry = "Enter a valid month (01–12).";
    else if (endOfMonth <= now) errors.expiry = "This card has expired.";
  }
  if (!/^\d{3,4}$/.test(digitsOnly(c.cvc))) errors.cvc = "Enter the 3-digit security code.";
  return errors;
}
