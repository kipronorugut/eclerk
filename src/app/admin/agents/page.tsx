"use client";

import { Topbar } from "@/components/layout/topbar";
import { useAppStore } from "@/lib/store/app-store";

export default function AdminAgentsPage() {
  const agents = useAppStore((s) =>
    s.users.filter((u) => u.role === "agent" || u.role === "clerk" || u.role === "reviewer"),
  );

  return (
    <div>
      <Topbar title="Agents & clerks" description="Field operators with assignments." />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {agents.map((u) => (
          <div
            key={u.id}
            className="rounded-2xl border border-border bg-card p-5 text-sm shadow-soft"
          >
            <p className="font-medium text-foreground">{u.name}</p>
            <p className="mt-1 text-muted-foreground">
              {u.email} · {u.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
