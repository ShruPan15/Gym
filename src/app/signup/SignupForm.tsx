"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { useNextParam } from "@/components/auth/useNextParam";
import { Checkbox, FormAlert, PasswordField, SubmitButton, TextField } from "@/components/forms/Field";
import { useAuth } from "@/lib/auth/AuthProvider";
import { AuthError } from "@/lib/auth/types";
import { passwordRules, validate } from "@/lib/auth/validation";

type Key = "firstName" | "lastName" | "email" | "password" | "confirm" | "terms";
const order: Key[] = ["firstName", "lastName", "email", "password", "confirm", "terms"];

export function SignupForm() {
  const { status, signUp } = useAuth();
  const router = useRouter();
  const { next, intent, withNext } = useNextParam();

  const [v, setV] = useState({ firstName: "", lastName: "", email: "", password: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Key, React.ReactNode>>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && !loading) router.replace(next);
  }, [status, loading, next, router]);

  const check = (k: Key, val = k === "terms" ? "" : v[k as keyof typeof v]): string => {
    switch (k) {
      case "firstName": return validate.required(val, "first name");
      case "lastName": return validate.required(val, "last name");
      case "email": return validate.email(val);
      case "password": return validate.password(val);
      case "confirm": return validate.confirm(val, v.password);
      case "terms": return terms ? "" : "Please accept the Terms and Privacy Policy to continue.";
    }
  };

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const blur = (k: keyof typeof v) => () => v[k] && setErrors((x) => ({ ...x, [k]: check(k) }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const errs = Object.fromEntries(order.map((k) => [k, check(k)])) as Record<Key, string>;
    setErrors(errs);
    setFormError("");
    const first = order.find((k) => errs[k]);
    if (first) {
      document.getElementById(`signup-${first}`)?.focus();
      return;
    }
    setLoading(true);
    try {
      await signUp({ firstName: v.firstName, lastName: v.lastName, email: v.email, password: v.password });
      router.replace(next);
    } catch (err) {
      if (err instanceof AuthError && err.code === "email_taken") {
        setErrors((x) => ({
          ...x,
          email: (
            <>
              An account with this email already exists.{" "}
              <Link href={withNext("/login")} className="underline">Log in instead</Link>
            </>
          ),
        }));
        document.getElementById("signup-email")?.focus();
      } else setFormError("We couldn't create your account. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account."
      intro={intent ?? "Join in under a minute. Then choose a membership, book classes and shop for pickup."}
      image="/images/about-community.webp"
      aside={{ title: <>Your strongest chapter <span className="text-orange">starts here.</span></>, points: ["Plans from $29 a month", "Coached classes for every level", "A community that keeps you going"] }}
    >
      <form noValidate onSubmit={onSubmit} className="space-y-5">
        {formError && <FormAlert tone="error">{formError}</FormAlert>}
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="signup-firstName" label="First name" autoComplete="given-name" value={v.firstName} onChange={set("firstName")} onBlur={blur("firstName")} error={errors.firstName} />
          <TextField id="signup-lastName" label="Last name" autoComplete="family-name" value={v.lastName} onChange={set("lastName")} onBlur={blur("lastName")} error={errors.lastName} />
        </div>
        <TextField
          id="signup-email"
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={v.email}
          onChange={set("email")}
          onBlur={blur("email")}
          error={errors.email}
        />
        <PasswordField
          id="signup-password"
          label="Password"
          autoComplete="new-password"
          value={v.password}
          onChange={set("password")}
          onBlur={blur("password")}
          error={errors.password}
          rules={passwordRules}
        />
        <PasswordField
          id="signup-confirm"
          label="Confirm password"
          autoComplete="new-password"
          value={v.confirm}
          onChange={set("confirm")}
          onBlur={blur("confirm")}
          error={errors.confirm}
        />
        <Checkbox
          id="signup-terms"
          checked={terms}
          onChange={(c) => {
            setTerms(c);
            if (c) setErrors((x) => ({ ...x, terms: undefined }));
          }}
          error={errors.terms}
          label={
            <>
              I agree to the{" "}
              <Link href="/terms" className="font-semibold text-navy underline underline-offset-2">Terms &amp; Conditions</Link> and{" "}
              <Link href="/privacy" className="font-semibold text-navy underline underline-offset-2">Privacy Policy</Link>.
            </>
          }
        />
        <SubmitButton loading={loading} loadingText="Creating your account…">Create Account</SubmitButton>
        <p className="text-center text-[15px] text-muted">
          Already have an account?{" "}
          <Link href={withNext("/login")} className="font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
