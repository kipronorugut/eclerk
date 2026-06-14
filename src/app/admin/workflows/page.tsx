"use client";

import { useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { useAppStore } from "@/lib/store/app-store";
import type { WorkflowTemplate } from "@/lib/types/domain";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function AdminWorkflowsPage() {
  const update = useAppStore((s) => s.updateWorkflowTemplate);
  const [tpl, setTpl] = useState<WorkflowTemplate | null>(() => {
    const t = useAppStore.getState().workflowTemplates[0];
    return t ? { ...t, steps: t.steps.map((s) => ({ ...s })) } : null;
  });

  if (!tpl) {
    return <div className="p-8 text-sm text-muted-foreground">No templates.</div>;
  }

  return (
    <div>
      <Topbar
        title="Workflow templates"
        description="Define operational steps, owners, SLAs, and what clients should see at each stage."
      />
      <div className="space-y-6 px-4 py-8 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Template name</Label>
              <Input value={tpl.name} onChange={(e) => setTpl({ ...tpl, name: e.target.value })} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Description</Label>
              <Textarea
                rows={2}
                value={tpl.description}
                onChange={(e) => setTpl({ ...tpl, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {tpl.steps.map((step, idx) => (
            <div
              key={step.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Step {idx + 1}
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label>Step name</Label>
                  <Input
                    value={step.name}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = { ...step, name: e.target.value };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Owner role</Label>
                  <Input
                    value={step.ownerRole}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = {
                        ...step,
                        ownerRole: e.target.value as typeof step.ownerRole,
                      };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label>SLA (hours)</Label>
                  <Input
                    type="number"
                    value={step.slaHours}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = { ...step, slaHours: Number(e.target.value) };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Required documents (comma separated)</Label>
                  <Input
                    value={step.requiredDocuments.join(", ")}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = {
                        ...step,
                        requiredDocuments: e.target.value
                          .split(",")
                          .map((x) => x.trim())
                          .filter(Boolean),
                      };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Client-visible status</Label>
                  <Input
                    value={step.clientVisibleStatus}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = { ...step, clientVisibleStatus: e.target.value };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Internal notes</Label>
                  <Textarea
                    rows={2}
                    value={step.internalNotes}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = { ...step, internalNotes: e.target.value };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                </div>
                <div className="flex items-center gap-2 md:col-span-2">
                  <input
                    id={`req-${step.id}`}
                    type="checkbox"
                    checked={step.completionRequired}
                    onChange={(e) => {
                      const steps = [...tpl.steps];
                      steps[idx] = { ...step, completionRequired: e.target.checked };
                      setTpl({ ...tpl, steps });
                    }}
                  />
                  <Label htmlFor={`req-${step.id}`}>Completion required</Label>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button type="button" onClick={() => update(tpl)}>
          Save template
        </Button>
      </div>
    </div>
  );
}
