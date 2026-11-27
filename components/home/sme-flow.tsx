import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import { ScreenshotFrame } from "@/components/brand/screenshot-frame"

const STEPS = [
  { name: "Quotation", detail: "With revision history", color: "#8b6cff" },
  { name: "Invoice", detail: "SST and approval built in", color: "#4f8cff" },
  { name: "Receipt", detail: "Payments tied to invoices", color: "#2bb6e6" },
  { name: "Payment Voucher", detail: "Record what you pay out", color: "#19c3b0" },
  { name: "Financial Snapshot", detail: "Cash in vs expenses", color: "#ffb547" },
]

export default function SmeFlow() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="SME cash flow"
            title="Quote. Invoice. Collect. Pay out. See cash."
          />
        </Reveal>
        <Reveal className="mt-10">
          <ol className="relative flex flex-col md:flex-row">
            <span
              className="pointer-events-none absolute left-[15px] top-4 bottom-4 w-px md:left-8 md:right-8 md:top-[15px] md:bottom-auto md:h-px md:w-auto"
              style={{ background: "var(--headline-gradient)" }}
              aria-hidden
            />
            {STEPS.map((step, i) => (
              <li key={step.name} className="relative z-10 flex flex-1 gap-4 pb-8 last:pb-0 md:flex-col md:items-center md:gap-0 md:pb-0 md:text-center">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 bg-[#06141a] font-heading text-[12px] font-bold text-white"
                  style={{ borderColor: step.color, boxShadow: `0 0 16px ${step.color}66` }}
                >
                  {i + 1}
                </span>
                <div className="md:px-3 md:pt-4">
                  <p className="font-heading text-[16px] font-bold text-white">{step.name}</p>
                  <p className="mt-1 font-body text-[13px] leading-snug text-muted-foreground">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-10">
          <div className="overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]">
            <div className="min-w-[960px] md:min-w-0">
              <ScreenshotFrame
                shot="launcher"
                label="UEOS modules"
                alt="UEOS module launcher: Supply Chain, Asset, Invoicing, Financial and HR Management"
                accent="#19c3b0"
                sizes="(min-width: 1180px) 1180px, (min-width: 768px) calc(100vw - 3rem), 960px"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
