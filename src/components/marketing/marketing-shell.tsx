"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/pricing", label: "Services" },
  { href: "/demo", label: "Demo" },
  { href: "/client", label: "Client" },
];

export function MarketingNav({ variant = "default" }: { variant?: "default" | "hero" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHero = variant === "hero";

  useEffect(() => {
    if (!isHero) return;
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHero]);

  const solidNav = !isHero || scrolled;

  return (
    <header
      className={cn(
        "z-50 transition-all duration-300",
        isHero && !solidNav
          ? "absolute inset-x-0 top-0 bg-transparent"
          : "sticky top-0 border-b border-border/80 bg-kynd-cream/90 backdrop-blur-md",
      )}
    >
      <div className="kynd-container flex h-[72px] items-center justify-between px-6 sm:px-8 lg:px-20">
        <Link
          href="/"
          className={cn(
            solidNav
              ? "font-display text-lg tracking-wide text-kynd-plum no-underline"
              : "kynd-nav-logo",
          )}
        >
          {solidNav ? "Clerkly" : "CLERKLY"}
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-1 text-[15px] md:flex",
            solidNav ? "text-kynd-grey" : "text-white",
          )}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3.5 py-2 transition-colors",
                solidNav
                  ? "hover:bg-white hover:text-kynd-charcoal"
                  : "hover:bg-white/10 hover:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/client/intake"
            className={cn(
              "ml-3 inline-flex items-center justify-center text-[15px] font-normal transition-opacity hover:opacity-90",
              solidNav
                ? "btn-kynd-primary rounded-kynd"
                : "rounded-full bg-kynd-plum px-6 py-2.5 text-white",
            )}
          >
            Start a filing
          </Link>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-md md:hidden",
            solidNav ? "text-kynd-charcoal" : "text-white",
          )}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border bg-kynd-cream px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-kynd-charcoal"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/client/intake"
              className="btn-kynd-primary mt-2 rounded-kynd"
              onClick={() => setMobileOpen(false)}
            >
              Start a filing
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="relative bg-kynd-plum text-white before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent">
      <div className="kynd-container px-6 py-16 sm:px-8 lg:px-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl tracking-wide">Clerkly</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">
              The filing desk for teams who need structured orders, clear client status,
              and evidence-heavy workflows — from intake through completion.
            </p>
          </div>

          <div>
            <p className="font-label text-eyebrow !text-white/50">Product</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/75">
              <li>
                <Link href="/pricing" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/demo" className="transition-colors hover:text-white">
                  Demo
                </Link>
              </li>
              <li>
                <Link href="/client/intake" className="transition-colors hover:text-white">
                  Start a filing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-label text-eyebrow !text-white/50">Portals</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/75">
              <li>
                <Link href="/client" className="transition-colors hover:text-white">
                  Client portal
                </Link>
              </li>
              <li>
                <Link href="/clerk" className="transition-colors hover:text-white">
                  Clerk workspace
                </Link>
              </li>
              <li>
                <Link href="/admin" className="transition-colors hover:text-white">
                  Operations admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Clerkly. All rights reserved.</p>
          <p>Demo environment — no submissions to government systems.</p>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-3">
        {eyebrow ? (
          <div className="flex items-center gap-2.5">
            <span className={cn("block size-1.5 rounded-full", light ? "bg-white/60" : "bg-kynd-coral")} />
            <p className={cn("kynd-eyebrow", light && "!text-white/90")}>{eyebrow}</p>
          </div>
        ) : null}
        <h2
          className={cn(
            "text-balance font-display text-display font-normal tracking-normal",
            light ? "text-white [&_em]:text-white/90" : "text-kynd-charcoal",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "max-w-xl text-body font-normal",
              light ? "text-white/85" : "text-kynd-grey",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function MarketingShell({
  children,
  className,
  navVariant = "default",
}: {
  children: ReactNode;
  className?: string;
  navVariant?: "default" | "hero";
}) {
  return (
    <div className={cn("min-h-screen bg-background", className)}>
      <MarketingNav variant={navVariant} />
      <main>{children}</main>
      <MarketingFooter />
    </div>
  );
}

export function KyndContentCard({
  tone,
  title,
  body,
  icon: Icon,
  href,
  ctaLabel = "Learn more",
}: {
  tone: "coral" | "plum" | "sky" | "sage" | "teal" | "peach";
  title: string;
  body: string;
  icon?: LucideIcon;
  href?: string;
  ctaLabel?: string;
}) {
  const darkText = tone === "sky" || tone === "sage" || tone === "teal" || tone === "peach";

  const toneClasses = {
    coral: "kynd-card--coral",
    plum: "kynd-card--plum",
    sky: "kynd-card--sky",
    sage: "kynd-card--sage",
    teal: "kynd-card--teal",
    peach: "kynd-card--peach",
  } as const;

  return (
    <div
      className={cn(
        "kynd-card group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1",
        toneClasses[tone],
      )}
    >
      {Icon ? (
        <div
          className={cn(
            "mb-5 flex size-11 items-center justify-center rounded-md",
            darkText ? "bg-kynd-plum/10 text-kynd-plum" : "bg-white/15 text-white",
          )}
        >
          <Icon className="size-5" strokeWidth={1.5} />
        </div>
      ) : null}
      <h3
        className={cn(
          "font-display text-[1.375rem] leading-tight font-normal",
          darkText ? "text-kynd-charcoal" : "text-white",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-3 flex-1 text-[15px] leading-relaxed",
          darkText ? "text-kynd-grey" : "text-white/85",
        )}
      >
        {body}
      </p>
      {href ? (
        <Link
          href={href}
          className={cn(
            "mt-8 inline-flex items-center gap-3.5 text-base font-normal no-underline",
            darkText ? "text-kynd-plum" : "text-white",
          )}
        >
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-md transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              darkText ? "bg-kynd-plum text-white" : "bg-white/15 text-white",
            )}
          >
            ↗
          </span>
          <span>{ctaLabel}</span>
        </Link>
      ) : null}
    </div>
  );
}
