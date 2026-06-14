"use client";

import {
  ArrowRight,
  CheckCircle2,
  FileUp,
  MessageSquare,
  Package,
  Send,
} from "lucide-react";
import { FadeInView, StaggerGrid, StaggerItem } from "@/components/marketing/fade-in-view";
import { SectionHeading } from "@/components/marketing/marketing-shell";

const steps = [
  {
    icon: MessageSquare,
    title: "Describe your need",
    body: "Tell Clerkly what you need in plain language — incorporation, permit, return, or change.",
  },
  {
    icon: Package,
    title: "Get a structured order",
    body: "Intake becomes an order with scope, fees, document checklist, and assigned owners.",
  },
  {
    icon: FileUp,
    title: "Upload to the vault",
    body: "Clients and clerks upload evidence to one secure place — no scattered email threads.",
  },
  {
    icon: CheckCircle2,
    title: "Clerks complete the work",
    body: "Operations run the workflow with SLAs, internal notes, and a full audit trail.",
  },
  {
    icon: Send,
    title: "Client-safe updates",
    body: "Status stays clear for clients while internal context stays internal.",
  },
  {
    icon: ArrowRight,
    title: "Deliverables & renewals",
    body: "Final documents land in one desk, with renewal reminders before deadlines slip.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="kynd-section bg-white">
      <div className="kynd-container px-6 sm:px-8 lg:px-0">
        <FadeInView>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From intake to registry-ready work —{" "}
                <em>structured every step</em>
              </>
            }
            description="The filing narrative stays intact while the operational spine stays disciplined."
          />
        </FadeInView>

        <StaggerGrid className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <StaggerItem key={step.title}>
              <div className="group relative h-full overflow-hidden rounded-kynd-md border border-border/80 bg-kynd-cream/50 p-7 transition-all duration-200 hover:border-kynd-coral/40 hover:bg-white hover:shadow-lift">
                {/* Left accent bar */}
                <div className="absolute left-0 top-0 h-full w-0.5 bg-kynd-coral/0 transition-all duration-300 group-hover:bg-kynd-coral/70" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex size-11 items-center justify-center rounded-md bg-kynd-coral/15 text-kynd-coral transition-colors group-hover:bg-kynd-coral/20">
                    <step.icon className="size-5" strokeWidth={1.5} />
                  </div>
                  <span className="flex size-7 items-center justify-center rounded-full bg-kynd-plum text-[11px] font-medium text-white tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.25rem] leading-snug text-kynd-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-kynd-grey">{step.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
