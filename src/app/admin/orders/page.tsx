"use client";

import { useMemo, useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderTable } from "@/components/order-table";
import { useAppStore } from "@/lib/store/app-store";
import type { FilingOrderStatus } from "@/lib/types/domain";
import { computeSlaRisk } from "@/lib/utils/order-utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { USER_CLERK } from "@/lib/mock/seed";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
  const orders = useAppStore((s) => s.orders);
  const users = useAppStore((s) => s.users);
  const updateStatus = useAppStore((s) => s.updateOrderStatus);
  const assignOrder = useAppStore((s) => s.assignOrder);
  const usersById = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u.name])),
    [users],
  );

  const [status, setStatus] = useState<FilingOrderStatus | "all">("all");
  const [serviceId, setServiceId] = useState<string | "all">("all");
  const [owner, setOwner] = useState<string | "all">("all");
  const [sla, setSla] = useState<"all" | "watch" | "breach">("all");
  const [urgency, setUrgency] = useState<"all" | "standard" | "priority" | "rush">("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const services = useAppStore((s) => s.services);

  const filtered = useMemo(() => {
    return orders
      .map((o) => ({ ...o, internalRiskLevel: computeSlaRisk(o) }))
      .filter((o) => {
        if (status !== "all" && o.status !== status) return false;
        if (serviceId !== "all" && o.serviceId !== serviceId) return false;
        if (owner !== "all" && o.assignedOwnerId !== owner) return false;
        if (sla !== "all" && o.internalRiskLevel !== sla) return false;
        if (urgency !== "all" && o.urgency !== urgency) return false;
        return true;
      });
  }, [orders, status, serviceId, owner, sla, urgency]);

  return (
    <div>
      <Topbar
        title="Orders"
        description="Filter the queue, then open a matter for detail."
        actions={
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline" size="sm" type="button">
                Demo actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-48">
              <DropdownMenuItem onClick={() => filtered[0] && assignOrder(filtered[0].id, USER_CLERK)}>
                Assign first row to clerk
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => filtered[0] && updateStatus(filtered[0].id, "in_review")}
              >
                Mark first row in review
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />
      <div className="space-y-8 pb-16">
        <div className="flex flex-wrap items-end gap-3">
          <Select
            value={status}
            onValueChange={(v) => setStatus((v ?? "all") as typeof status)}
          >
            <SelectTrigger className="h-8 w-[min(100vw-2rem,200px)] text-[13px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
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

          <button
            type="button"
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground",
            )}
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
          >
            More filters
            <ChevronDown className={cn("h-3.5 w-3.5", filtersOpen && "rotate-180")} />
          </button>
        </div>

        {filtersOpen ? (
          <div className="flex flex-wrap gap-3 border-b border-border/60 pb-6">
            <Select value={serviceId} onValueChange={(v) => setServiceId(v ?? "all")}>
              <SelectTrigger className="h-8 w-[min(100vw-2rem,220px)] text-[13px]">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All services</SelectItem>
                {services.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={owner} onValueChange={(v) => setOwner(v ?? "all")}>
              <SelectTrigger className="h-8 w-[min(100vw-2rem,200px)] text-[13px]">
                <SelectValue placeholder="Owner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All owners</SelectItem>
                {users
                  .filter((u) => u.role !== "client")
                  .map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            <Select value={sla} onValueChange={(v) => setSla((v ?? "all") as typeof sla)}>
              <SelectTrigger className="h-8 w-[min(100vw-2rem,180px)] text-[13px]">
                <SelectValue placeholder="SLA" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All SLA</SelectItem>
                <SelectItem value="watch">Watch</SelectItem>
                <SelectItem value="breach">At risk</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={urgency}
              onValueChange={(v) => setUrgency((v ?? "all") as typeof urgency)}
            >
              <SelectTrigger className="h-8 w-[min(100vw-2rem,180px)] text-[13px]">
                <SelectValue placeholder="Urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All urgency</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
                <SelectItem value="rush">Rush</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ) : null}

        <OrderTable orders={filtered} usersById={usersById} hrefBase="/admin/orders" />
      </div>
    </div>
  );
}
