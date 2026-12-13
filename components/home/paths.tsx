import Link from "next/link"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

const PATHS = [
  {
    id: undefined as string | undefined,
    audience: "Starters & SMEs",
    title: "Cash Flow & Admin",
    body: "Quote, invoice, collect, pay out and see your cash.",
    modules: ["Quotation", "Invoice", "Receipt", "Payment Voucher", "Financial Snapshot"],
    cta: "See the Cash Flow Demo",
    href: "/contact?service=cash-flow-demo",
    color: "#19c3b0",
    featured: true,
  },
  {
    id: undefined,
    audience: "Growing & mid-size",
    title: "Operations, Assets & Supply Chain",
    body: "One system for manpower, assets and supply chain.",
    modules: ["Supply Chain", "Asset", "Manpower", "HR", "Finance"],
    cta: "Walk Through PR-to-GRN & Asset Tracking",
    href: "/contact?service=pr-to-grn-asset",
    color: "#4f8cff",
    featured: false,
  },
  {
    id: "flagship",
    audience: "Subcontractors",
    title: "Construction PM",
    body: "Site operations end-to-end, from progress certification to payment tracking with retention schedules.",
    modules: ["IPC", "Claim", "HSE", "Retention"],
    cta: "See the Claim & IPC Flow",
    href: "/contact?service=construction-claim-ipc",
    color: "#ffb547",
    featured: false,
  },
]

export default function Paths() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="Who it's for"
            title="Pick the path that fits your company."
            description="Start where it hurts most. Each path opens a short walkthrough with our team."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PATHS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 80}
              className={i === 2 ? "h-full md:col-span-2 lg:col-span-1" : "h-full"}
            >
              <article
                id={p.id}
                className="kd-card relative flex h-full scroll-mt-20 flex-col overflow-hidden p-6 sm:p-7"
                style={p.featured ? { boxShadow: `0 18px 50px -16px ${p.color}8c` } : undefined}
              >
                {p.featured ? (
                  <div className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-[#19c3b0]/50" aria-hidden />
                ) : null}
                <p
                  className="relative font-body text-[12px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: p.color }}
                >
                  {p.audience}
                </p>
                <h3 className="relative mt-2 text-balance font-heading text-[22px] font-extrabold leading-tight text-white">
                  {p.title}
                </h3>
                <p className="relative mt-3 font-body text-[15px] leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
                <ul className="relative mt-5 flex flex-wrap gap-2" aria-label={`${p.title} modules`}>
                  {p.modules.map((m) => (
                    <li
                      key={m}
                      className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-body text-[12.5px] text-white/90"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-7">
                  <Link
                    href={p.href}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 py-2.5 text-center font-body text-[14px] font-bold leading-snug text-primary-foreground transition-transform hover:-translate-y-0.5 sm:w-auto"
                  >
                    {p.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
