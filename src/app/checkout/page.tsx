import type { Metadata } from "next";
import { Suspense } from "react";
import { RequireAuth } from "@/lib/auth/RequireAuth";
import { ShopCheckout } from "@/components/shop/ShopCheckout";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default function CheckoutPage() {
  return (
    <Suspense>
      <RequireAuth>
        <ShopCheckout />
      </RequireAuth>
    </Suspense>
  );
}
