"use client";

import { GitBranch, Layers, Users } from "lucide-react";
import { FadeInView } from "@/components/marketing/fade-in-view";
import { KyndContentCard, SectionHeading } from "@/components/marketing/marketing-shell";

export function WhyClerklySection() {
  return (
    <section className="kynd-section bg-kynd-cream">
      <div className="kynd-container px-6 sm:px-8 lg:px-0">
        <FadeInView>
          <SectionHeading
            eyebrow="Why Clerkly"
            title={
              <>
                Operations-grade control, <em>client-grade clarity</em>
              </>
            }
            description="For teams who cannot afford ambiguity, dropped handoffs, or unclear scope."
          />
        </FadeInView>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <KyndContentCard
            tone="sky"
            icon={Layers}
            title="Structured orders"
            body="Intake becomes an order with fees, documents, owners, and SLAs — not a lost email thread."
          />
          <KyndContentCard
            tone="peach"
            icon={GitBranch}
            title="Role-aware routing"
            body="Clerks, reviewers, and admins work on one spine with evidence and accountability."
          />
          <KyndContentCard
            tone="teal"
            icon={Users}
            title="Clear status"
            body="Clients see what is in motion, what is missing, and what it should cost — without internal noise."
          />
        </div>
      </div>
    </section>
  );
}
