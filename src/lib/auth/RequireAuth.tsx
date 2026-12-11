"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { LOGGED_OUT_FLAG } from "./useLogout";

/** Client-side route protection: sends anonymous visitors to log in, then back here. */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "anonymous") {
      // A deliberate logout handles its own redirect.
      if (sessionStorage.getItem(LOGGED_OUT_FLAG)) {
        sessionStorage.removeItem(LOGGED_OUT_FLAG);
        return;
      }
      const next = pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}&reason=auth`);
    }
  }, [status, pathname, router]);

  if (status !== "authenticated") {
    return (
      <div className="grid min-h-[70svh] place-items-center bg-off-white" role="status" aria-live="polite">
        <span className="flex items-center gap-3 text-muted">
          <Loader2 className="h-5 w-5 animate-spin text-orange-600" aria-hidden />
          {status === "loading" ? "Checking your account…" : "Redirecting to log in…"}
        </span>
      </div>
    );
  }
  return <>{children}</>;
}
