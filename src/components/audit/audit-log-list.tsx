import type { AuditLog } from "@/lib/types/domain";
import { formatDate } from "@/lib/utils/order-utils";

export function AuditLogList({
  entries,
  usersById,
}: {
  entries: AuditLog[];
  usersById: Record<string, string>;
}) {
  return (
    <ol className="space-y-3">
      {entries.map((e) => (
        <li
          key={e.id}
          className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium text-foreground">{e.action}</p>
            <span className="text-xs text-muted-foreground">
              {formatDate(e.createdAt)}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {usersById[e.actorId] ?? e.actorId}
          </p>
          {Object.keys(e.metadata).length > 0 ? (
            <pre className="mt-2 max-h-28 overflow-auto rounded-lg bg-background p-2 text-[11px] text-muted-foreground">
              {JSON.stringify(e.metadata, null, 2)}
            </pre>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
