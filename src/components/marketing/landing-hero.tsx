"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowCta } from "@/components/marketing/arrow-cta";
import { StatusBadge } from "@/components/status-badge";

const trustedBy = [
  "East Africa Law",
  "Nairobi Corporate",
  "Registry Partners",
  "Summit Accounting",
  "Coastal Secretarial",
];

export function LandingHero() {
  return (
    <section className="relative kynd-hero min-h-[92vh] overflow-hidden">
      {/* Dot grid pattern */}
      <div className="pointer-events-none absolute inset-0 hero-dots" />

      {/* Organic background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] top-[15%] size-[520px] rounded-full bg-white/12 blur-3xl" />
        <div className="absolute -right-[5%] bottom-[5%] size-[440px] rounded-full bg-kynd-plum/30 blur-3xl" />
        <div className="absolute left-[38%] top-[3%] size-[260px] rounded-full bg-kynd-peach/18 blur-2xl" />
        <div className="absolute right-[20%] top-[50%] size-[180px] rounded-full bg-white/8 blur-2xl" />
      </div>

      <div className="kynd-container relative grid gap-14 px-6 pb-16 pt-28 sm:px-8 lg:grid-cols-[42%_58%] lg:items-center lg:gap-12 lg:px-20 lg:pb-24 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="kynd-eyebrow !text-white/95">Filing operations</p>
          <h1 className="mt-4 text-balance font-display text-hero font-normal leading-[1.02] text-white">
            Company filings, permits, and compliance —{" "}
            <em className="text-white/95">easy to understand and act on</em>.
          </h1>
          <p className="mt-7 max-w-lg text-pretty text-body font-normal leading-relaxed text-white/88">
            Describe what you need. Clerkly structures the order, collects the right
            documents, and routes the work so your team and clients stay aligned.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <ArrowCta href="/client/intake">Start a filing</ArrowCta>
            <Link href="/demo" className="btn-kynd-ghost">
              View demo
            </Link>
          </div>

          <div className="mt-14 border-t border-white/20 pt-8">
            <p className="font-label text-xs uppercase tracking-[0.2em] text-white/60">
              Trusted by filing teams across East Africa
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {trustedBy.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs text-white/90 backdrop-blur-sm"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:translate-y-6"
        >
          {/* Decorative offset card */}
          <div className="absolute -right-4 -top-4 hidden size-full rounded-2xl bg-kynd-plum/30 lg:block" />

          <div className="relative overflow-hidden rounded-2xl bg-white/12 shadow-[0_32px_64px_-16px_rgba(88,38,70,0.35)] ring-1 ring-white/25 backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-white/15 bg-white/8 px-4 py-3">
              <span className="size-2.5 rounded-full bg-white/35" aria-hidden />
              <span className="size-2.5 rounded-full bg-white/35" aria-hidden />
              <span className="size-2.5 rounded-full bg-white/35" aria-hidden />
              <span className="ml-2 flex-1 truncate rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-center text-[11px] text-white/75">
                clerkly.app / orders / incorp-kenya
              </span>
            </div>

            <div className="bg-kynd-cream p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="kynd-eyebrow text-[12px]">Active order</p>
                  <p className="mt-2 font-display text-2xl font-normal text-kynd-charcoal">
                    Company incorporation
                  </p>
                  <p className="mt-1.5 text-sm text-kynd-grey">Kenya · Standard pathway</p>
                </div>
                <StatusBadge status="awaiting_documents" />
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Progress", value: "68%" },
                  { label: "SLA", value: "3 days" },
                  { label: "Owner", value: "Registry clerk" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-white px-4 py-3 ring-1 ring-black/[0.04]"
                  >
                    <p className="text-[11px] uppercase tracking-wide text-kynd-mauve">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-lg text-kynd-charcoal">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.05]">
                  <div className="progress-fill h-full w-[68%] rounded-full" />
                </div>
              </div>

              <dl className="mt-6 divide-y divide-border text-sm">
                <div className="flex justify-between gap-4 py-3.5 first:pt-0">
                  <dt className="text-kynd-grey">Awaiting from client</dt>
                  <dd className="max-w-[50%] text-right text-kynd-charcoal">
                    Director ID, shareholder details
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-kynd-grey">Next step</dt>
                  <dd className="text-right font-normal text-kynd-plum">Upload documents</dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
