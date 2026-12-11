"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, Info, RotateCcw } from "lucide-react";
import { FormAlert, SelectField, SubmitButton, TextArea, TextField } from "@/components/forms/Field";
import { site } from "@/config/site";
import { useAuth } from "@/lib/auth/AuthProvider";
import { validate } from "@/lib/auth/validation";

const subjects = ["Membership question", "Classes and booking", "Personal training", "Shop order or pickup", "Feedback", "Something else"];
type Values = { name: string; email: string; phone: string; subject: string; message: string };
const empty: Values = { name: "", email: "", phone: "", subject: "", message: "" };

/**
 * Contact form with validation. Not connected to an inbox in this preview, so it
 * never claims the message was delivered.
 */
export function ContactForm() {
  const { user } = useAuth();
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user) setV((s) => (s.email ? s : { ...s, name: `${user.firstName} ${user.lastName}`, email: user.email, phone: user.phone }));
  }, [user]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const check = (vals: Values) => ({
    name: validate.required(vals.name, "full name"),
    email: validate.email(vals.email),
    phone: validate.phone(vals.phone),
    subject: vals.subject ? "" : "Choose what your message is about.",
    message: vals.message.trim().length >= 10 ? "" : "Write a message of at least 10 characters.",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    const errs = check(v);
    setErrors(errs);
    setFormError("");
    const first = (Object.keys(errs) as (keyof Values)[]).find((k) => errs[k]);
    if (first) return document.getElementById(`contact-${first}`)?.focus();
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setFormError("You appear to be offline. Check your connection and try again. Your message is still here.");
      return;
    }
    setState("sending");
    await new Promise((r) => setTimeout(r, 700));
    setState("done");
  };

  const summary = `To: ${site.contact.email}\nSubject: ${v.subject}\n\nFrom: ${v.name} <${v.email}>${v.phone ? `, ${v.phone}` : ""}\n\n${v.message}`;

  if (state === "done") {
    return (
      <div className="space-y-5" role="status">
        <h2 className="display text-4xl text-navy">Message ready, not sent.</h2>
        <FormAlert tone="info">
          <p className="font-semibold">This preview isn&apos;t connected to an inbox yet, so your message hasn&apos;t been delivered to the gym.</p>
          <p className="mt-1 text-sm">
            When the website goes live, messages will go straight to the team. For now, copy your message and send it to {site.contact.email}, or call {site.contact.phone}.
          </p>
        </FormAlert>
        <pre className="whitespace-pre-wrap rounded-xl bg-off-white p-5 font-sans text-[15px] leading-relaxed text-charcoal">{summary}</pre>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-harbor"
          >
            <Copy className="h-4 w-4" aria-hidden /> {copied ? "Copied" : "Copy Message"}
          </button>
          <button
            type="button"
            onClick={() => {
              setState("idle");
              setV(user ? { ...empty, name: `${user.firstName} ${user.lastName}`, email: user.email, phone: user.phone } : empty);
              setCopied(false);
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-navy ring-1 ring-navy/15 hover:ring-navy/40"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Write Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <h2 className="display text-4xl text-navy">Send us a message</h2>
      {formError && <FormAlert tone="error">{formError}</FormAlert>}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="contact-name" className="sm:col-span-2" label="Full name" autoComplete="name" value={v.name} onChange={set("name")} error={errors.name} />
        <TextField id="contact-email" label="Email address" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
        <TextField id="contact-phone" label="Phone number" type="tel" autoComplete="tel" optional value={v.phone} onChange={set("phone")} error={errors.phone} />
      </div>
      <SelectField id="contact-subject" label="Subject" value={v.subject} onChange={set("subject")} error={errors.subject}>
        <option value="">Choose a subject</option>
        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
      </SelectField>
      <TextArea id="contact-message" label="Message" maxLength={1000} rows={6} value={v.message} onChange={set("message")} error={errors.message} />
      <SubmitButton loading={state === "sending"} loadingText="Preparing your message…" className="sm:w-auto sm:px-10">Send Message</SubmitButton>
      <p className="flex items-start gap-2 text-[13px] text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>
          Preview: this form checks your message but isn&apos;t connected to an inbox yet. See our{" "}
          <Link href="/privacy" className="font-semibold text-navy underline underline-offset-2">Privacy Policy</Link> for how messages will be handled.
        </span>
      </p>
    </form>
  );
}
