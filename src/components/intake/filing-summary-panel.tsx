"use client";

import type { Service } from "@/lib/types/domain";
import type { DraftFilingOrder } from "@/lib/types/intake";
import { getDraftSummary, draftToOrderTitle } from "@/lib/ai/intakeEngine";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { formatCurrency } from "@/lib/utils/order-utils";

export function FilingSummaryPanel({
  draft,
  service,
}: {
  draft: DraftFilingOrder;
  service: Service | undefined;
}) {
  const summary = getDraftSummary(draft);
  const rush = draft.urgency === "rush" ? (service?.rushFee ?? 0) : 0;
  const professional = service?.baseFee ?? 0;
  const disbursement = service?.disbursementEstimate ?? 0;
  const total = professional + disbursement + rush;

  const nextSteps: string[] = [];
  if (summary.missingFields.length > 0) {
    nextSteps.push("Complete missing intake fields.");
  }
  nextSteps.push("Upload required documents to the vault.");
  nextSteps.push("Operations assigns a registry clerk and reviewer.");
  nextSteps.push("You receive status updates until deliverables are released.");

  return (
    <div className="flex h-full min-h-[520px] flex-col gap-4 rounded-lg border border-border/70 bg-card p-5 shadow-none">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Order summary
        </p>
        <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          {draftToOrderTitle(draft)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Draft completeness: {summary.confidence}%
        </p>
      </div>
      <dl className="grid gap-3 text-sm">
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted-foreground">Service type</dt>
          <dd className="text-right font-medium text-foreground">
            {service?.name ?? draft.serviceHint ?? "To be confirmed"}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted-foreground">Jurisdiction</dt>
          <dd className="text-right font-medium text-foreground">
            {draft.jurisdiction ?? "—"}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted-foreground">Urgency</dt>
          <dd className="text-right font-medium capitalize text-foreground">
            {draft.urgency ?? "—"}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-border pb-3">
          <dt className="text-muted-foreground">Party</dt>
          <dd className="text-right font-medium capitalize text-foreground">
            {draft.party === "unknown" ? "—" : draft.party}
          </dd>
        </div>
      </dl>
      <FeeBreakdown
        professionalFee={professional}
        disbursement={disbursement}
        rushFee={rush}
        tax={0}
        total={total}
      />
      <div className="rounded-xl border border-border bg-muted/20 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Required documents
        </p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
          {(service?.requiredDocuments ?? ["To be confirmed after service selection"]).map(
            (d) => (
              <li key={d}>{d}</li>
            ),
          )}
        </ul>
      </div>
      <div className="rounded-lg border border-border/60 bg-muted/10 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Still needed
        </p>
        {summary.missingFields.length === 0 ? (
          <p className="mt-2 text-sm text-foreground">Ready to create the order.</p>
        ) : (
          <ul className="mt-2 space-y-1.5 text-sm text-foreground">
            {summary.missingFields.map((m) => (
              <li key={m} className="flex gap-2">
                <span className="text-muted-foreground/50">·</span>
                {m}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-lg border border-border/60 bg-background p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          What happens next
        </p>
        <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          {nextSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <p className="text-xs text-muted-foreground">
        Estimated professional + disbursements:{" "}
        <span className="font-medium text-foreground">{formatCurrency(total)}</span>
      </p>
    </div>
  );
}
