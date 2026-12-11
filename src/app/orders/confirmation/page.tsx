import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAuth } from "@/lib/auth/RequireAuth";
import { OrderConfirmation } from "@/components/shop/OrderConfirmation";

export const metadata: Metadata = { title: "Order Confirmed", robots: { index: false, follow: false } };

export default function OrderConfirmationPage() {
  return (
    <Suspense>
      <RequireAuth>
        <OrderConfirmation />
      </RequireAuth>
    </Suspense>
  );
}
