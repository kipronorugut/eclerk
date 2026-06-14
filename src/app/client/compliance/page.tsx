"use client";

import { Topbar } from "@/components/layout/topbar";
import { useAppStore, selectCurrentUser } from "@/lib/store/app-store";
import { formatDate } from "@/lib/utils/order-utils";

export default function ClientCompliancePage() {
  const user = useAppStore(selectCurrentUser);
  const items = useAppStore((s) =>
    s.complianceReminders.filter((c) => c.organizationId === user?.organizationId),
  );

  return (
    <div>
      <Topbar
        title="Compliance"
        description="Upcoming returns, renewals, and registry obligations for your entities."
      />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {items.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-border bg-card p-5 text-sm shadow-soft"
          >
            <p className="font-medium text-foreground">{c.title}</p>
            <p className="mt-1 text-muted-foreground">Due {formatDate(c.dueDate)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
