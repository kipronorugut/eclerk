import type { Document } from "@/lib/types/domain";
import { useAppStore } from "@/lib/store/app-store";

export function listDocumentsForOrder(orderId: string): Document[] {
  return useAppStore
    .getState()
    .documents.filter((d) => d.orderId === orderId);
}

export function listAllDocuments(): Document[] {
  return useAppStore.getState().documents;
}

export function uploadDocumentPlaceholder(input: {
  orderId: string | null;
  name: string;
  type: string;
  uploadedBy: string;
}): void {
  useAppStore.getState().addDocumentPlaceholder(input);
}
