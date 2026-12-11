import type { Metadata } from "next";
import { Suspense } from "react";
import { ForgotForm } from "./ForgotForm";

export const metadata: Metadata = { title: "Forgot Password", robots: { index: false, follow: false } };

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <ForgotForm />
    </Suspense>
  );
}
