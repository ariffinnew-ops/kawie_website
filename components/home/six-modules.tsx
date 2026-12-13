import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import { ScreenshotFrame } from "@/components/brand/screenshot-frame"
import type { UeosShotKey } from "@/lib/ueos-shots"

const MODULES: {
  name: string
  color: string
  shot: UeosShotKey
  bullets: string[]
}[] = [
  {
    name: "Supply Chain",
    color: "#4f8cff",
    shot: "supply-chain-budget",
    bullets: ["PR, PO, GIN and GRN workflow", "Live budget vs spend", "PDF with letterhead and sign-off"],
  },
  {
    name: "Asset",
    color: "#ffb547",
    shot: "asset-map",
    bullets: ["Register, QR label, map tracking", "Maintenance schedule and matrix", "Depreciation, transfer, disposal"],
  },
  {
    name: "Manpower",
    color: "#2bb6e6",
    shot: "roster",
    bullets: ["Roster rotation and relief", "Training matrix, certificate expiry", "Statements with approval"],
  },
  {
    name: "Invoicing",
    color: "#8b6cff",
    shot: "invoice",
    bullets: ["Quotation, invoice, receipt", "Deposit and final invoice", "Print-ready PDF"],
  },
  {
    name: "Financial",
    color: "#19c3b0",
    shot: "financial-ledger",
    bullets: ["Payment vouchers, journal, ledger", "Trial balance, P&L, balance sheet", "Cash and expenses by month"],
  },
  {
    name: "HR Management",
    color: "#ff6fa5",
    shot: "hr-dashboard",
    bullets: ["Headcount and attrition", "Contracts and certificates", "Dashboard for management"],
  },
]

export default function SixModules() {
  return (
    <section id="ueos" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="UEOS platform"
            title="Six modules. One operating picture."
            description="Ready-to-use UEOS platform, priced by module and customisable to your operations."
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {MODULES.map((mod, i) => (
            <Reveal key={mod.name} delay={i * 60}>
              <article
                className="kd-card flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1"
                style={{ boxShadow: `0 14px 40px -18px ${mod.color}77` }}
              >
                <div className="h-1.5 w-full" style={{ background: mod.color }} aria-hidden />
                <div className="p-4 pb-0">
                  <h3 className="font-heading text-[18px] font-bold" style={{ color: mod.color }}>
                    {mod.name}
                  </h3>
                </div>
                <div className="p-4">
                  <ScreenshotFrame
                    shot={mod.shot}
                    accent={mod.color}
                    fit="cover"
                    sizes="(min-width: 1024px) 360px, 100vw"
                  />
                </div>
                <ul className="flex flex-col gap-2 px-5 pb-5">
                  {mod.bullets.map((b) => (
                    <li key={b} className="flex gap-2 font-body text-[13.5px] leading-snug text-muted-foreground">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: mod.color }}
                        aria-hidden
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 font-body text-[12.5px] text-ink-muted">
          Screens from the UEOS platform. Company and client details removed.
        </p>
      </div>
    </section>
  )
}
