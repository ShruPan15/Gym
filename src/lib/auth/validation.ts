/** Shared form validation for auth and profile forms. Returns an error message or "". */
export const validate = {
  required: (v: string, label: string) => (v.trim() ? "" : `Enter your ${label}.`),
  email: (v: string) =>
    !v.trim() ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, like name@example.com.",
  password: (v: string) =>
    !v ? "Create a password." : passwordRules.every((r) => r.test(v)) ? "" : "Your password doesn't meet all the requirements below.",
  confirm: (v: string, original: string) => (!v ? "Confirm your password." : v === original ? "" : "Passwords don't match."),
  phone: (v: string) => (!v.trim() || /^[+()\d\s-]{7,20}$/.test(v.trim()) ? "" : "Enter a valid phone number."),
};

export const passwordRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "A letter", test: (v: string) => /[a-z]/i.test(v) },
  { label: "A number", test: (v: string) => /\d/.test(v) },
];

/** Only allow same-site relative redirects after login (prevents open redirects). */
export function safeNext(next: string | null, fallback = "/dashboard") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
