import type { FilingOrderStatus } from "@/lib/types/domain";
import { cn } from "@/lib/utils";

/** Restrained pills: neutral surfaces + single accent family */
const styles: Record<FilingOrderStatus, string> = {
  draft: "border-border bg-muted/50 text-muted-foreground",
  awaiting_documents: "border-primary/25 bg-primary/[0.06] text-foreground",
  in_review: "border-primary/25 bg-primary/[0.06] text-foreground",
  filed: "border-border bg-muted/40 text-foreground",
  awaiting_registry: "border-border bg-muted/40 text-foreground",
  completed: "border-border bg-foreground/[0.06] text-foreground",
  rejected: "border-destructive/25 bg-destructive/[0.06] text-destructive",
  on_hold: "border-border bg-muted/50 text-muted-foreground",
};

const labels: Record<FilingOrderStatus, string> = {
  draft: "Draft",
  awaiting_documents: "Awaiting documents",
  in_review: "In review",
  filed: "Filed",
  awaiting_registry: "Awaiting registry",
  completed: "Completed",
  rejected: "Rejected",
  on_hold: "On hold",
};

export function StatusBadge({
  status,
  className,
}: {
  status: FilingOrderStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none tracking-tight",
        styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}

export function SlaRiskBadge({
  risk,
}: {
  risk: "none" | "watch" | "breach";
}) {
  const map = {
    none: "border-border bg-muted/40 text-muted-foreground",
    watch: "border-amber-500/25 bg-amber-500/[0.07] text-amber-950 dark:text-amber-100",
    breach: "border-destructive/30 bg-destructive/[0.08] text-destructive",
  } as const;
  const label = risk === "none" ? "SLA on track" : risk === "watch" ? "SLA watch" : "SLA at risk";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none tracking-tight",
        map[risk],
      )}
    >
      {label}
    </span>
  );
}
