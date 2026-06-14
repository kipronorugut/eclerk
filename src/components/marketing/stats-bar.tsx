"use client";

import { Clock, Eye, ShieldCheck, Sparkles } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/marketing/fade-in-view";

const stats = [
  {
    icon: Clock,
    label: "Fast",
    detail: "Structured intake to live order in minutes",
  },
  {
    icon: ShieldCheck,
    label: "Accurate",
    detail: "Checklists, fees, and owners locked at intake",
  },
  {
    icon: Eye,
    label: "Transparent",
    detail: "Client-safe status without internal noise",
  },
  {
    icon: Sparkles,
    label: "Customisable",
    detail: "Workflows per jurisdiction and service line",
  },
];

export function StatsBar() {
  return (
    <section className="relative z-10 -mt-10 px-6 sm:px-8 lg:px-20">
      <div className="kynd-container">
        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="group rounded-kynd-md bg-white p-6 shadow-kynd-card ring-1 ring-black/[0.04] transition-shadow duration-200 hover:shadow-soft">
                <div className="flex size-10 items-center justify-center rounded-md bg-kynd-plum/10 text-kynd-plum transition-colors duration-200 group-hover:bg-kynd-plum/15">
                  <stat.icon className="size-5 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.5} />
                </div>
                <p className="mt-4 font-display text-xl text-kynd-charcoal">{stat.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-kynd-grey">{stat.detail}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
