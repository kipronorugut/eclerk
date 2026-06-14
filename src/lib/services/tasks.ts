import type { Task } from "@/lib/types/domain";
import { useAppStore } from "@/lib/store/app-store";

export function listTasksForUser(userId: string): Task[] {
  return useAppStore
    .getState()
    .tasks.filter((t) => t.assignedTo === userId);
}

export function listTasksForOrder(orderId: string): Task[] {
  return useAppStore
    .getState()
    .tasks.filter((t) => t.orderId === orderId);
}

export function getTaskById(id: string): Task | undefined {
  return useAppStore.getState().tasks.find((t) => t.id === id);
}

export function updateTaskStatus(
  taskId: string,
  status: Task["status"],
): void {
  useAppStore.getState().updateTaskStatus(taskId, status);
}

export function assignTask(taskId: string, userId: string): void {
  useAppStore.getState().assignTask(taskId, userId);
}
