"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useNextParam } from "@/components/auth/useNextParam";
import { Checkbox, FormAlert, PasswordField, SubmitButton, TextField } from "@/components/forms/Field";
import { useAuth } from "@/lib/auth/AuthProvider";
import { consumeExpiredFlag, DEMO_ACCOUNT } from "@/lib/auth/service";
import { AuthError } from "@/lib/auth/types";
import { validate } from "@/lib/auth/validation";

export function LoginForm() {
  const { status, logIn } = useAuth();
  const router = useRouter();
  const { next, intent, withNext, params } = useNextParam();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState<{ tone: "info" | "success"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  // Explain why the visitor is here.
  useEffect(() => {
    if (consumeExpiredFlag()) setNotice({ tone: "info", text: "Your session has expired. Please log in again." });
    else if (params.get("loggedout") === "1") setNotice({ tone: "success", text: "You've been logged out. See you soon." });
    else if (params.get("reset") === "1") setNotice({ tone: "success", text: "Your password has been updated. Log in with your new password." });
    else if (params.get("reason") === "auth") setNotice({ tone: "info", text: "Please log in to continue." });
  }, [params]);

  // Already signed in? Continue to where they were going.
  useEffect(() => {
    if (status === "authenticated" && !loading) router.replace(next);
  }, [status, loading, next, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const errs = { email: validate.email(email), password: password ? "" : "Enter your password." };
    setErrors(errs);
    setFormError("");
    if (errs.email || errs.password) {
      (errs.email ? emailRef.current : document.getElementById("login-password"))?.focus();
      return;
    }
    setLoading(true);
    try {
      await logIn(email, password, remember);
      router.replace(next);
    } catch (err) {
      setFormError(err instanceof AuthError ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const useDemo = () => {
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
    setErrors({});
    setFormError("");
  };

  return (
    <AuthShell
      title="Welcome back."
      intro={intent ?? "Log in to manage your membership, book classes and track your orders."}
      aside={{ title: <>Show up. <span className="text-orange">Get stronger.</span></>, points: ["Book classes in seconds", "Manage your membership", "Track shop orders for pickup"] }}
    >
      <form noValidate onSubmit={onSubmit} className="space-y-5">
        {notice && <FormAlert tone={notice.tone} onDismiss={() => setNotice(null)}>{notice.text}</FormAlert>}
        {formError && <FormAlert tone="error">{formError}</FormAlert>}

        <TextField
          ref={emailRef}
          label="Email address"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => email && setErrors((x) => ({ ...x, email: validate.email(email) }))}
          error={errors.email}
        />
        <PasswordField
          id="login-password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Checkbox label="Remember me" checked={remember} onChange={setRemember} />
          <Link href={withNext("/forgot-password")} className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
            Forgot password?
          </Link>
        </div>

        <SubmitButton loading={loading} loadingText="Logging in…">Log In</SubmitButton>

        <button
          type="button"
          onClick={useDemo}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-navy/15 text-sm font-semibold text-navy transition hover:border-navy"
        >
          <Sparkles className="h-4 w-4 text-orange-600" aria-hidden /> Use the demo account
        </button>

        <p className="text-center text-[15px] text-muted">
          New to Iron Harbor?{" "}
          <Link href={withNext("/signup")} className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
