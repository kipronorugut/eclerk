import Link from "next/link";
import type { Task } from "@/lib/types/domain";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/utils/order-utils";
import { cn } from "@/lib/utils";

export function TaskCard({
  task,
  orderTitle,
  href,
}: {
  task: Task;
  orderTitle: string;
  href: string;
}) {
  return (
    <div className="rounded-lg border border-border/70 bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">{task.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{orderTitle}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{task.description}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
          <span className="rounded-full border border-border bg-muted/30 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            {task.priority} priority
          </span>
          <span className="text-xs tabular-nums text-muted-foreground">Due {formatDate(task.dueAt)}</span>
          <span className="text-xs capitalize text-muted-foreground">{task.status.replace("_", " ")}</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-4">
        <Link href={href} className={cn(buttonVariants({ variant: "default", size: "sm" }))}>
          Continue
        </Link>
        <button
          type="button"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          onClick={() => {}}
        >
          Upload evidence
        </button>
      </div>
    </div>
  );
}
