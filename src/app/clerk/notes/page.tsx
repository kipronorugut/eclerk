"use client";

import { Topbar } from "@/components/layout/topbar";

export default function ClerkNotesPage() {
  return (
    <div>
      <Topbar
        title="Notes"
        description="Personal working notes — not visible to clients."
      />
      <div className="px-4 py-8 text-sm text-muted-foreground lg:px-8">
        Notebook view ships in the next iteration. Use internal notes on orders for now.
      </div>
    </div>
  );
}
