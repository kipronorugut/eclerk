import Link from "next/link";
import type { FilingOrder } from "@/lib/types/domain";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge, SlaRiskBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/utils/order-utils";
import { cn } from "@/lib/utils";

export function OrderTable({
  orders,
  usersById,
  hrefBase,
  actionLabel = "Open",
}: {
  orders: FilingOrder[];
  usersById: Record<string, string>;
  hrefBase: string;
  actionLabel?: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border/70 bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-border/80 hover:bg-transparent">
            <TableHead className="h-10 w-[100px] text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Ref
            </TableHead>
            <TableHead className="h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Matter
            </TableHead>
            <TableHead className="hidden h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground lg:table-cell">
              Jurisdiction
            </TableHead>
            <TableHead className="h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Status
            </TableHead>
            <TableHead className="hidden h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground md:table-cell">
              SLA
            </TableHead>
            <TableHead className="hidden h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground xl:table-cell">
              Updated
            </TableHead>
            <TableHead className="h-10 text-right text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              <span className="sr-only">Open</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id} className="border-border/60 hover:bg-muted/30">
              <TableCell className="font-mono text-[11px] text-muted-foreground">
                {o.id.replace("ord_", "").slice(0, 8).toUpperCase()}
              </TableCell>
              <TableCell>
                <div className="text-sm font-medium text-foreground">{o.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {o.assignedOwnerId ? usersById[o.assignedOwnerId] ?? "Unassigned" : "Unassigned"}
                </div>
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                {o.jurisdiction}
              </TableCell>
              <TableCell>
                <StatusBadge status={o.status} />
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <SlaRiskBadge risk={o.internalRiskLevel} />
              </TableCell>
              <TableCell className="hidden text-xs text-muted-foreground xl:table-cell">
                {formatDate(o.updatedAt)}
              </TableCell>
              <TableCell className="text-right">
                <Link
                  href={`${hrefBase}/${o.id}`}
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-foreground")}
                  aria-label={`Open order ${o.title}`}
                >
                  {actionLabel}
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
