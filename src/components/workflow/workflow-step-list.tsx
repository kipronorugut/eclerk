import type { WorkflowStep } from "@/lib/types/domain";
import { cn } from "@/lib/utils";

export function WorkflowStepList({ steps }: { steps: WorkflowStep[] }) {
  return (
    <ul className="space-y-2">
      {steps.map((s, idx) => (
        <li
          key={s.id}
          className={cn(
            "rounded-xl border border-border bg-card px-4 py-3 text-sm",
            s.status === "completed" && "border-emerald-200 bg-emerald-50/40",
            s.status === "in_progress" && "border-primary/25 bg-primary/5",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-foreground">
                {idx + 1}. {s.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.description}</p>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[11px] capitalize text-muted-foreground">
              {s.status.replace("_", " ")}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
