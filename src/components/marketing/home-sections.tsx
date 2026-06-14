"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { FadeInView, StaggerGrid, StaggerItem } from "@/components/marketing/fade-in-view";
import { SectionHeading } from "@/components/marketing/marketing-shell";

const services = [
  "Company incorporation",
  "Business permits",
  "Annual returns",
  "Beneficial ownership updates",
  "Registry searches",
  "Company changes",
  "Certified document retrieval",
  "Bank-ready company packs",
  "Compliance reminders",
];

export function CoverageSection() {
  return (
    <section className="kynd-section bg-kynd-sage/35">
      <div className="kynd-container px-6 sm:px-8 lg:px-0">
        <FadeInView>
          <SectionHeading
            eyebrow="Coverage"
            title="Corporate lifecycle filings"
            description="One desk for incorporations, permits, compliance cycles, and document-heavy registry work."
          />
        </FadeInView>

        <StaggerGrid className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service}>
              <div className="flex items-center gap-3 rounded-lg bg-white/70 px-5 py-4 ring-1 ring-black/[0.04] backdrop-blur-sm">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-kynd-plum/10 text-kynd-plum">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-[15px] text-kynd-charcoal">{service}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="bg-kynd-plum">
      <div className="kynd-container grid gap-6 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-20 lg:py-28">
        <FadeInView>
          <div className="relative overflow-hidden rounded-2xl bg-white/10 p-10 ring-1 ring-white/15 backdrop-blur-sm lg:p-12">
            <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-kynd-coral/30 blur-2xl" />
            <SectionHeading
              eyebrow="Clients"
              title={
                <>
                  A calm filing status desk — <em>always in sync</em>
                </>
              }
              description="Clear requests, predictable fees, and one place for documents, invoices, and deliverables."
              light
            />
            <Link
              href="/client"
              className="mt-8 inline-flex items-center gap-2 text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80"
            >
              Open client portal →
            </Link>
          </div>
        </FadeInView>

        <FadeInView delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl bg-kynd-coral/20 p-10 ring-1 ring-white/15 backdrop-blur-sm lg:p-12">
            <div className="pointer-events-none absolute -bottom-8 -left-8 size-40 rounded-full bg-kynd-peach/40 blur-2xl" />
            <SectionHeading
              eyebrow="Professionals"
              title={
                <>
                  Built for <em>filing factories</em>
                </>
              }
              description="Queues, SLAs, templates, and audit trails that scale across jurisdictions and service lines."
              light
            />
            <Link
              href="/admin"
              className="mt-8 inline-flex items-center gap-2 text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80"
            >
              View operations admin →
            </Link>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

export function TrustQuoteSection() {
  return (
    <section className="kynd-section">
      <div className="kynd-container px-6 sm:px-8 lg:px-0">
        <FadeInView>
          <div className="relative overflow-hidden rounded-2xl bg-kynd-plum px-8 py-14 sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -right-16 top-0 size-64 rounded-full bg-kynd-coral/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-8 bottom-0 size-48 rounded-full bg-kynd-plum/50 blur-2xl" />
            <blockquote className="relative max-w-3xl">
              <div className="pointer-events-none absolute -left-3 -top-10 select-none font-display text-[9rem] leading-none text-white/10" aria-hidden="true">
                {'"'}
              </div>
              <p className="relative font-display text-[clamp(1.5rem,3vw,2rem)] leading-snug text-white">
                Internal notes stay internal. Client updates stay client-safe.{" "}
                <em className="text-white/90">Every action is logged.</em>
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="size-11 rounded-full bg-kynd-coral/30 ring-2 ring-white/20" />
                <div>
                  <p className="text-sm text-white">Designed for evidence-heavy work</p>
                  <p className="text-sm text-white/60">Audit trails · Role-aware routing · SLA tracking</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
