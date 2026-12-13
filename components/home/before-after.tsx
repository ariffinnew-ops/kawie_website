import { ArrowDown, ArrowRight } from "lucide-react"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

export default function BeforeAfter() {
  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading eyebrow="Typical scenario" title="From scattered to one flow." />
        </Reveal>
        <Reveal className="mt-8">
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-4">
            <article className="kd-card p-6 sm:p-7">
              <p className="font-body text-[12px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                Before
              </p>
              <p className="mt-3 font-heading text-[19px] font-bold leading-snug text-white sm:text-[21px]">
                PO and claims scattered across Excel and WhatsApp
              </p>
            </article>
            <div className="grid place-items-center text-teal-text" aria-hidden>
              <ArrowDown className="md:hidden" size={24} />
              <ArrowRight className="hidden md:block" size={26} />
            </div>
            <article
              className="kd-card-raised p-6 ring-1 ring-[#19c3b0]/50 sm:p-7"
              style={{ boxShadow: "0 18px 50px -16px rgba(25,195,176,0.5)" }}
            >
              <p className="font-body text-[12px] font-bold uppercase tracking-[0.14em] text-teal-text">
                After
              </p>
              <p className="mt-3 font-heading text-[19px] font-bold leading-snug text-white sm:text-[21px]">
                One document flow with payment status you can check
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
