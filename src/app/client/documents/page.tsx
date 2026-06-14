"use client";

import { Topbar } from "@/components/layout/topbar";
import { DocumentCard } from "@/components/document-card";
import { useAppStore, selectCurrentUser } from "@/lib/store/app-store";

export default function ClientDocumentsPage() {
  const user = useAppStore(selectCurrentUser);
  const orgId = user?.organizationId;
  const orders = useAppStore((s) => s.orders.filter((o) => o.organizationId === orgId));
  const orderTitle = Object.fromEntries(orders.map((o) => [o.id, o.title]));
  const docs = useAppStore((s) =>
    s.documents.filter(
      (d) => d.uploadedBy === user?.id || (d.orderId && orderTitle[d.orderId]),
    ),
  );

  return (
    <div>
      <Topbar
        title="Vault"
        description="A secure archive of documents tied to your filings — not shared outside your matter team."
      />
      <div className="space-y-3 pb-16">
        {docs.map((d) => (
          <DocumentCard
            key={d.id}
            doc={d}
            filingLabel={d.orderId ? orderTitle[d.orderId] : "Unassigned"}
          />
        ))}
      </div>
    </div>
  );
}
