"use client";

import { useMemo, useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { MetricCard } from "@/components/metric-card";
import { useAppStore } from "@/lib/store/app-store";
import { computeSlaRisk, formatDate } from "@/lib/utils/order-utils";
import { ClipboardList, AlertTriangle, CheckCircle2, Hourglass, Ban, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  const orders = useAppStore((s) => s.orders);
  const enriched = orders.map((o) => ({ ...o, internalRiskLevel: computeSlaRisk(o) }));

  const newOrders = enriched.filter((o) => o.status === "draft").length;
  const awaitingDocs = enriched.filter((o) => o.status === "awaiting_documents").length;
  const inProgress = enriched.filter((o) =>
    ["in_review", "filed", "awaiting_registry"].includes(o.status),
  ).length;
  const overdue = enriched.filter((o) => o.internalRiskLevel === "breach").length;
  const completedWeek = enriched.filter((o) => o.status === "completed").length;
  const rejected = enriched.filter((o) => o.status === "rejected").length;
  const slaRisk = enriched.filter((o) => o.internalRiskLevel === "watch").length;

  const [moreOpen, setMoreOpen] = useState(false);

  const breachOrders = useMemo(
    () => enriched.filter((o) => o.internalRiskLevel === "breach").slice(0, 4),
    [enriched],
  );

  return (
    <div>
      <Topbar
        title="Operations"
        description="Queue health first. Open Orders for the full desk."
      />
      <div className="space-y-10 pb-16">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard label="New" value={String(newOrders)} icon={<ClipboardList className="h-4 w-4" />} />
          <MetricCard
            label="Awaiting documents"
            value={String(awaitingDocs)}
            icon={<Hourglass className="h-4 w-4" />}
          />
          <MetricCard
            label="In motion"
            value={String(inProgress)}
            icon={<CheckCircle2 className="h-4 w-4" />}
          />
          <MetricCard
            label="SLA at risk"
            value={String(overdue)}
            hint="Due window in demo data."
            icon={<AlertTriangle className="h-4 w-4" />}
          />
        </div>

        {breachOrders.length > 0 ? (
          <section className="rounded-lg border border-destructive/20 bg-destructive/[0.03] px-4 py-4 sm:px-5">
            <p className="text-[13px] font-medium text-foreground">Needs attention</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {breachOrders.map((o) => (
                <li key={o.id}>
                  <span className="font-medium text-foreground">{o.title}</span>
                  <span className="text-muted-foreground"> · due {formatDate(o.dueAt)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div>
          <button
            type="button"
            className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
          >
            All indicators
            <ChevronDown className={cn("h-4 w-4 transition-transform", moreOpen && "rotate-180")} />
          </button>
          {moreOpen ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard label="Completed (demo)" value={String(completedWeek)} icon={<CheckCircle2 className="h-4 w-4" />} />
              <MetricCard label="Rejected" value={String(rejected)} icon={<Ban className="h-4 w-4" />} />
              <MetricCard label="SLA watch" value={String(slaRisk)} hint="Inside 48h window." icon={<AlertTriangle className="h-4 w-4" />} />
              <MetricCard label="Revenue" value="—" hint="Connect billing when ready." />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
