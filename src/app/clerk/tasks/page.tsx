"use client";

import { Topbar } from "@/components/layout/topbar";
import { TaskCard } from "@/components/task-card";
import { useAppStore } from "@/lib/store/app-store";

export default function ClerkTasksPage() {
  const tasks = useAppStore((s) =>
    s.tasks.filter((t) => t.assignedTo === s.currentUserId),
  );
  const orders = useAppStore((s) => s.orders);
  const titles = Object.fromEntries(orders.map((o) => [o.id, o.title]));

  return (
    <div>
      <Topbar
        title="Tasks"
        description="What is due, what to upload, and where to mark work complete."
      />
      <div className="space-y-3 pb-16">
        {tasks.map((t) => (
          <TaskCard
            key={t.id}
            task={t}
            orderTitle={titles[t.orderId] ?? t.orderId}
            href={`/clerk/tasks/${t.id}`}
          />
        ))}
      </div>
    </div>
  );
}
