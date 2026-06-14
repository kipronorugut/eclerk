import { Download } from "lucide-react";
import type { Document } from "@/lib/types/domain";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils/order-utils";

export function DocumentCard({
  doc,
  filingLabel,
}: {
  doc: Document;
  filingLabel?: string;
}) {
  return (
    <div className="rounded-lg border border-border/70 bg-card px-4 py-3.5 sm:px-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">{doc.name}</p>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
            <span>{doc.type}</span>
            {filingLabel ? <span>{filingLabel}</span> : null}
            <span>{formatDate(doc.createdAt)}</span>
            <span className="capitalize">{doc.status.replace("_", " ")}</span>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => {}}>
          <Download className="mr-1.5 h-3.5 w-3.5" />
          Download
        </Button>
      </div>
    </div>
  );
}
