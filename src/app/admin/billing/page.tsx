"use client";

import { Topbar } from "@/components/layout/topbar";
import { useAppStore } from "@/lib/store/app-store";
import { formatCurrency } from "@/lib/utils/order-utils";

export default function AdminBillingPage() {
  const invoices = useAppStore((s) => s.invoices);

  return (
    <div>
      <Topbar title="Billing" description="Draft invoices across active orders." />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {invoices.map((i) => (
          <div
            key={i.id}
            className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 text-sm shadow-soft"
          >
            <div>
              <p className="font-medium text-foreground">{i.id}</p>
              <p className="text-xs capitalize text-muted-foreground">{i.status}</p>
            </div>
            <p className="text-lg font-semibold tabular-nums">{formatCurrency(i.total)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
