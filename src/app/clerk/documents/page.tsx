"use client";

import { Topbar } from "@/components/layout/topbar";
import { DocumentCard } from "@/components/document-card";
import { useAppStore } from "@/lib/store/app-store";

export default function ClerkDocumentsPage() {
  const userId = useAppStore((s) => s.currentUserId);
  const docs = useAppStore((s) =>
    s.documents.filter((d) => d.uploadedBy === userId),
  );
  const orders = useAppStore((s) => s.orders);
  const titles = Object.fromEntries(orders.map((o) => [o.id, o.title]));

  return (
    <div>
      <Topbar title="Documents" description="Evidence and filings you have uploaded." />
      <div className="space-y-4 px-4 py-8 lg:px-8">
        {docs.map((d) => (
          <DocumentCard
            key={d.id}
            doc={d}
            filingLabel={d.orderId ? titles[d.orderId] : undefined}
          />
        ))}
      </div>
    </div>
  );
}
