"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { ChatIntake } from "@/components/intake/chat-intake";
import { FilingSummaryPanel } from "@/components/intake/filing-summary-panel";
import {
  draftToOrderTitle,
  getDraftSummary,
  initialDraftOrder,
} from "@/lib/ai/intakeEngine";
import { ORG_ACME, USER_CLIENT } from "@/lib/mock/seed";
import { getServiceById } from "@/lib/services/catalogue";
import { useAppStore } from "@/lib/store/app-store";
import { Button } from "@/components/ui/button";
import type { DraftFilingOrder } from "@/lib/types/intake";

export function IntakePageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const serviceIdParam = searchParams.get("service");
  const [draft, setDraft] = useState<DraftFilingOrder>(initialDraftOrder());
  const createOrder = useAppStore((s) => s.createOrder);

  useEffect(() => {
    if (!serviceIdParam) return;
    setDraft((d) => ({
      ...d,
      serviceId: serviceIdParam,
      serviceHint: getServiceById(serviceIdParam)?.name ?? d.serviceHint,
    }));
  }, [serviceIdParam]);

  const service = useMemo(
    () => (draft.serviceId ? getServiceById(draft.serviceId) : undefined),
    [draft.serviceId],
  );

  const intro = useMemo(() => {
    if (service) {
    return `Thanks for choosing ${service.name}. Confirm jurisdiction, urgency, and who the filing is for — then we open the order.`;
    }
    return "Describe the outcome you need — incorporation, a permit, a return, a registry search, or something else.";
  }, [service]);

  const summary = getDraftSummary(draft);

  function handleCreate() {
    if (!draft.serviceId) return;
    const id = createOrder({
      clientId: USER_CLIENT,
      organizationId: ORG_ACME,
      serviceId: draft.serviceId,
      title: draftToOrderTitle(draft),
      jurisdiction: draft.jurisdiction ?? "TBD",
      urgency: draft.urgency ?? "standard",
      missingInformation: summary.missingFields,
    });
    router.push(`/client/filings/${id}`);
  }

  return (
    <div>
      <Topbar
        title="Intake"
        description="Answer a few questions. We structure the order as you go — nothing is submitted to a registry from this screen."
      />
      <div className="grid gap-6 px-4 py-8 lg:grid-cols-2 lg:px-8">
        <ChatIntake
          draft={draft}
          onDraftChange={setDraft}
          initialAssistantMessage={intro}
        />
        <div className="space-y-4">
          <FilingSummaryPanel draft={draft} service={service} />
          <Button
            type="button"
            size="lg"
            className="w-full"
            disabled={!draft.serviceId || summary.missingFields.length > 0}
            onClick={handleCreate}
          >
            Create filing order
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Creates a live order in your demo workspace. No government submission.
          </p>
        </div>
      </div>
    </div>
  );
}
