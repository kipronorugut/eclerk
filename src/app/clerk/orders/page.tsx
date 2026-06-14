"use client";

import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { StatusBadge } from "@/components/status-badge";
import { useAppStore } from "@/lib/store/app-store";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ClerkOrdersPage() {
  const userId = useAppStore((s) => s.currentUserId);
  const orders = useAppStore((s) =>
    s.orders.filter((o) => o.assignedOwnerId === userId),
  );

  return (
    <div>
      <Topbar
        title="Assigned orders"
        description="Orders where you are the filing owner in the operations queue."
      />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {orders.map((o) => (
          <div
            key={o.id}
            className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">{o.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{o.jurisdiction}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={o.status} />
              <Link
                href={`/admin/orders/${o.id}`}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Open workspace
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
