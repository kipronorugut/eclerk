import type { FilingOrder, FilingOrderStatus } from "@/lib/types/domain";
import { useAppStore, type CreateOrderInput } from "@/lib/store/app-store";
import { computeSlaRisk } from "@/lib/utils/order-utils";

export function getOrders(): FilingOrder[] {
  return useAppStore.getState().orders;
}

export function getOrderById(id: string): FilingOrder | undefined {
  return useAppStore.getState().orders.find((o) => o.id === id);
}

export function listOrdersForClient(clientId: string): FilingOrder[] {
  return useAppStore
    .getState()
    .orders.filter((o) => o.clientId === clientId)
    .map((o) => ({ ...o, internalRiskLevel: computeSlaRisk(o) }));
}

export function listOrdersFiltered(filters: {
  status?: FilingOrderStatus | "all";
  serviceId?: string | "all";
  assignedOwnerId?: string | "all";
  slaRisk?: "all" | "watch" | "breach";
  urgency?: FilingOrder["urgency"] | "all";
}): FilingOrder[] {
  return useAppStore
    .getState()
    .orders.map((o) => ({ ...o, internalRiskLevel: computeSlaRisk(o) }))
    .filter((o) => {
      if (filters.status && filters.status !== "all" && o.status !== filters.status)
        return false;
      if (filters.serviceId && filters.serviceId !== "all" && o.serviceId !== filters.serviceId)
        return false;
      if (
        filters.assignedOwnerId &&
        filters.assignedOwnerId !== "all" &&
        o.assignedOwnerId !== filters.assignedOwnerId
      )
        return false;
      if (filters.slaRisk && filters.slaRisk !== "all" && o.internalRiskLevel !== filters.slaRisk)
        return false;
      if (filters.urgency && filters.urgency !== "all" && o.urgency !== filters.urgency)
        return false;
      return true;
    });
}

export function createOrder(input: CreateOrderInput): string {
  return useAppStore.getState().createOrder(input);
}

export function updateOrderStatus(orderId: string, status: FilingOrderStatus): void {
  useAppStore.getState().updateOrderStatus(orderId, status);
}

export function assignOrder(orderId: string, userId: string): void {
  useAppStore.getState().assignOrder(orderId, userId);
}
