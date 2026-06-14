"use client";

import { Topbar } from "@/components/layout/topbar";

export default function AdminReportsPage() {
  return (
    <div>
      <Topbar
        title="Reports"
        description="Operational analytics — connect warehouse in a later phase."
      />
      <div className="px-4 py-8 text-sm text-muted-foreground lg:px-8">
        Reporting views are intentionally minimal in this MVP. Export and scheduled reports come next.
      </div>
    </div>
  );
}
