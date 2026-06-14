import type { DraftFilingOrder, IntakeEngineResult } from "@/lib/types/intake";
import type { Urgency } from "@/lib/types/domain";
import { SERVICE_IDS, seedServices } from "@/lib/mock/seed";

const SERVICE_KEYWORDS: { keys: string[]; serviceId: string; hint: string }[] = [
  { keys: ["incorporat", "incorporation", "company formation", "new company"], serviceId: SERVICE_IDS.incorporation, hint: "Company incorporation" },
  { keys: ["permit", "license", "county", "business permit"], serviceId: SERVICE_IDS.permit, hint: "Business permit support" },
  { keys: ["annual return", "annual filing"], serviceId: SERVICE_IDS.annualReturn, hint: "Annual return filing" },
  { keys: ["beneficial", "ownership", "ubo", "bo register"], serviceId: SERVICE_IDS.bo, hint: "Beneficial ownership update" },
  { keys: ["change", "director change", "address change"], serviceId: SERVICE_IDS.change, hint: "Company change filing" },
  { keys: ["search", "extract", "good standing"], serviceId: SERVICE_IDS.search, hint: "Registry search" },
  { keys: ["certified", "certified copy"], serviceId: SERVICE_IDS.certified, hint: "Certified document retrieval" },
  { keys: ["bank", "account opening", "company pack"], serviceId: SERVICE_IDS.bankPack, hint: "Bank-ready company pack" },
  { keys: ["business name", "name reservation"], serviceId: SERVICE_IDS.businessName, hint: "Business name registration" },
];

const JURISDICTION_KEYWORDS: { keys: string[]; value: string }[] = [
  { keys: ["kenya", "nairobi"], value: "Kenya" },
  { keys: ["uk", "england", "london"], value: "United Kingdom" },
  { keys: ["uae", "dubai"], value: "United Arab Emirates" },
  { keys: ["singapore"], value: "Singapore" },
  { keys: ["delaware", "us", "usa"], value: "United States (Delaware)" },
];

function norm(s: string): string {
  return s.trim().toLowerCase();
}

function matchService(message: string): { serviceId: string | null; hint: string | null } {
  const m = norm(message);
  for (const row of SERVICE_KEYWORDS) {
    if (row.keys.some((k) => m.includes(k))) {
      return { serviceId: row.serviceId, hint: row.hint };
    }
  }
  return { serviceId: null, hint: null };
}

function matchJurisdiction(message: string): string | null {
  const m = norm(message);
  for (const row of JURISDICTION_KEYWORDS) {
    if (row.keys.some((k) => m.includes(k))) return row.value;
  }
  if (m.length > 2 && (m.includes("jurisdiction") === false)) {
    const words = m.split(/\s+/).filter(Boolean);
    if (words.length <= 3 && /^[a-z\s]+$/.test(m)) {
      return message.trim();
    }
  }
  return null;
}

function parseUrgency(message: string): Urgency | null {
  const m = norm(message);
  if (m.includes("rush") || m.includes("urgent") || m.includes("asap")) return "rush";
  if (m.includes("priority") || m.includes("soon")) return "priority";
  if (m.includes("standard") || m.includes("normal") || m.includes("no rush")) return "standard";
  return null;
}

function parseParty(message: string): DraftFilingOrder["party"] {
  const m = norm(message);
  if (m.includes("client") || m.includes("on behalf")) return "client";
  if (m.includes("myself") || m.includes("for me") || m.includes("personal")) return "self";
  return "unknown";
}

function parseDocuments(message: string): boolean | null {
  const m = norm(message);
  if (m.startsWith("y") || m.includes("have") || m.includes("ready")) return true;
  if (m.startsWith("n") || m.includes("not yet") || m.includes("need help")) return false;
  return null;
}

function missingForDraft(d: DraftFilingOrder): string[] {
  const missing: string[] = [];
  if (!d.serviceId) missing.push("Service type");
  if (!d.jurisdiction) missing.push("Jurisdiction");
  if (d.party === "unknown") missing.push("Who the filing is for");
  if (!d.urgency) missing.push("Urgency");
  if (d.hasDocuments === null) missing.push("Document readiness");
  if (!d.principalsSummary) missing.push("Directors / shareholders / applicants");
  return missing;
}

function nextQuestionFor(d: DraftFilingOrder): string | null {
  if (!d.serviceHint && !d.serviceId) {
    return "What would you like to file? Describe the outcome you need in one or two sentences.";
  }
  if (!d.jurisdiction) {
    return "Which jurisdiction should this filing be prepared for?";
  }
  if (d.party === "unknown") {
    return "Is this filing for you directly, or for a client you represent?";
  }
  if (!d.urgency) {
    return "What urgency do you need — standard, priority, or rush?";
  }
  if (d.hasDocuments === null) {
    return "Do you already have the core documents ready to upload?";
  }
  if (!d.principalsSummary) {
    return "Who are the directors, shareholders, or applicants we should reflect on the filing?";
  }
  if (
    d.additionalServices.length === 0 &&
    !d.notes.some((n) => n.toLowerCase().includes("additional")) &&
    !d.notes.some((n) => {
      const x = norm(n);
      return x === "no" || x === "none" || x === "no thanks" || x === "not needed";
    })
  ) {
    return "Do you need any additional services — for example registry searches, certified copies, or a bank-ready company pack?";
  }
  return null;
}

function confidenceScore(d: DraftFilingOrder, missing: string[]): number {
  const total = 6;
  const filled = total - Math.min(missing.length, total);
  return Math.round((filled / total) * 100);
}

export function processIntakeMessage(
  message: string,
  currentDraftOrder: DraftFilingOrder,
): IntakeEngineResult {
  const draft: DraftFilingOrder = {
    ...currentDraftOrder,
    notes: message.trim()
      ? [...currentDraftOrder.notes, message]
      : currentDraftOrder.notes,
  };

  const svc = matchService(message);
  if (svc.serviceId) {
    draft.serviceId = svc.serviceId;
    draft.serviceHint = svc.hint;
  }

  const jur = matchJurisdiction(message);
  if (jur) draft.jurisdiction = jur;

  const party = parseParty(message);
  if (party !== "unknown") draft.party = party;

  const urg = parseUrgency(message);
  if (urg) draft.urgency = urg;

  const docs = parseDocuments(message);
  if (docs !== null) draft.hasDocuments = docs;

  const lower = norm(message);

  if (
    draft.principalsSummary === null &&
    message.length > 12 &&
    (lower.includes("director") ||
      lower.includes("shareholder") ||
      lower.includes("applicant") ||
      lower.includes("officer") ||
      /\d/.test(message))
  ) {
    draft.principalsSummary = message.trim();
  }

  if (lower.includes("search") && !draft.additionalServices.includes("Registry search"))
    draft.additionalServices.push("Registry search");
  if (lower.includes("certified") && !draft.additionalServices.includes("Certified copies"))
    draft.additionalServices.push("Certified copies");
  if (lower.includes("bank") && !draft.additionalServices.includes("Bank-ready pack"))
    draft.additionalServices.push("Bank-ready pack");

  const missing = missingForDraft(draft);
  const nextQuestion = nextQuestionFor(draft);
  const confidence = confidenceScore(draft, missing);

  let assistantReply =
    "Recorded. The summary on the right reflects your latest answer.";
  if (svc.hint && svc.serviceId) {
    assistantReply = `Mapped to ${svc.hint}. ${assistantReply}`;
  }
  if (missing.length === 0) {
    assistantReply =
      "The draft is complete enough to open an order. Review the summary, then create the order when you are ready.";
  }

  return {
    draft,
    assistantReply,
    nextQuestion,
    missingFields: missing,
    confidence,
  };
}

export function draftToOrderTitle(draft: DraftFilingOrder): string {
  const svc = seedServices.find((s) => s.id === draft.serviceId);
  const serviceName = svc?.name ?? "Filing request";
  const jurisdiction = draft.jurisdiction ?? "TBD";
  return `${serviceName} — ${jurisdiction}`;
}

export function getDraftSummary(draft: DraftFilingOrder): {
  missingFields: string[];
  nextQuestion: string | null;
  confidence: number;
} {
  const missing = missingForDraft(draft);
  return {
    missingFields: missing,
    nextQuestion: nextQuestionFor(draft),
    confidence: confidenceScore(draft, missing),
  };
}

export function initialDraftOrder(): DraftFilingOrder {
  return {
    serviceHint: null,
    serviceId: null,
    jurisdiction: null,
    party: "unknown",
    urgency: null,
    hasDocuments: null,
    principalsSummary: null,
    additionalServices: [],
    notes: [],
  };
}
