import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAuth } from "@/lib/auth/RequireAuth";
import { Confirmation } from "./Confirmation";

export const metadata: Metadata = { title: "Membership Confirmed", robots: { index: false, follow: false } };

export default function ConfirmationPage() {
  return (
    <Suspense>
      <RequireAuth>
        <Confirmation />
      </RequireAuth>
    </Suspense>
  );
}
