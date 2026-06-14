"use client";

import { Topbar } from "@/components/layout/topbar";
import { useAppStore, selectCurrentUser } from "@/lib/store/app-store";
import { formatCurrency } from "@/lib/utils/order-utils";

export default function ClientBillingPage() {
  const user = useAppStore(selectCurrentUser);
  const invoices = useAppStore((s) =>
    s.invoices.filter((i) => {
      const o = s.orders.find((x) => x.id === i.orderId);
      return o?.clientId === user?.id;
    }),
  );

  return (
    <div>
      <Topbar
        title="Billing"
        description="Invoices are draft until reviewed by your administrator."
      />
      <div className="space-y-3 px-4 py-8 lg:px-8">
        {invoices.map((inv) => (
          <div
            key={inv.id}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-5 text-sm shadow-soft sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-medium text-foreground">Invoice {inv.id}</p>
              <p className="text-xs capitalize text-muted-foreground">{inv.status}</p>
            </div>
            <p className="text-lg font-semibold tabular-nums">
              {formatCurrency(inv.total)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
