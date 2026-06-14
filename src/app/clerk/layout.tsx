"use client";

import { AppShell } from "@/components/layout/app-shell";
import { clerkNav } from "@/lib/constants/navigation";

export default function ClerkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell navItems={clerkNav} productLabel="Desk">
      {children}
    </AppShell>
  );
}
