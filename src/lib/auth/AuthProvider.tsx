"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as svc from "./service";
import type { User } from "./types";

type Status = "loading" | "authenticated" | "anonymous";

interface AuthCtx {
  status: Status;
  user: User | null;
  signUp: typeof svc.signUp;
  logIn: typeof svc.logIn;
  logOut: () => void;
  updateProfile: (patch: Parameters<typeof svc.updateProfile>[1]) => Promise<User>;
  changePassword: (current: string, next: string) => Promise<void>;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  const refresh = useCallback(() => {
    const u = svc.currentUser();
    setUser(u);
    setStatus(u ? "authenticated" : "anonymous");
  }, []);

  useEffect(() => {
    refresh();
    svc.seedDemoAccount().catch(() => {});
    // Keep tabs in sync (log out in one tab → logged out everywhere).
    const onStorage = (e: StorageEvent) => {
      if (!e.key || Object.values(svc.STORAGE_KEYS).includes(e.key)) refresh();
    };
    window.addEventListener("storage", onStorage);
    // Re-check expiry when the tab regains focus.
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  const value = useMemo<AuthCtx>(
    () => ({
      status,
      user,
      signUp: async (input) => {
        const u = await svc.signUp(input);
        setUser(u);
        setStatus("authenticated");
        return u;
      },
      logIn: async (email, password, remember) => {
        const u = await svc.logIn(email, password, remember);
        setUser(u);
        setStatus("authenticated");
        return u;
      },
      logOut: () => {
        svc.logOut();
        setUser(null);
        setStatus("anonymous");
      },
      updateProfile: async (patch) => {
        if (!user) throw new Error("Not signed in");
        const u = await svc.updateProfile(user.id, patch);
        setUser(u);
        return u;
      },
      changePassword: async (current, next) => {
        if (!user) throw new Error("Not signed in");
        await svc.changePassword(user.id, current, next);
      },
    }),
    [status, user],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
