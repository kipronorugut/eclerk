import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils/order-utils";
import { cn } from "@/lib/utils";

export function FeeBreakdown({
  professionalFee,
  disbursement,
  rushFee,
  tax,
  total,
  className,
}: {
  professionalFee: number;
  disbursement: number;
  rushFee: number;
  tax: number;
  total: number;
  className?: string;
}) {
  const rows = [
    { label: "Professional fee", value: professionalFee },
    { label: "Disbursements (est.)", value: disbursement },
    { label: "Rush / priority", value: rushFee },
    { label: "Tax (if applicable)", value: tax },
  ];
  return (
    <div
      className={cn(
        "rounded-lg border border-border/70 bg-card px-4 py-3.5 sm:px-5",
        className,
      )}
    >
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        Fee estimate
      </p>
      <div className="mt-4 space-y-3 text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">{r.label}</span>
            <span className="font-medium tabular-nums text-foreground">
              {formatCurrency(r.value)}
            </span>
          </div>
        ))}
      </div>
      <Separator className="my-4" />
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>Total (estimate)</span>
        <span className="tabular-nums">{formatCurrency(total)}</span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Final invoicing may adjust for scope changes, registry fees, and disbursement actuals.
      </p>
    </div>
  );
}
