import Link from "next/link";
import {
  AudienceSection,
  CoverageSection,
  TrustQuoteSection,
} from "@/components/marketing/home-sections";
import { HowItWorksSection } from "@/components/marketing/how-it-works";
import { LandingHero } from "@/components/marketing/landing-hero";
import { MarketingShell, SectionHeading } from "@/components/marketing/marketing-shell";
import { StatsBar } from "@/components/marketing/stats-bar";
import { WhyClerklySection } from "@/components/marketing/why-clerkly-section";
import { ArrowCta } from "@/components/marketing/arrow-cta";
import { FadeInView } from "@/components/marketing/fade-in-view";
import { ServiceCard } from "@/components/service-card";
import { seedServices } from "@/lib/mock/seed";

export default function HomePage() {
  const pricingServices = seedServices.filter((s) =>
    [
      "svc_incorporation",
      "svc_permit",
      "svc_annual_return",
      "svc_bo",
      "svc_change",
      "svc_search",
      "svc_certified",
      "svc_bank_pack",
    ].includes(s.id),
  );

  return (
    <MarketingShell navVariant="hero">
      <LandingHero />
      <StatsBar />
      <HowItWorksSection />
      <CoverageSection />

      <WhyClerklySection />

      <AudienceSection />
      <TrustQuoteSection />

      <section className="border-y border-border bg-white">
        <div className="kynd-container flex flex-col items-start justify-between gap-8 px-6 py-16 sm:flex-row sm:items-center sm:px-8 lg:px-0 lg:py-20">
          <FadeInView>
            <p className="kynd-eyebrow">Get started</p>
            <p className="mt-3 font-display text-section-h3 text-kynd-charcoal">
              Open a filing desk today
            </p>
            <p className="mt-3 max-w-md text-body text-kynd-grey">
              Start from client intake, or review the operations queue in the admin portal.
            </p>
          </FadeInView>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/client/intake" className="btn-kynd-primary">
              Start a filing
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-kynd-coral px-6 py-2.5 text-[15px] text-kynd-coral no-underline transition-opacity hover:opacity-80"
            >
              Browse services
            </Link>
          </div>
        </div>
      </section>

      <section className="kynd-section">
        <div className="kynd-container px-6 sm:px-8 lg:px-0">
          <FadeInView>
            <SectionHeading
              eyebrow="Services"
              title="Representative engagements"
              description="Each engagement includes a checklist, fee estimate, and workflow template."
              action={
                <Link
                  href="/pricing"
                  className="hidden text-[15px] text-kynd-plum no-underline hover:opacity-80 sm:inline"
                >
                  View full menu →
                </Link>
              }
            />
          </FadeInView>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {pricingServices.map((s) => (
              <ServiceCard key={s.id} service={s} variant="marketing" />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-kynd-hero py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-1/2 size-80 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="kynd-container relative flex flex-col items-start gap-10 px-6 sm:px-8 lg:px-0">
          <h2 className="max-w-2xl text-balance font-display text-display font-normal text-white">
            Your next filing deserves a desk that&apos;s{" "}
            <em className="text-white/90">clear, calm, and complete</em>.
          </h2>
          <ArrowCta href="/client/intake">Start your first filing</ArrowCta>
        </div>
      </section>
    </MarketingShell>
  );
}
