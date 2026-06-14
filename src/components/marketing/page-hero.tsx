import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  variant = "cream",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  variant?: "cream" | "gradient" | "plum";
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        variant === "gradient" && "kynd-hero",
        variant === "plum" && "bg-kynd-plum",
        variant === "cream" && "border-b border-border bg-kynd-cream",
      )}
    >
      {variant === "gradient" ? (
        <>
          <div className="pointer-events-none absolute inset-0 hero-dots" />
          <div className="pointer-events-none absolute -left-32 top-0 size-[420px] rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 size-[320px] rounded-full bg-kynd-plum/20 blur-3xl" />
        </>
      ) : null}

      <div className="kynd-container relative px-6 py-20 sm:px-8 lg:px-20 lg:py-28">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p
              className={cn(
                "kynd-eyebrow",
                (variant === "gradient" || variant === "plum") && "!text-white/90",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "mt-3 text-balance font-display text-display font-normal",
              variant === "cream" ? "text-kynd-charcoal" : "text-white",
            )}
          >
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                "mt-5 max-w-2xl text-body",
                variant === "cream" ? "text-kynd-grey" : "text-white/85",
              )}
            >
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
