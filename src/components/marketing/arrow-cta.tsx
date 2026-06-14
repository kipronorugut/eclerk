import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowCtaProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Text colour on dark/coloured backgrounds */
  light?: boolean;
};

export function ArrowCta({ href, children, className, light = true }: ArrowCtaProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3.5 text-base font-normal no-underline transition-opacity hover:opacity-90",
        light ? "text-white" : "text-kynd-charcoal",
        className,
      )}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-kynd-plum shadow-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="size-[18px] text-white" strokeWidth={1.75} />
      </span>
      <span>{children}</span>
    </Link>
  );
}
