"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { NavItem } from "@/lib/constants/navigation";
import { Sidebar } from "@/components/layout/sidebar";

export function AppShell({
  navItems,
  productLabel,
  children,
}: {
  navItems: NavItem[];
  productLabel: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar items={navItems} productLabel={productLabel} />
      <div className="flex min-h-screen flex-1 flex-col">
        <div className="flex h-14 items-center justify-between border-b border-border px-4 lg:hidden">
          <div>
            <p className="text-sm font-semibold">Clerkly</p>
            <p className="text-[11px] text-muted-foreground">{productLabel}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Open navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
        {open ? (
          <div className="border-b border-border bg-card px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
        <div className="flex-1">
          <div className="mx-auto w-full max-w-app px-5 pb-16 pt-0 sm:px-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
