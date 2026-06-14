import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  LineChart,
  Settings,
  Shield,
  Users,
  Workflow,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const clientNav: NavItem[] = [
  { href: "/client", label: "Overview", icon: LayoutDashboard },
  { href: "/client/intake", label: "New request", icon: FileText },
  { href: "/client/filings", label: "Filings", icon: ClipboardList },
  { href: "/client/documents", label: "Vault", icon: Building2 },
  { href: "/client/compliance", label: "Compliance", icon: Shield },
  { href: "/client/billing", label: "Billing", icon: CreditCard },
  { href: "/client/settings", label: "Settings", icon: Settings },
];

export const adminNav: NavItem[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/catalogue", label: "Services", icon: FileText },
  { href: "/admin/workflows", label: "Workflows", icon: Workflow },
  { href: "/admin/clients", label: "Clients", icon: Users },
  { href: "/admin/agents", label: "Agents", icon: Users },
  { href: "/admin/billing", label: "Billing", icon: CreditCard },
  { href: "/admin/reports", label: "Reports", icon: LineChart },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export const clerkNav: NavItem[] = [
  { href: "/clerk/tasks", label: "Tasks", icon: ClipboardList },
  { href: "/clerk/orders", label: "Orders", icon: LayoutDashboard },
  { href: "/clerk/documents", label: "Documents", icon: FileText },
  { href: "/clerk/notes", label: "Notes", icon: Building2 },
  { href: "/clerk/settings", label: "Settings", icon: Settings },
];
