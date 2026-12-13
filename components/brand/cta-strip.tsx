import Link from "next/link"
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/company-contact"
import { CircuitLines } from "./circuit-lines"

export function CtaStrip() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20"
      style={{ background: "var(--cta-gradient)" }}
    >
      <CircuitLines className="absolute -right-8 -top-16 h-[320px] w-[480px] opacity-70 sm:right-0" />
      <div className="relative mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 id="cta-heading" className="font-heading text-[clamp(28px,4vw,42px)] font-extrabold text-white">
            Book a demo
          </h2>
          <p className="mt-2 max-w-[42ch] font-body text-[16px] text-white/90">
            Demo available. See how UEOS fits your business.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link
            href="/contact?service=demo"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-2.5 font-body text-[14px] font-bold text-[#0b2a40] transition-transform hover:-translate-y-0.5"
          >
            Book a demo
          </Link>
          <a
            href={whatsappUrl("Hi Kawie Digital, I'd like to book a UEOS demo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 bg-white/10 px-5 py-2.5 font-body text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/20"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  )
}
