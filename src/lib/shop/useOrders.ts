"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { ORDERS_EVENT, ORDERS_KEY, userOrders, type Order } from "./orders";

export function useOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [, setTick] = useState(0);
  const refresh = useCallback(() => setOrders(user ? userOrders(user.id) : []), [user]);
  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => e.key === ORDERS_KEY && refresh();
    window.addEventListener(ORDERS_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    const t = setInterval(() => setTick((n) => n + 1), 30_000); // time-based status updates
    return () => {
      window.removeEventListener(ORDERS_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
      clearInterval(t);
    };
  }, [refresh]);
  return { orders: orders ?? [], ready: orders !== null, refresh };
}
