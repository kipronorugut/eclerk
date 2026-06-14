export type UserRole = "client" | "admin" | "clerk" | "agent" | "reviewer";

export type OrganizationType =
  | "individual"
  | "sme"
  | "law_firm"
  | "accounting_firm"
  | "corporate_service_provider";

export type FilingOrderStatus =
  | "draft"
  | "awaiting_documents"
  | "in_review"
  | "filed"
  | "awaiting_registry"
  | "completed"
  | "rejected"
  | "on_hold";

export type Urgency = "standard" | "priority" | "rush";

export type MessageVisibility = "client" | "internal";

export type DocumentStatus = "pending" | "approved" | "rejected" | "superseded";

export type TaskStatus = "open" | "in_progress" | "blocked" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export type InvoiceStatus = "draft" | "sent" | "paid" | "void";

export type WorkflowStepStatus = "pending" | "in_progress" | "completed" | "skipped";

export type SlaRisk = "none" | "watch" | "breach";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  baseFee: number;
  disbursementEstimate: number;
  rushFee: number;
  estimatedTurnaround: string;
  requiredDocuments: string[];
  workflowTemplateId: string;
  active: boolean;
}

export interface FilingOrder {
  id: string;
  clientId: string;
  organizationId: string;
  serviceId: string;
  title: string;
  jurisdiction: string;
  urgency: Urgency;
  status: FilingOrderStatus;
  assignedOwnerId: string | null;
  createdAt: string;
  updatedAt: string;
  dueAt: string | null;
  feeEstimate: number;
  disbursementEstimate: number;
  totalEstimate: number;
  missingInformation: string[];
  clientVisibleStatus: string;
  internalRiskLevel: SlaRisk;
}

export interface WorkflowStep {
  id: string;
  orderId: string;
  name: string;
  description: string;
  ownerRole: UserRole;
  assignedTo: string | null;
  status: WorkflowStepStatus;
  dueAt: string | null;
  completedAt: string | null;
  clientVisible: boolean;
  requiresEvidence: boolean;
}

export interface Document {
  id: string;
  orderId: string | null;
  uploadedBy: string;
  name: string;
  type: string;
  status: DocumentStatus;
  url: string;
  createdAt: string;
}

export interface Task {
  id: string;
  orderId: string;
  title: string;
  description: string;
  assignedTo: string;
  role: UserRole;
  status: TaskStatus;
  priority: TaskPriority;
  dueAt: string | null;
}

export interface Message {
  id: string;
  orderId: string;
  senderId: string;
  visibility: MessageVisibility;
  body: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  orderId: string;
  actorId: string;
  action: string;
  metadata: Record<string, string | number | boolean | null>;
  createdAt: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  professionalFee: number;
  disbursement: number;
  rushFee: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
}

export interface WorkflowTemplateStep {
  id: string;
  name: string;
  ownerRole: UserRole;
  slaHours: number;
  requiredDocuments: string[];
  clientVisibleStatus: string;
  internalNotes: string;
  completionRequired: boolean;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  steps: WorkflowTemplateStep[];
}

export interface ComplianceReminder {
  id: string;
  organizationId: string;
  title: string;
  dueDate: string;
  relatedOrderId: string | null;
}

export interface Deliverable {
  id: string;
  orderId: string;
  name: string;
  type: string;
  availableAt: string;
}
