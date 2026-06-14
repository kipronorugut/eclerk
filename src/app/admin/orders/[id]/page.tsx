"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { ChevronDown, MoreHorizontal } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { StatusBadge } from "@/components/status-badge";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { WorkflowStepList } from "@/components/workflow/workflow-step-list";
import { AuditLogList } from "@/components/audit/audit-log-list";
import { DocumentCard } from "@/components/document-card";
import { Timeline, type TimelineItem } from "@/components/timeline";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppStore } from "@/lib/store/app-store";
import { getServiceById } from "@/lib/services/catalogue";
import { formatDate } from "@/lib/utils/order-utils";
import { USER_CLERK } from "@/lib/mock/seed";
import { cn } from "@/lib/utils";

const incorporationChecklist = [
  "Review intake",
  "Confirm name options",
  "Verify directors/shareholders",
  "Confirm required documents",
  "Prepare forms",
  "Submit filing",
  "Capture registry reference",
  "Upload certificate",
  "Generate final pack",
  "Close order",
];

function Disclosure({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border/80 py-1 last:border-b-0">
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-md py-3 pr-1 text-left text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? <div className="pb-4 text-sm">{children}</div> : null}
    </div>
  );
}

export default function AdminOrderWorkspacePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const order = useAppStore((s) => s.orders.find((o) => o.id === id));
  const users = useAppStore((s) => s.users);
  const usersById = useMemo(() => Object.fromEntries(users.map((u) => [u.id, u.name])), [users]);
  const org = useAppStore((s) => s.organizations.find((o) => o.id === order?.organizationId));
  const client = useAppStore((s) => s.users.find((u) => u.id === order?.clientId));
  const service = order ? getServiceById(order.serviceId) : undefined;
  const documents = useAppStore((s) => s.documents.filter((d) => d.orderId === id));
  const tasks = useAppStore((s) => s.tasks.filter((t) => t.orderId === id));
  const messages = useAppStore((s) => s.messages.filter((m) => m.orderId === id));
  const audit = useAppStore((s) => s.auditLogs.filter((a) => a.orderId === id));
  const invoice = useAppStore((s) => s.invoices.find((i) => i.orderId === id));
  const steps = useAppStore((s) => s.workflowSteps.filter((w) => w.orderId === id));

  const updateStatus = useAppStore((s) => s.updateOrderStatus);
  const assignOrder = useAppStore((s) => s.assignOrder);
  const addInternalMessage = useAppStore((s) => s.addInternalMessage);
  const addClientMessage = useAppStore((s) => s.addClientMessage);
  const uploadDocumentPlaceholder = useAppStore((s) => s.addDocumentPlaceholder);
  const currentUserId = useAppStore((s) => s.currentUserId);

  const [internalNote, setInternalNote] = useState("");
  const [clientUpdate, setClientUpdate] = useState("");
  const [registryRef, setRegistryRef] = useState("");
  const [notesOpen, setNotesOpen] = useState(false);

  if (!order) {
    return <div className="py-16 text-sm text-muted-foreground">Order not found.</div>;
  }

  const timeline: TimelineItem[] = [
    {
      id: "1",
      title: "Intake captured",
      description: "Structured order created with scope and owners.",
      date: formatDate(order.createdAt),
      state: "complete",
    },
    {
      id: "2",
      title: "Documents & review",
      description: "Validate materials and prepare registry submissions.",
      date: null,
      state: order.status === "awaiting_documents" ? "current" : "complete",
    },
    {
      id: "3",
      title: "Registry processing",
      description: "Submission, references, and confirmations.",
      date: null,
      state:
        order.status === "filed" || order.status === "awaiting_registry"
          ? "current"
          : "upcoming",
    },
    {
      id: "4",
      title: "Closed out",
      description: "Deliverables released and billing finalized.",
      date: order.status === "completed" ? formatDate(order.updatedAt) : null,
      state: order.status === "completed" ? "complete" : "upcoming",
    },
  ];

  return (
    <div>
      <Topbar
        title={order.title}
        description={`${order.jurisdiction} · ${service?.name ?? "Service"} · ${order.id}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={order.status}
              onValueChange={(v) => {
                if (v) updateStatus(order.id, v as typeof order.status);
              }}
            >
              <SelectTrigger className="h-8 w-[min(100vw-8rem,200px)] text-left text-[13px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="awaiting_documents">Awaiting documents</SelectItem>
                <SelectItem value="in_review">In review</SelectItem>
                <SelectItem value="filed">Filed</SelectItem>
                <SelectItem value="awaiting_registry">Awaiting registry</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="on_hold">On hold</SelectItem>
              </SelectContent>
            </Select>
            <StatusBadge status={order.status} />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setNotesOpen(true)}
            >
              Internal notes
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="outline" size="icon-sm" type="button" aria-label="Order actions">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem onClick={() => assignOrder(order.id, USER_CLERK)}>
                  Assign to clerk
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateStatus(order.id, "in_review")}>
                  Mark in review
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateStatus(order.id, "awaiting_documents")}>
                  Request documents
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateStatus(order.id, "filed")}>
                  Mark filed
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateStatus(order.id, "completed")}>
                  Mark completed
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => updateStatus(order.id, "on_hold")}>
                  Place on hold
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      <div className="max-w-3xl space-y-10 pb-16">
        <section className="rounded-lg border border-border/70 bg-muted/15 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Summary
              </p>
              <p className="mt-2 text-sm text-foreground">
                <span className="font-medium">{client?.name}</span>
                <span className="text-muted-foreground"> · </span>
                <span className="text-muted-foreground">{org?.name}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{client?.email}</p>
            </div>
            <div className="text-right text-xs leading-relaxed text-muted-foreground">
              <p>
                Due <span className="font-medium text-foreground">{formatDate(order.dueAt)}</span>
              </p>
              <p className="mt-1">
                Owner{" "}
                <span className="font-medium text-foreground">
                  {order.assignedOwnerId ? usersById[order.assignedOwnerId] : "Unassigned"}
                </span>
              </p>
            </div>
          </div>
          <div className="mt-6 border-t border-border/60 pt-6">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Progress
            </p>
            <div className="mt-3">
              <Timeline items={timeline} />
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-border/70 bg-card px-1 sm:px-2">
          <Disclosure title="Client & filing details" defaultOpen>
            <div className="space-y-5 px-3 sm:px-4">
              <dl className="grid gap-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Urgency</dt>
                  <dd className="font-medium capitalize">{order.urgency}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Missing from client</dt>
                  <dd className="max-w-[60%] text-right font-medium">
                    {order.missingInformation.length
                      ? order.missingInformation.join(", ")
                      : "None"}
                  </dd>
                </div>
              </dl>
              <div className="space-y-2">
                <label className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Registry reference
                </label>
                <Textarea
                  rows={2}
                  value={registryRef}
                  onChange={(e) => setRegistryRef(e.target.value)}
                  placeholder="Acknowledgement or reference from the registry…"
                  className="resize-none bg-background"
                />
              </div>
            </div>
          </Disclosure>

          <Disclosure title="Fee breakdown">
            {invoice ? (
              <div className="px-3 sm:px-4">
                <FeeBreakdown
                  professionalFee={invoice.professionalFee}
                  disbursement={invoice.disbursement}
                  rushFee={invoice.rushFee}
                  tax={invoice.tax}
                  total={invoice.total}
                  className="border-0 bg-muted/20 p-4"
                />
              </div>
            ) : (
              <p className="px-3 text-sm text-muted-foreground sm:px-4">No invoice on file.</p>
            )}
          </Disclosure>

          <Disclosure title="Internal runbook">
            <div className="space-y-5 px-3 sm:px-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Checklist
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm text-muted-foreground">
                  {incorporationChecklist.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Workflow steps
                </p>
                <div className="mt-2">
                  {steps.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No workflow steps for this order.</p>
                  ) : (
                    <WorkflowStepList steps={steps} />
                  )}
                </div>
              </div>
            </div>
          </Disclosure>

          <Disclosure title="Tasks">
            <div className="space-y-3 px-3 sm:px-4">
              {tasks.length === 0 ? (
                <p className="text-sm text-muted-foreground">No tasks assigned.</p>
              ) : (
                tasks.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-md border border-border/60 bg-muted/10 px-3 py-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-foreground">{t.title}</p>
                      <span className="text-[11px] capitalize text-muted-foreground">{t.status}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                  </div>
                ))
              )}
            </div>
          </Disclosure>

          <Disclosure title="Documents">
            <div className="space-y-3 px-3 sm:px-4">
              {documents.map((d) => (
                <DocumentCard key={d.id} doc={d} />
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  uploadDocumentPlaceholder({
                    orderId: order.id,
                    name: "Internal review memo.pdf",
                    type: "Forms",
                    uploadedBy: currentUserId,
                  })
                }
              >
                Add internal document (demo)
              </Button>
            </div>
          </Disclosure>

          <Disclosure title="Client updates" defaultOpen>
            <div className="space-y-3 px-3 sm:px-4">
              {messages
                .filter((m) => m.visibility === "client")
                .map((m) => (
                  <p key={m.id} className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm">
                    {m.body}
                  </p>
                ))}
              <Textarea
                rows={3}
                value={clientUpdate}
                onChange={(e) => setClientUpdate(e.target.value)}
                placeholder="Post a client-visible update…"
                className="resize-none bg-background"
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (!clientUpdate.trim()) return;
                  addClientMessage(order.id, clientUpdate.trim());
                  setClientUpdate("");
                }}
              >
                Post update
              </Button>
            </div>
          </Disclosure>

          <Disclosure title="Audit log">
            <div className="px-3 sm:px-4">
              <AuditLogList entries={audit} usersById={usersById} />
            </div>
          </Disclosure>
        </section>
      </div>

      <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
        <DialogContent
          showCloseButton
          className="fixed inset-y-0 top-0 right-0 left-auto flex h-full max-h-none w-[min(100vw,24rem)] max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-y-0 border-r-0 border-l border-border p-0 sm:max-w-md"
        >
          <DialogHeader className="shrink-0 border-b border-border px-5 py-4">
            <DialogTitle className="text-base">Internal notes</DialogTitle>
            <p className="text-xs text-muted-foreground">Visible to operations only.</p>
          </DialogHeader>
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
            {messages
              .filter((m) => m.visibility === "internal")
              .map((m) => (
                <p key={m.id} className="rounded-md bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                  {m.body}
                </p>
              ))}
            <Textarea
              rows={5}
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              placeholder="Add a note for the file…"
              className="min-h-[120px] resize-none bg-background"
            />
            <Button
              type="button"
              size="sm"
              className="w-fit"
              onClick={() => {
                if (!internalNote.trim()) return;
                addInternalMessage(order.id, internalNote.trim());
                setInternalNote("");
              }}
            >
              Save note
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
