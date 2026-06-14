import type { Service, WorkflowTemplate } from "@/lib/types/domain";
import { useAppStore } from "@/lib/store/app-store";

export function listServices(activeOnly = false): Service[] {
  const services = useAppStore.getState().services;
  return activeOnly ? services.filter((s) => s.active) : services;
}

export function getServiceById(id: string): Service | undefined {
  return useAppStore.getState().services.find((s) => s.id === id);
}

export function upsertService(service: Service): void {
  useAppStore.getState().upsertService(service);
}

export function listWorkflowTemplates(): WorkflowTemplate[] {
  return useAppStore.getState().workflowTemplates;
}

export function updateWorkflowTemplate(template: WorkflowTemplate): void {
  useAppStore.getState().updateWorkflowTemplate(template);
}
