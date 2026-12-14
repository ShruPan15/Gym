"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, MailCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useNextParam } from "@/components/auth/useNextParam";
import { SubmitButton, TextField } from "@/components/forms/Field";
import { requestPasswordReset } from "@/lib/auth/service";
import { validate } from "@/lib/auth/validation";

export function ForgotForm() {
  const { withNext } = useNextParam();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState<{ email: string; token: string | null } | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const err = validate.email(email);
    setError(err);
    if (err) {
      document.getElementById("forgot-email")?.focus();
      return;
    }
    setLoading(true);
    const token = await requestPasswordReset(email);
    setSent({ email: email.trim(), token });
    setLoading(false);
  };

  return (
    <AuthShell
      title={sent ? "Check your inbox." : "Forgot your password?"}
      intro={sent ? undefined : "Enter the email you signed up with and we'll send you a link to reset it."}
      image="/images/class-yoga.webp"
      aside={{ title: <>Back on track <span className="text-orange">in a minute.</span></>, points: ["Secure, single-use reset link", "Link expires after 30 minutes", "Your bookings and orders stay safe"] }}
    >
      {sent ? (
        <div className="space-y-6" role="status">
          <div className="flex items-start gap-4 rounded-xl bg-[#e7f6ee] p-5 text-[#0f6a3c]">
            <MailCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
            <p className="text-[15px] leading-relaxed">
              If an account exists for <strong>{sent.email}</strong>, a password reset link has been created. It expires in 30 minutes.
            </p>
          </div>

          <div className="rounded-xl border border-dashed border-orange/60 bg-orange-50 p-5">
            <p className="text-sm font-semibold text-navy">Demo mode: no email is sent</p>
            {sent.token ? (
              <>
                <p className="mt-1 text-sm text-charcoal/80">In the live site this link would arrive by email. For this preview, open it here:</p>
                <Link
                  href={`/reset-password?token=${sent.token}`}
                  className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-harbor"
                >
                  <KeyRound className="h-4 w-4 text-orange" aria-hidden /> Open reset link
                </Link>
              </>
            ) : (
              <p className="mt-1 text-sm text-charcoal/80">
                No demo account uses this email in this browser, so no link was created. Check the address, or create an account.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
            <button type="button" onClick={() => setSent(null)} className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">
              Use a different email
            </button>
            <Link href={withNext("/login")} className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">
              Back to log in
            </Link>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} className="space-y-5">
          <TextField
            id="forgot-email"
            label="Email address"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            error={error}
          />
          <SubmitButton loading={loading} loadingText="Sending link…">Send Reset Link</SubmitButton>
          <Link href={withNext("/login")} className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:text-orange-600">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to log in
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
