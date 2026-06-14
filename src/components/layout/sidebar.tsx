"use client";

import type { NavItem } from "@/lib/constants/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Sidebar({
  items,
  productLabel,
}: {
  items: NavItem[];
  productLabel: string;
}) {
  const pathname = usePathname();
  return (
    <aside className="hidden w-[15.5rem] shrink-0 border-r border-border/80 bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-[3.25rem] items-center border-b border-sidebar-border/80 px-4">
        <div>
          <p className="text-[13px] font-semibold tracking-tight text-sidebar-foreground">
            Clerkly
          </p>
          <p className="text-[11px] leading-tight text-muted-foreground">{productLabel}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 p-2.5">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href + "/"));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors",
                active
                  ? "bg-foreground/[0.06] font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
              )}
            >
              <Icon className="h-[15px] w-[15px] shrink-0 opacity-70" strokeWidth={1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border/80 px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">
        Demo workspace. Data resets on refresh unless you add persistence.
      </div>
    </aside>
  );
}
