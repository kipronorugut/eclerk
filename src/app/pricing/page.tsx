import Link from "next/link";
import { ArrowCta } from "@/components/marketing/arrow-cta";
import { FadeInView } from "@/components/marketing/fade-in-view";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { ServiceCard } from "@/components/service-card";
import { seedServices } from "@/lib/mock/seed";

export const metadata = {
  title: "Services",
};

export default function PricingPage() {
  return (
    <MarketingShell>
      <PageHero
        variant="gradient"
        eyebrow="Services"
        title={
          <>
            A complete filing menu — <em>priced with clarity</em>
          </>
        }
        description="Starting points for professional fees and estimated disbursements. Final invoicing reflects actual registry costs and scope."
      >
        <ArrowCta href="/client/intake">Start a filing</ArrowCta>
      </PageHero>

      <section className="kynd-section">
        <div className="kynd-container px-6 sm:px-8 lg:px-0">
          <FadeInView>
            <p className="max-w-2xl text-body text-kynd-grey">
              Every service includes a document checklist, fee breakdown, SLA estimate, and
              workflow template. Select a service to begin structured intake.
            </p>
          </FadeInView>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {seedServices.map((s) => (
              <ServiceCard key={s.id} service={s} variant="marketing" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-kynd-plum py-16">
        <div className="kynd-container flex flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-0">
          <div>
            <p className="font-display text-2xl text-white">Not sure where to start?</p>
            <p className="mt-2 max-w-md text-[15px] text-white/75">
              Describe your need in plain language — Clerkly will structure the right order.
            </p>
          </div>
          <Link
            href="/client/intake"
            className="inline-flex items-center justify-center rounded-kynd bg-white px-6 py-2.5 text-[15px] text-kynd-plum no-underline transition-opacity hover:opacity-90"
          >
            Open intake chat
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
