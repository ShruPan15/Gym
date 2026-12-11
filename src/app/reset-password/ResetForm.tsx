"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { FormAlert, PasswordField, SubmitButton } from "@/components/forms/Field";
import { buttonClass } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth/AuthProvider";
import { checkResetToken, resetPassword } from "@/lib/auth/service";
import { AuthError } from "@/lib/auth/types";
import { passwordRules, validate } from "@/lib/auth/validation";

export function ResetForm() {
  const token = useSearchParams().get("token") ?? "";
  const router = useRouter();
  const { logOut } = useAuth();
  const [state, setState] = useState<"checking" | "valid" | "invalid" | "expired">("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setState(token ? checkResetToken(token) : "invalid");
  }, [token]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const errs = { password: validate.password(password), confirm: validate.confirm(confirm, password) };
    setErrors(errs);
    if (errs.password || errs.confirm) {
      document.getElementById(errs.password ? "reset-password" : "reset-confirm")?.focus();
      return;
    }
    setLoading(true);
    try {
      await resetPassword(token, password);
      logOut();
      router.replace("/login?reset=1");
    } catch (err) {
      setFormError(err instanceof AuthError ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const bad = state === "invalid" || state === "expired";

  return (
    <AuthShell
      title={bad ? "Link not valid." : "Choose a new password."}
      intro={bad ? undefined : "Pick something you haven't used here before."}
      image="/images/class-yoga.webp"
      aside={{ title: <>Back on track <span className="text-orange">in a minute.</span></>, points: ["Secure, single-use reset link", "You'll be asked to log in again", "Your bookings and orders stay safe"] }}
    >
      {state === "checking" ? (
        <p className="flex items-center gap-2 text-muted" role="status">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Checking your link…
        </p>
      ) : bad ? (
        <div className="space-y-6">
          <FormAlert tone="error">
            {state === "expired"
              ? "This reset link has expired. Links are valid for 30 minutes."
              : "This reset link is invalid or has already been used."}
          </FormAlert>
          <Link href="/forgot-password" className={buttonClass("dark", "lg", "w-full")}>Request a New Link</Link>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} className="space-y-5">
          {formError && <FormAlert tone="error">{formError}</FormAlert>}
          <PasswordField
            id="reset-password"
            label="New password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            rules={passwordRules}
          />
          <PasswordField
            id="reset-confirm"
            label="Confirm new password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
          />
          <SubmitButton loading={loading} loadingText="Saving…">Update Password</SubmitButton>
        </form>
      )}
    </AuthShell>
  );
}
