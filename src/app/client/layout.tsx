"use client";

import { AppShell } from "@/components/layout/app-shell";
import { clientNav } from "@/lib/constants/navigation";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell navItems={clientNav} productLabel="Client">
      {children}
    </AppShell>
  );
}
