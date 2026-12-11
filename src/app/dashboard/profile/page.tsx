"use client";

import { useState } from "react";
import clsx from "clsx";
import { LogOut } from "lucide-react";
import { FormAlert, PasswordField, SubmitButton, TextField } from "@/components/forms/Field";
import { useAuth } from "@/lib/auth/AuthProvider";
import { AuthError, type User } from "@/lib/auth/types";
import { useLogout } from "@/lib/auth/useLogout";
import { passwordRules, validate } from "@/lib/auth/validation";

type Msg = { tone: "success" | "error"; text: string } | null;

function Card({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-navy/[0.06] sm:p-8">
      <h2 className="text-xl font-semibold text-navy">{title}</h2>
      {intro && <p className="mt-1 text-[15px] text-muted">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function DetailsForm({ user }: { user: User }) {
  const { updateProfile } = useAuth();
  const [v, setV] = useState({ firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof v, string>>>({});
  const [msg, setMsg] = useState<Msg>(null);
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setMsg(null);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = {
      firstName: validate.required(v.firstName, "first name"),
      lastName: validate.required(v.lastName, "last name"),
      email: validate.email(v.email),
      phone: validate.phone(v.phone),
    };
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof typeof errs)[]).find((k) => errs[k]);
    if (first) return document.getElementById(`p-${first}`)?.focus();
    setLoading(true);
    try {
      await updateProfile({ ...v, phone: v.phone.trim() });
      setMsg({ tone: "success", text: "Your details have been saved." });
    } catch (err) {
      if (err instanceof AuthError && err.code === "email_taken") setErrors({ email: err.message });
      else setMsg({ tone: "error", text: "We couldn't save your details. Please try again." });
    }
    setLoading(false);
  };

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {msg && <FormAlert tone={msg.tone} onDismiss={() => setMsg(null)}>{msg.text}</FormAlert>}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="p-firstName" label="First name" autoComplete="given-name" value={v.firstName} onChange={set("firstName")} error={errors.firstName} />
        <TextField id="p-lastName" label="Last name" autoComplete="family-name" value={v.lastName} onChange={set("lastName")} error={errors.lastName} />
        <TextField id="p-email" label="Email address" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
        <TextField id="p-phone" label="Phone number" type="tel" autoComplete="tel" optional value={v.phone} onChange={set("phone")} error={errors.phone} hint="Used for pickup and class updates." />
      </div>
      <SubmitButton loading={loading} loadingText="Saving…" className="sm:w-auto">Save Details</SubmitButton>
    </form>
  );
}

function PasswordForm() {
  const { changePassword } = useAuth();
  const [v, setV] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof v, string>>>({});
  const [msg, setMsg] = useState<Msg>(null);
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setMsg(null);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = {
      current: v.current ? "" : "Enter your current password.",
      next: validate.password(v.next),
      confirm: validate.confirm(v.confirm, v.next),
    };
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof typeof errs)[]).find((k) => errs[k]);
    if (first) return document.getElementById(`pw-${first}`)?.focus();
    setLoading(true);
    try {
      await changePassword(v.current, v.next);
      setV({ current: "", next: "", confirm: "" });
      setMsg({ tone: "success", text: "Your password has been changed." });
    } catch (err) {
      if (err instanceof AuthError && err.code === "wrong_password") {
        setErrors({ current: err.message });
        document.getElementById("pw-current")?.focus();
      } else setMsg({ tone: "error", text: "We couldn't change your password. Please try again." });
    }
    setLoading(false);
  };

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {msg && <FormAlert tone={msg.tone} onDismiss={() => setMsg(null)}>{msg.text}</FormAlert>}
      <PasswordField id="pw-current" label="Current password" autoComplete="current-password" value={v.current} onChange={set("current")} error={errors.current} />
      <PasswordField id="pw-next" label="New password" autoComplete="new-password" value={v.next} onChange={set("next")} error={errors.next} rules={passwordRules} />
      <PasswordField id="pw-confirm" label="Confirm new password" autoComplete="new-password" value={v.confirm} onChange={set("confirm")} error={errors.confirm} />
      <SubmitButton loading={loading} loadingText="Updating…" className="sm:w-auto">Change Password</SubmitButton>
    </form>
  );
}

const notificationOptions: { key: keyof User["notifications"]; label: string; body: string }[] = [
  { key: "classReminders", label: "Class reminders", body: "A reminder before each class you've booked." },
  { key: "orderUpdates", label: "Order updates", body: "When your shop order is ready for pickup." },
  { key: "news", label: "News and offers", body: "New classes, events and member offers." },
];

function NotificationsForm({ user }: { user: User }) {
  const { updateProfile } = useAuth();
  const [prefs, setPrefs] = useState(user.notifications);
  const [msg, setMsg] = useState<Msg>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await updateProfile({ notifications: prefs });
    setMsg({ tone: "success", text: "Notification preferences saved." });
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {msg && <FormAlert tone={msg.tone} onDismiss={() => setMsg(null)}>{msg.text}</FormAlert>}
      <ul className="divide-y divide-navy/10 rounded-xl ring-1 ring-navy/10">
        {notificationOptions.map((o) => {
          const on = prefs[o.key];
          return (
            <li key={o.key} className="flex items-center justify-between gap-6 p-4 sm:p-5">
              <span id={`n-${o.key}`}>
                <span className="block font-semibold text-navy">{o.label}</span>
                <span className="block text-sm text-muted">{o.body}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-labelledby={`n-${o.key}`}
                onClick={() => {
                  setPrefs((p) => ({ ...p, [o.key]: !p[o.key] }));
                  setMsg(null);
                }}
                className={clsx("relative h-8 w-14 shrink-0 rounded-full transition", on ? "bg-navy" : "bg-navy/15")}
              >
                <span className={clsx("absolute top-1 h-6 w-6 rounded-full shadow transition-all", on ? "left-7 bg-orange" : "left-1 bg-white")} />
                <span className="sr-only">{on ? "On" : "Off"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="text-[13px] text-muted">Demo: preferences are saved, but no emails or SMS messages are sent.</p>
      <SubmitButton loading={loading} loadingText="Saving…" className="sm:w-auto">Save Preferences</SubmitButton>
    </form>
  );
}

export default function ProfilePage() {
  const { user } = useAuth();
  const logOut = useLogout();
  if (!user) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        <Card title="Personal details" intro="Keep your contact details up to date.">
          <DetailsForm user={user} />
        </Card>
        <Card title="Password" intro="Use at least 8 characters with a letter and a number.">
          <PasswordForm />
        </Card>
      </div>
      <div className="space-y-6 lg:col-span-4">
        <Card title="Notifications">
          <NotificationsForm user={user} />
        </Card>
        <Card title="Account">
          <dl className="space-y-3 text-[15px]">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Member since</dt>
              <dd className="font-medium text-navy">{new Date(user.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Account type</dt>
              <dd className="font-medium text-navy">Demo (this browser)</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={logOut}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-navy/15 font-semibold text-navy transition hover:border-danger hover:text-danger"
          >
            <LogOut className="h-4 w-4" aria-hidden /> Log Out
          </button>
        </Card>
      </div>
    </div>
  );
}
