"use client";

import Link from "next/link";
import { Topbar } from "@/components/layout/topbar";
import { StatusBadge } from "@/components/status-badge";
import { useAppStore, selectCurrentUser } from "@/lib/store/app-store";
import { formatCurrency, formatDate } from "@/lib/utils/order-utils";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ClientFilingsPage() {
  const user = useAppStore(selectCurrentUser);
  const orders = useAppStore((s) => s.orders.filter((o) => o.clientId === user?.id));

  return (
    <div>
      <Topbar
        title="My filings"
        description="Status, fees, and what we still need — in one list."
      />
      <div className="divide-y divide-border/80 border-t border-border/80">
        {orders.length === 0 ? (
          <p className="py-12 text-sm text-muted-foreground">
            No filings yet. Start a request from Overview.
          </p>
        ) : (
          orders.map((o) => (
            <Link
              key={o.id}
              href={`/client/filings/${o.id}`}
              className="group flex flex-col gap-3 py-5 transition-colors hover:bg-muted/15 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{o.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {o.jurisdiction} · Updated {formatDate(o.updatedAt)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <StatusBadge status={o.status} />
                <span className="text-sm font-medium tabular-nums text-foreground">
                  {formatCurrency(o.totalEstimate)}
                </span>
                <span
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "text-muted-foreground",
                  )}
                >
                  View
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
