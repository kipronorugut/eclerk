import type { Urgency } from "./domain";

export type IntakeParty = "self" | "client" | "unknown";

export interface DraftFilingOrder {
  serviceHint: string | null;
  serviceId: string | null;
  jurisdiction: string | null;
  party: IntakeParty;
  urgency: Urgency | null;
  hasDocuments: boolean | null;
  principalsSummary: string | null;
  additionalServices: string[];
  notes: string[];
}

export interface IntakeEngineResult {
  draft: DraftFilingOrder;
  assistantReply: string;
  nextQuestion: string | null;
  missingFields: string[];
  confidence: number;
}
