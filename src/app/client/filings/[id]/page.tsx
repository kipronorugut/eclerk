"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { StatusBadge } from "@/components/status-badge";
import { Timeline, type TimelineItem } from "@/components/timeline";
import { DocumentCard } from "@/components/document-card";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { AuditLogList } from "@/components/audit/audit-log-list";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore } from "@/lib/store/app-store";
import { formatDate } from "@/lib/utils/order-utils";
import { uploadDocumentPlaceholder } from "@/lib/services/documents";
import { getServiceById } from "@/lib/services/catalogue";
import { cn } from "@/lib/utils";

function Panel({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  return (
    <div className="border-b border-border/80 last:border-0">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 py-4 text-left text-[13px] font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? <div className="space-y-4 pb-5 text-sm">{children}</div> : null}
    </div>
  );
}

export default function ClientFilingDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const order = useAppStore((s) => s.orders.find((o) => o.id === id));
  const usersById = useAppStore((s) =>
    Object.fromEntries(s.users.map((u) => [u.id, u.name])),
  );
  const documents = useAppStore((s) => s.documents.filter((d) => d.orderId === id));
  const messages = useAppStore((s) =>
    s.messages.filter((m) => m.orderId === id && m.visibility === "client"),
  );
  const invoice = useAppStore((s) => s.invoices.find((i) => i.orderId === id));
  const deliverables = useAppStore((s) => s.deliverables.filter((d) => d.orderId === id));
  const audit = useAppStore((s) => s.auditLogs.filter((a) => a.orderId === id).slice(0, 8));
  const addClientMessage = useAppStore((s) => s.addClientMessage);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const [note, setNote] = useState("");

  const service = useMemo(
    () => (order ? getServiceById(order.serviceId) : undefined),
    [order],
  );

  if (!order) {
    return (
      <div className="py-16 text-sm text-muted-foreground">
        Filing not found. Return to My filings.
      </div>
    );
  }

  const timeline: TimelineItem[] = [
    {
      id: "1",
      title: "Request received",
      description: "Your filing order is open and scoped.",
      date: formatDate(order.createdAt),
      state: "complete",
    },
    {
      id: "2",
      title: "Documents & review",
      description: "We validate materials and prepare submissions.",
      date: null,
      state: order.status === "awaiting_documents" ? "current" : "complete",
    },
    {
      id: "3",
      title: "Registry",
      description: "Submission and confirmations.",
      date: null,
      state:
        order.status === "filed" || order.status === "awaiting_registry"
          ? "current"
          : "upcoming",
    },
    {
      id: "4",
      title: "Deliverables",
      description: "Certificates, extracts, and final packs.",
      date: order.status === "completed" ? formatDate(order.updatedAt) : null,
      state: order.status === "completed" ? "complete" : "upcoming",
    },
  ];

  const needsFromYou =
    order.missingInformation.length > 0 ? order.missingInformation.join(", ") : null;

  return (
    <div>
      <Topbar
        title={order.title}
        description={`${order.jurisdiction} · ${service?.name ?? "Filing"} · Due ${formatDate(order.dueAt)}`}
        actions={<StatusBadge status={order.status} />}
      />

      <div className="grid gap-12 pb-16 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          {needsFromYou ? (
            <div className="rounded-lg border border-border/70 border-l-2 border-l-primary/35 bg-muted/15 px-4 py-4 sm:px-5">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Needed from you
              </p>
              <p className="mt-2 text-sm text-foreground">{needsFromYou}</p>
            </div>
          ) : null}

          <section>
            <h2 className="mb-4 text-[13px] font-medium text-foreground">Status</h2>
            <div className="rounded-lg border border-border/70 bg-card px-4 py-5 sm:px-6">
              <Timeline items={timeline} />
            </div>
          </section>

          <section className="rounded-lg border border-border/70 bg-card px-1 sm:px-2">
            <Panel title="Documents" defaultOpen>
              <div className="space-y-3 px-3 sm:px-4">
                {documents.map((d) => (
                  <DocumentCard key={d.id} doc={d} filingLabel={order.title} />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    uploadDocumentPlaceholder({
                      orderId: order.id,
                      name: "Additional evidence.pdf",
                      type: "Forms",
                      uploadedBy: currentUserId,
                    })
                  }
                >
                  Upload file (demo)
                </Button>
              </div>
            </Panel>
            <Panel title="Document checklist">
              <ul className="space-y-2 px-3 leading-relaxed text-muted-foreground sm:px-4">
                {(service?.requiredDocuments ?? []).map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="text-muted-foreground/40">·</span>
                    {d}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Messages" defaultOpen>
              <div className="space-y-3 px-3 sm:px-4">
                {messages.map((m) => (
                  <div key={m.id} className="border-b border-border/60 pb-3 last:border-0 last:pb-0">
                    <p className="text-foreground">{m.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {usersById[m.senderId]} · {formatDate(m.createdAt)}
                    </p>
                  </div>
                ))}
                <Textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Message your filing team…"
                  rows={3}
                  className="resize-none bg-background"
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (!note.trim()) return;
                    addClientMessage(order.id, note.trim());
                    setNote("");
                  }}
                >
                  Send
                </Button>
              </div>
            </Panel>
            <Panel title="Activity log">
              <div className="px-3 sm:px-4">
                <AuditLogList entries={audit} usersById={usersById} />
              </div>
            </Panel>
          </section>
        </div>

        <aside className="space-y-8 lg:pt-0">
          {invoice ? (
            <FeeBreakdown
              professionalFee={invoice.professionalFee}
              disbursement={invoice.disbursement}
              rushFee={invoice.rushFee}
              tax={invoice.tax}
              total={invoice.total}
            />
          ) : null}

          <div className="rounded-lg border border-border/70 bg-card p-5">
            <h2 className="text-[13px] font-medium text-foreground">Deliverables</h2>
            {deliverables.length === 0 ? (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Final documents appear here when the filing completes.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {deliverables.map((d) => (
                  <li key={d.id} className="flex items-center justify-between gap-2 text-sm">
                    <span>{d.name}</span>
                    <Button type="button" size="sm" variant="outline">
                      Download
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-lg border border-border/70 bg-muted/10 p-5">
            <h2 className="text-[13px] font-medium text-foreground">After completion</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Renewals and statutory deadlines sync to your compliance calendar once this matter
              closes.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
