import type { FilingOrder, SlaRisk } from "@/lib/types/domain";

export function computeSlaRisk(order: FilingOrder): SlaRisk {
  if (!order.dueAt) return "none";
  const msLeft = new Date(order.dueAt).getTime() - Date.now();
  if (msLeft < 0) return "breach";
  if (msLeft < 48 * 3600000) return "watch";
  return "none";
}

export function newId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function formatCurrency(n: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}
