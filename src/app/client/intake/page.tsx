import { Suspense } from "react";
import { IntakePageClient } from "./intake-client";

export default function IntakePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading…</div>}>
      <IntakePageClient />
    </Suspense>
  );
}
