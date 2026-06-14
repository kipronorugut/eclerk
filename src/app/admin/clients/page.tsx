"use client";

import { Topbar } from "@/components/layout/topbar";
import { useAppStore } from "@/lib/store/app-store";

export default function AdminClientsPage() {
  const orgs = useAppStore((s) => s.organizations);

  return (
    <div>
      <Topbar title="Clients" description="Organizations on the filing desk." />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {orgs.map((o) => (
          <div
            key={o.id}
            className="rounded-2xl border border-border bg-card p-5 text-sm shadow-soft"
          >
            <p className="font-medium text-foreground">{o.name}</p>
            <p className="mt-1 text-muted-foreground capitalize">{o.type.replace("_", " ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
