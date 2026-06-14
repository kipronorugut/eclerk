"use client";

import { AppShell } from "@/components/layout/app-shell";
import { adminNav } from "@/lib/constants/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell navItems={adminNav} productLabel="Operations">
      {children}
    </AppShell>
  );
}
