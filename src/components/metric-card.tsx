import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
}) {
  return (
    <Card size="sm" className="border-border/70 shadow-none transition-colors hover:border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5">
        <CardTitle className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </CardTitle>
        {icon ? <div className="text-muted-foreground/70 [&_svg]:size-3.5">{icon}</div> : null}
      </CardHeader>
      <CardContent>
        <div className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">
          {value}
        </div>
        {hint ? (
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
