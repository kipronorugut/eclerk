"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { ServiceCard } from "@/components/service-card";
import { useAppStore } from "@/lib/store/app-store";
import type { Service } from "@/lib/types/domain";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function AdminCataloguePage() {
  const services = useAppStore((s) => s.services);
  const upsert = useAppStore((s) => s.upsertService);
  const [selectedId, setSelectedId] = useState(services[0]?.id ?? "");
  const selected = services.find((s) => s.id === selectedId);

  const [form, setForm] = useState<Service | null>(selected ?? null);

  function load(s: Service) {
    setSelectedId(s.id);
    setForm({ ...s });
  }

  if (!form) {
    return <div className="p-8 text-sm text-muted-foreground">No services.</div>;
  }

  return (
    <div>
      <Topbar
        title="Services"
        description="Professional fees, disbursements, required documents, and SLAs — kept consistent with what clients see."
      />
      <div className="grid gap-10 pb-16 lg:grid-cols-2">
        <div className="space-y-4">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => load(s)}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                s.id === selectedId
                  ? "border-primary/35 bg-primary/[0.06]"
                  : "border-border/70 bg-card hover:bg-muted/30"
              }`}
            >
              <p className="font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.category}</p>
            </button>
          ))}
        </div>
        <div className="space-y-4 rounded-lg border border-border/70 bg-card p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Description</Label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Base professional fee</Label>
              <Input
                type="number"
                value={form.baseFee}
                onChange={(e) => setForm({ ...form, baseFee: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>Government disbursement (est.)</Label>
              <Input
                type="number"
                value={form.disbursementEstimate}
                onChange={(e) =>
                  setForm({ ...form, disbursementEstimate: Number(e.target.value) })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Rush fee</Label>
              <Input
                type="number"
                value={form.rushFee}
                onChange={(e) => setForm({ ...form, rushFee: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label>SLA / turnaround copy</Label>
              <Input
                value={form.estimatedTurnaround}
                onChange={(e) =>
                  setForm({ ...form, estimatedTurnaround: e.target.value })
                }
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Required documents (comma separated)</Label>
              <Input
                value={form.requiredDocuments.join(", ")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    requiredDocuments: e.target.value
                      .split(",")
                      .map((x) => x.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Workflow template id</Label>
              <Input
                value={form.workflowTemplateId}
                onChange={(e) =>
                  setForm({ ...form, workflowTemplateId: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button type="button" onClick={() => upsert(form)}>
              Save service
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setForm({ ...form, active: !form.active })}
            >
              Toggle active ({form.active ? "on" : "off"})
            </Button>
          </div>
        </div>
      </div>
      <div className="border-t border-border/80 pt-10">
        <h2 className="text-[13px] font-medium text-foreground">Client preview</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {services.slice(0, 4).map((s) => (
            <ServiceCard key={s.id} service={s} ctaHref={`/client/intake?service=${s.id}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
