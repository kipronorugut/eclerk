"use client";

import { useParams } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store/app-store";
import { formatDate } from "@/lib/utils/order-utils";

export default function ClerkTaskDetailPage() {
  const params = useParams<{ id: string }>();
  const task = useAppStore((s) => s.tasks.find((t) => t.id === params.id));
  const order = useAppStore((s) => s.orders.find((o) => o.id === task?.orderId));
  const updateTaskStatus = useAppStore((s) => s.updateTaskStatus);

  if (!task || !order) {
    return <div className="py-16 text-sm text-muted-foreground">Task not found.</div>;
  }

  return (
    <div>
      <Topbar
        title={task.title}
        description={`${order.title} · Due ${formatDate(task.dueAt)}`}
      />
      <div className="max-w-app space-y-8 pb-16">
        <section className="rounded-lg border border-border/70 bg-card p-5 sm:p-6">
          <h2 className="text-[13px] font-medium text-foreground">What to do</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{task.description}</p>
        </section>

        <section className="rounded-lg border border-border/70 bg-muted/10 p-5 sm:p-6">
          <h2 className="text-[13px] font-medium text-foreground">Matter</h2>
          <p className="mt-2 text-sm text-foreground">{order.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">Client status: {order.clientVisibleStatus}</p>
        </section>

        <section className="rounded-lg border border-border/70 bg-card p-5 sm:p-6">
          <Label className="text-[13px] font-medium">Registry reference</Label>
          <Textarea
            className="mt-2 resize-none bg-background"
            rows={2}
            placeholder="Acknowledgement or reference from the registry"
          />
        </section>

        <section className="rounded-lg border border-border/70 bg-card p-5 sm:p-6">
          <Label className="text-[13px] font-medium">Proof / evidence</Label>
          <Button type="button" className="mt-3" variant="outline" size="sm">
            Choose file (demo)
          </Button>
        </section>

        <section className="rounded-lg border border-border/70 bg-card p-5 sm:p-6">
          <Label className="text-[13px] font-medium">Internal notes</Label>
          <Textarea
            className="mt-2 resize-none bg-background"
            rows={3}
            placeholder="Operations-only notes for this task"
          />
        </section>

        <Button type="button" onClick={() => updateTaskStatus(task.id, "completed")}>
          Mark complete
        </Button>
      </div>
    </div>
  );
}
