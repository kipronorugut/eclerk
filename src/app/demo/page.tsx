import Link from "next/link";
import { ArrowCta } from "@/components/marketing/arrow-cta";
import { FadeInView } from "@/components/marketing/fade-in-view";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { StatusBadge } from "@/components/status-badge";

const workflowSteps = [
  { label: "Intake received", status: "done" },
  { label: "Order structured", status: "done" },
  { label: "Awaiting documents", status: "active" },
  { label: "Registry submission", status: "pending" },
  { label: "Deliverables released", status: "pending" },
];

export default function DemoPage() {
  return (
    <MarketingShell>
      <PageHero
        variant="gradient"
        eyebrow="Demo workflow"
        title={
          <>
            See how a filing desk order <em>looks inside Clerkly</em>
          </>
        }
        description="This read-only snapshot mirrors what clients and operators see once intake is converted into a structured order."
      >
        <ArrowCta href="/client/intake">Try intake yourself</ArrowCta>
      </PageHero>

      <section className="kynd-section">
        <div className="kynd-container px-6 sm:px-8 lg:px-0">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeInView>
              <div className="overflow-hidden rounded-2xl bg-white shadow-kynd-card ring-1 ring-black/[0.04]">
                <div className="border-b border-border bg-kynd-cream px-6 py-4">
                  <p className="kynd-eyebrow text-[12px]">Live order snapshot</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-2xl text-kynd-charcoal">
                        Company Incorporation
                      </p>
                      <p className="mt-1 text-sm text-kynd-grey">Kenya · Order #INC-2847</p>
                    </div>
                    <StatusBadge status="awaiting_documents" />
                  </div>
                </div>

                <dl className="divide-y divide-border px-6 text-sm">
                  {[
                    { label: "Missing documents", value: "Director ID, Shareholder details" },
                    { label: "SLA target", value: "3 business days" },
                    { label: "Assigned clerk", value: "Registry Clerk · Jane M." },
                    { label: "Next action", value: "Upload documents" },
                    { label: "Client fee estimate", value: "KES 45,000" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between gap-6 py-4">
                      <dt className="text-kynd-grey">{row.label}</dt>
                      <dd className="text-right font-normal text-kynd-charcoal">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap gap-3 border-t border-border bg-kynd-cream/50 px-6 py-5">
                  <Link href="/client/intake" className="btn-kynd-primary">
                    Start a filing
                  </Link>
                  <Link
                    href="/admin/orders"
                    className="inline-flex items-center justify-center rounded-full border border-kynd-plum px-5 py-2.5 text-[15px] text-kynd-plum no-underline hover:opacity-80"
                  >
                    View operations queue
                  </Link>
                </div>
              </div>
            </FadeInView>

            <FadeInView delay={0.1}>
              <div>
                <p className="kynd-eyebrow">Workflow progress</p>
                <h2 className="mt-3 font-display text-section-h3 text-kynd-charcoal">
                  One spine from intake to delivery
                </h2>
                <p className="mt-4 text-body text-kynd-grey">
                  Every step is tracked, assigned, and logged. Clients see a simplified view;
                  operators see the full operational context.
                </p>

                <ol className="mt-10 space-y-0">
                  {workflowSteps.map((step, idx) => (
                    <li key={step.label} className="relative flex gap-5 pb-8 last:pb-0">
                      {idx < workflowSteps.length - 1 ? (
                        <span className="absolute left-[15px] top-8 h-[calc(100%-8px)] w-px bg-border" />
                      ) : null}
                      <span
                        className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-label ${
                          step.status === "done"
                            ? "bg-kynd-plum text-white"
                            : step.status === "active"
                              ? "bg-kynd-coral text-white ring-4 ring-kynd-coral/20"
                              : "bg-muted text-kynd-mauve"
                        }`}
                      >
                        {step.status === "done" ? "✓" : idx + 1}
                      </span>
                      <div className="pt-1">
                        <p
                          className={`text-[15px] ${
                            step.status === "pending"
                              ? "text-kynd-mauve"
                              : "text-kynd-charcoal"
                          }`}
                        >
                          {step.label}
                        </p>
                        {step.status === "active" ? (
                          <p className="mt-1 text-sm text-kynd-coral">In progress now</p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
