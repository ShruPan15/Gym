import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RequireAuth } from "@/lib/auth/RequireAuth";

export const metadata: Metadata = { title: "My Account", robots: { index: false, follow: false } };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <DashboardShell>{children}</DashboardShell>
    </RequireAuth>
  );
}
