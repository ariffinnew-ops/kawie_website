import Link from "next/link"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

export default function TwoPaths() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading eyebrow="Who it's for" title="Two paths. One platform." />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article
              className="kd-card relative h-full p-6 sm:p-8"
              style={{ boxShadow: "0 18px 50px -16px rgba(25,195,176,0.55)" }}
            >
              <div className="absolute inset-0 rounded-[16px] ring-1 ring-[#19c3b0]/50" aria-hidden />
              <h3 className="relative font-heading text-[24px] font-extrabold text-white">
                For starters and SMEs
              </h3>
              <p className="relative mt-3 max-w-[40ch] font-body text-[15.5px] leading-relaxed text-muted-foreground">
                Quote, invoice, collect, pay out and see your cash.
              </p>
              <Link
                href="/contact?service=demo"
                className="relative mt-6 inline-flex items-center rounded-full bg-primary px-5 py-2.5 font-body text-[14px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Book a demo
              </Link>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="kd-card h-full p-6 sm:p-8">
              <h3 className="font-heading text-[24px] font-extrabold text-white">
                For mid-size companies
              </h3>
              <p className="mt-3 max-w-[40ch] font-body text-[15.5px] leading-relaxed text-muted-foreground">
                One system for manpower, warehousing and supply chain.
              </p>
            </article>
          </Reveal>
        </div>
        <Reveal className="mt-5">
          <Link
            id="flagship"
            href="/contact?service=construction-pm"
            className="kd-card-raised flex flex-col gap-2 px-5 py-4 transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div>
              <p className="kd-pill">UEOS Construction PM</p>
              <p className="mt-2 font-heading text-[16px] font-bold text-white">
                Built for construction subcontractors
              </p>
              <p className="mt-1 max-w-[70ch] font-body text-[13.5px] leading-relaxed text-muted-foreground">
                Site operations end-to-end — daily site reports, work orders, progress certification
                (IPC), claim building, HSE registers, and payment tracking with retention schedules.
              </p>
            </div>
            <span className="shrink-0 font-body text-[13.5px] font-bold text-teal-text">
              See the construction platform →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
