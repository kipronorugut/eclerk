import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date?: string | null;
  state: "complete" | "current" | "upcoming";
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="space-y-0">
      {items.map((item, idx) => (
        <li key={item.id} className="relative flex gap-4 pb-8 last:pb-0">
          {idx < items.length - 1 ? (
            <span
              className="absolute left-[11px] top-6 h-[calc(100%-0.5rem)] w-px bg-border"
              aria-hidden
            />
          ) : null}
          <div className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-background">
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                item.state === "complete" && "bg-primary",
                item.state === "current" && "bg-primary ring-4 ring-primary/15",
                item.state === "upcoming" && "bg-muted-foreground/25",
              )}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{item.title}</p>
            {item.description ? (
              <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
            ) : null}
            {item.date ? (
              <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
