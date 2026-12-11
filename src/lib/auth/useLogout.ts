"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export const LOGGED_OUT_FLAG = "ihf.loggedOut";

/** Log out deliberately and land on the login page with a confirmation. */
export function useLogout() {
  const { logOut } = useAuth();
  const router = useRouter();
  return () => {
    sessionStorage.setItem(LOGGED_OUT_FLAG, "1");
    logOut();
    router.replace("/login?loggedout=1");
  };
}
