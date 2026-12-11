"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import * as svc from "./service";
import type { BillingRecord } from "./types";

/** The signed-in member's membership and test payments, kept in sync across tabs. */
export function useBilling() {
  const { user } = useAuth();
  const [billing, setBilling] = useState<BillingRecord | null>(null);

  const refresh = useCallback(() => {
    setBilling(user ? svc.getBilling(user.id) : null);
  }, [user]);

  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => e.key === svc.BILLING_KEY && refresh();
    window.addEventListener(svc.BILLING_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(svc.BILLING_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, [refresh]);

  return { billing, membership: billing?.membership ?? null, payments: billing?.payments ?? [], ready: billing !== null, refresh };
}
