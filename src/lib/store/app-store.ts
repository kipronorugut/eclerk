"use client";

import { create } from "zustand";
import type {
  AuditLog,
  ComplianceReminder,
  Deliverable,
  Document,
  FilingOrder,
  FilingOrderStatus,
  Invoice,
  Message,
  Organization,
  Service,
  Task,
  TaskStatus,
  User,
  WorkflowStep,
  WorkflowTemplate,
} from "@/lib/types/domain";
import {
  ORG_ACME,
  USER_ADMIN,
  USER_CLIENT,
  seedAuditLogs,
  seedComplianceReminders,
  seedDeliverables,
  seedDocuments,
  seedInvoices,
  seedMessages,
  seedOrders,
  seedOrganizations,
  seedServices,
  seedTasks,
  seedUsers,
  seedWorkflowSteps,
  seedWorkflowTemplates,
} from "@/lib/mock/seed";
import { computeSlaRisk, newId } from "@/lib/utils/order-utils";

export interface CreateOrderInput {
  clientId: string;
  organizationId: string;
  serviceId: string;
  title: string;
  jurisdiction: string;
  urgency: FilingOrder["urgency"];
  missingInformation: string[];
}

export interface AppStoreState {
  currentUserId: string;
  users: User[];
  organizations: Organization[];
  services: Service[];
  workflowTemplates: WorkflowTemplate[];
  orders: FilingOrder[];
  workflowSteps: WorkflowStep[];
  documents: Document[];
  tasks: Task[];
  messages: Message[];
  auditLogs: AuditLog[];
  invoices: Invoice[];
  complianceReminders: ComplianceReminder[];
  deliverables: Deliverable[];

  setCurrentUser: (userId: string) => void;
  upsertService: (service: Service) => void;
  createOrder: (input: CreateOrderInput) => string;
  updateOrderStatus: (orderId: string, status: FilingOrderStatus) => void;
  assignOrder: (orderId: string, userId: string) => void;
  addClientMessage: (orderId: string, body: string) => void;
  addInternalMessage: (orderId: string, body: string) => void;
  addDocumentPlaceholder: (input: {
    orderId: string | null;
    name: string;
    type: string;
    uploadedBy: string;
  }) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  assignTask: (taskId: string, userId: string) => void;
  addAuditEntry: (
    orderId: string,
    actorId: string,
    action: string,
    metadata?: Record<string, string | number | boolean | null>,
  ) => void;
  updateWorkflowTemplate: (template: WorkflowTemplate) => void;
}

function recomputeOrderRisk(orders: FilingOrder[]): FilingOrder[] {
  return orders.map((o) => ({
    ...o,
    internalRiskLevel: computeSlaRisk(o),
  }));
}

export const useAppStore = create<AppStoreState>()((set, get) => ({
      currentUserId: USER_CLIENT,
      users: seedUsers,
      organizations: seedOrganizations,
      services: seedServices,
      workflowTemplates: seedWorkflowTemplates,
      orders: recomputeOrderRisk(seedOrders),
      workflowSteps: seedWorkflowSteps,
      documents: seedDocuments,
      tasks: seedTasks,
      messages: seedMessages,
      auditLogs: seedAuditLogs,
      invoices: seedInvoices,
      complianceReminders: seedComplianceReminders,
      deliverables: seedDeliverables,

      setCurrentUser: (userId) => set({ currentUserId: userId }),

      upsertService: (service) =>
        set((s) => ({
          services: [
            ...s.services.filter((x) => x.id !== service.id),
            service,
          ],
        })),

      createOrder: (input) => {
        const id = newId("ord");
        const service = get().services.find((x) => x.id === input.serviceId);
        const rush =
          input.urgency === "rush" ? (service?.rushFee ?? 0) : 0;
        const professional = service?.baseFee ?? 0;
        const disbursement = service?.disbursementEstimate ?? 0;
        const total = professional + disbursement + rush;
        const order: FilingOrder = {
          id,
          clientId: input.clientId,
          organizationId: input.organizationId,
          serviceId: input.serviceId,
          title: input.title,
          jurisdiction: input.jurisdiction,
          urgency: input.urgency,
          status: "awaiting_documents",
          assignedOwnerId: USER_ADMIN,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          dueAt: new Date(Date.now() + 7 * 86400000).toISOString(),
          feeEstimate: professional,
          disbursementEstimate: disbursement,
          totalEstimate: total,
          missingInformation: input.missingInformation,
          clientVisibleStatus: "Awaiting Documents",
          internalRiskLevel: "none",
        };
        set((s) => ({
          orders: recomputeOrderRisk([order, ...s.orders]),
          auditLogs: [
            {
              id: newId("aud"),
              orderId: id,
              actorId: input.clientId,
              action: "order.created",
              metadata: { source: "intake" },
              createdAt: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
          invoices: [
            {
              id: newId("inv"),
              orderId: id,
              professionalFee: professional,
              disbursement,
              rushFee: rush,
              tax: 0,
              total,
              status: "draft",
            },
            ...s.invoices,
          ],
        }));
        return id;
      },

      updateOrderStatus: (orderId, status) =>
        set((s) => ({
          orders: recomputeOrderRisk(
            s.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status,
                    updatedAt: new Date().toISOString(),
                    clientVisibleStatus: statusLabel(status),
                  }
                : o,
            ),
          ),
        })),

      assignOrder: (orderId, userId) =>
        set((s) => ({
          orders: recomputeOrderRisk(
            s.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    assignedOwnerId: userId,
                    updatedAt: new Date().toISOString(),
                  }
                : o,
            ),
          ),
          auditLogs: [
            {
              id: newId("aud"),
              orderId,
              actorId: get().currentUserId,
              action: "order.assigned",
              metadata: { assignee: userId },
              createdAt: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
        })),

      addClientMessage: (orderId, body) =>
        set((s) => ({
          messages: [
            {
              id: newId("msg"),
              orderId,
              senderId: get().currentUserId,
              visibility: "client",
              body,
              createdAt: new Date().toISOString(),
            },
            ...s.messages,
          ],
        })),

      addInternalMessage: (orderId, body) =>
        set((s) => ({
          messages: [
            {
              id: newId("msg"),
              orderId,
              senderId: get().currentUserId,
              visibility: "internal",
              body,
              createdAt: new Date().toISOString(),
            },
            ...s.messages,
          ],
        })),

      addDocumentPlaceholder: ({ orderId, name, type, uploadedBy }) =>
        set((s) => ({
          documents: [
            {
              id: newId("doc"),
              orderId,
              uploadedBy,
              name,
              type,
              status: "pending",
              url: "#",
              createdAt: new Date().toISOString(),
            },
            ...s.documents,
          ],
          auditLogs: orderId
            ? [
                {
                  id: newId("aud"),
                  orderId,
                  actorId: uploadedBy,
                  action: "document.uploaded",
                  metadata: { name },
                  createdAt: new Date().toISOString(),
                },
                ...s.auditLogs,
              ]
            : s.auditLogs,
        })),

      updateTaskStatus: (taskId, status) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId ? { ...t, status } : t,
          ),
        })),

      assignTask: (taskId, userId) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId ? { ...t, assignedTo: userId } : t,
          ),
        })),

      addAuditEntry: (orderId, actorId, action, metadata = {}) =>
        set((s) => ({
          auditLogs: [
            {
              id: newId("aud"),
              orderId,
              actorId,
              action,
              metadata,
              createdAt: new Date().toISOString(),
            },
            ...s.auditLogs,
          ],
        })),

      updateWorkflowTemplate: (template) =>
        set((s) => ({
          workflowTemplates: s.workflowTemplates.map((t) =>
            t.id === template.id ? template : t,
          ),
        })),
}));

function statusLabel(status: FilingOrderStatus): string {
  const map: Record<FilingOrderStatus, string> = {
    draft: "Draft",
    awaiting_documents: "Awaiting Documents",
    in_review: "In Review",
    filed: "Filed",
    awaiting_registry: "Awaiting Registry",
    completed: "Completed",
    rejected: "Rejected",
    on_hold: "On Hold",
  };
  return map[status];
}

export function selectCurrentUser(state: AppStoreState): User | undefined {
  return state.users.find((u) => u.id === state.currentUserId);
}

export function selectClientOrders(state: AppStoreState, clientId: string) {
  return state.orders.filter((o) => o.clientId === clientId);
}

export const DEMO_ORG_ID = ORG_ACME;
