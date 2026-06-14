"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { useAppStore, selectCurrentUser } from "@/lib/store/app-store";
import { formatCurrency, formatDate } from "@/lib/utils/order-utils";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ClientDashboardPage() {
  const user = useAppStore(selectCurrentUser);
  const orders = useAppStore((s) =>
    s.orders.filter((o) => o.clientId === user?.id),
  );
  const reminders = useAppStore((s) =>
    s.complianceReminders.filter((c) => c.organizationId === user?.organizationId),
  );
  const messages = useAppStore((s) => s.messages);

  const pendingActions = orders.flatMap((o) =>
    o.missingInformation.map((m) => ({ order: o, action: m })),
  );

  return (
    <div>
      <Topbar
        title={user ? `Hello, ${user.name.split(" ")[0]}` : "Welcome"}
        description="Filings in progress, what we need from you, and recent updates — without the noise."
        actions={
          <Link href="/client/intake" className={cn(buttonVariants({ size: "sm" }))}>
            New request
          </Link>
        }
      />
      <div className="space-y-12 pb-16">
        <section>
          <div className="flex items-end justify-between gap-4 border-b border-border/80 pb-3">
            <h2 className="text-[13px] font-medium text-foreground">Active filings</h2>
            <Link
              href="/client/filings"
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-border/80">
            {orders.length === 0 ? (
              <p className="py-8 text-sm text-muted-foreground">No filings yet.</p>
            ) : (
              orders.map((o) => (
                <Link
                  key={o.id}
                  href={`/client/filings/${o.id}`}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-muted/20"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{o.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Due {formatDate(o.dueAt)} · {formatCurrency(o.totalEstimate)} estimate
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={o.status} />
                    <ArrowRight className="h-4 w-4 text-muted-foreground/50 transition-colors group-hover:text-muted-foreground" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="border-b border-border/80 pb-3 text-[13px] font-medium text-foreground">
              From you
            </h2>
            <div className="space-y-3 pt-4">
              {pendingActions.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing pending. We will notify you here.</p>
              ) : (
                pendingActions.map((p, idx) => (
                  <div
                    key={`${p.order.id}-${idx}`}
                    className="flex items-start justify-between gap-4 border-l-2 border-primary/30 bg-muted/15 py-3 pl-4 pr-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{p.action}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{p.order.title}</p>
                    </div>
                    <Button type="button" size="sm" variant="outline">
                      Upload
                    </Button>
                  </div>
                ))
              )}
            </div>
          </section>

          <section>
            <h2 className="border-b border-border/80 pb-3 text-[13px] font-medium text-foreground">
              Recent updates
            </h2>
            <ul className="divide-y divide-border/80 pt-1">
              {messages
                .filter((m) => m.visibility === "client")
                .slice(0, 5)
                .map((m) => (
                  <li key={m.id} className="py-3 text-sm leading-relaxed">
                    <p className="text-foreground">{m.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(m.createdAt)}</p>
                  </li>
                ))}
            </ul>
          </section>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <section>
            <div className="flex items-end justify-between gap-4 border-b border-border/80 pb-3">
              <h2 className="text-[13px] font-medium text-foreground">Compliance</h2>
              <Link
                href="/client/compliance"
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                Calendar
              </Link>
            </div>
            <ul className="divide-y divide-border/80">
              {reminders.length === 0 ? (
                <li className="py-6 text-sm text-muted-foreground">No upcoming reminders.</li>
              ) : (
                reminders.map((r) => (
                  <li key={r.id} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-sm text-foreground">{r.title}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {formatDate(r.dueDate)}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </section>

          <section className="rounded-lg border border-border/70 bg-muted/10 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[13px] font-medium text-foreground">Document vault</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Certificates, IDs, extracts, receipts, and final packs — organized by filing.
                </p>
              </div>
              <Link
                href="/client/documents"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0")}
              >
                Open
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
