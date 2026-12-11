"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { BOOKINGS_EVENT, BOOKINGS_KEY, userBookings, type Booking } from "./service";

/** Re-renders whenever bookings change (this tab or another). `version` lets views recompute availability. */
export function useBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => {
    setBookings(user ? userBookings(user.id) : []);
    setVersion((v) => v + 1);
  }, [user]);

  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => e.key === BOOKINGS_KEY && refresh();
    window.addEventListener(BOOKINGS_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    // Keep "closed" / "completed" states fresh as time passes.
    const t = setInterval(refresh, 60_000);
    return () => {
      window.removeEventListener(BOOKINGS_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
      clearInterval(t);
    };
  }, [refresh]);

  return { bookings, version, refresh };
}
