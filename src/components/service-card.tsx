import Link from "next/link";
import type { Service } from "@/lib/types/domain";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/order-utils";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const toneByService: Record<string, "sky" | "peach" | "sage" | "teal" | "coral"> = {
  svc_incorporation: "sky",
  svc_permit: "peach",
  svc_annual_return: "sage",
  svc_bo: "teal",
  svc_change: "coral",
  svc_search: "sky",
  svc_certified: "peach",
  svc_bank_pack: "sage",
};

export function ServiceCard({
  service,
  ctaHref,
  variant = "default",
}: {
  service: Service;
  ctaHref?: string;
  variant?: "default" | "marketing";
}) {
  const href = ctaHref ?? `/client/intake?service=${encodeURIComponent(service.id)}`;

  if (variant === "marketing") {
    const tone = toneByService[service.id] ?? "sky";
    const toneClasses = {
      sky: "bg-kynd-sky",
      peach: "bg-kynd-peach",
      sage: "bg-kynd-sage",
      teal: "bg-kynd-teal",
      coral: "bg-kynd-coral text-white",
    } as const;

    return (
      <article
        className={cn(
          "group flex h-full flex-col rounded-kynd-md p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft",
          toneClasses[tone],
          tone === "coral" ? "text-white" : "text-kynd-charcoal",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-[11px] uppercase tracking-wider opacity-70">
              {service.category}
            </p>
            <h3 className="mt-2 font-display text-[1.375rem] leading-snug font-normal">
              {service.name}
            </h3>
          </div>
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-md transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              tone === "coral" ? "bg-white/15" : "bg-kynd-plum text-white",
            )}
          >
            <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </span>
        </div>

        <p
          className={cn(
            "mt-4 flex-1 text-[15px] leading-relaxed",
            tone === "coral" ? "text-white/85" : "text-kynd-grey",
          )}
        >
          {service.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-8">
          <div>
            <p className="font-label text-[11px] uppercase tracking-wider opacity-60">From</p>
            <p className="mt-1 font-display text-xl tabular-nums">
              {formatCurrency(service.baseFee + service.disbursementEstimate)}
            </p>
          </div>
          <div>
            <p className="font-label text-[11px] uppercase tracking-wider opacity-60">
              Turnaround
            </p>
            <p className="mt-1 font-display text-xl">{service.estimatedTurnaround}</p>
          </div>
        </div>

        <ul className="mt-5 space-y-1.5 text-sm opacity-80">
          {service.requiredDocuments.slice(0, 3).map((d) => (
            <li key={d} className="flex gap-2">
              <span>·</span>
              <span>{d}</span>
            </li>
          ))}
          {service.requiredDocuments.length > 3 ? (
            <li className="opacity-60">+ {service.requiredDocuments.length - 3} more</li>
          ) : null}
        </ul>

        <Link
          href={href}
          className={cn(
            "mt-8 inline-flex w-fit items-center gap-2 text-[15px] no-underline transition-opacity hover:opacity-80",
            tone === "coral" ? "text-white" : "text-kynd-plum",
          )}
        >
          Request this service
          <ArrowUpRight className="size-4" strokeWidth={1.75} />
        </Link>
      </article>
    );
  }

  return (
    <Card className="border-border/70 shadow-none transition-colors hover:border-border">
      <CardHeader>
        <CardTitle className="text-base">{service.name}</CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex flex-wrap gap-8 text-muted-foreground">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              From
            </p>
            <p className="mt-1 font-semibold tabular-nums text-foreground">
              {formatCurrency(service.baseFee + service.disbursementEstimate)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Turnaround
            </p>
            <p className="mt-1 font-medium text-foreground">{service.estimatedTurnaround}</p>
          </div>
        </div>
        <details className="disclosure group rounded-lg border border-border/80 bg-muted/20 px-3 py-2">
          <summary className="flex cursor-pointer items-center justify-between text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            <span>Requirements</span>
            <span className="text-[10px] font-normal normal-case tracking-normal text-muted-foreground/80 group-open:hidden">
              Show
            </span>
            <span className="hidden text-[10px] font-normal normal-case tracking-normal text-muted-foreground/80 group-open:inline">
              Hide
            </span>
          </summary>
          <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground">
            {service.requiredDocuments.map((d) => (
              <li key={d} className="flex gap-2">
                <span className="text-muted-foreground/50">·</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </details>
      </CardContent>
      <CardFooter className="border-t border-border/60 bg-muted/15">
        <Link href={href} className={cn(buttonVariants({ size: "sm" }), "w-full sm:w-auto")}>
          Request this service
        </Link>
      </CardFooter>
    </Card>
  );
}
