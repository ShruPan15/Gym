import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAuth } from "@/lib/auth/RequireAuth";
import { CheckoutFlow } from "./CheckoutFlow";

export const metadata: Metadata = { title: "Membership Checkout", robots: { index: false, follow: false } };

export default function CheckoutPage() {
  return (
    <Suspense>
      <RequireAuth>
        <CheckoutFlow />
      </RequireAuth>
    </Suspense>
  );
}
