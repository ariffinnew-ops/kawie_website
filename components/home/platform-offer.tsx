import Link from "next/link"
import { Boxes, SlidersHorizontal } from "lucide-react"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

const MODULE_NAMES = ["Supply Chain", "Asset", "Manpower", "Invoicing", "Financial", "HR Management"]

export default function PlatformOffer() {
  return (
    <section className="px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading eyebrow="Ready to use" title="Ready-to-use UEOS Platform" />
        </Reveal>
        <Reveal className="mt-8">
          <article
            className="kd-card-raised grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
            style={{ boxShadow: "0 18px 50px -16px rgba(25,195,176,0.45)" }}
          >
            <div>
              <ul className="flex flex-col gap-4">
                <li className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#19c3b0]/55 bg-[#19c3b0]/15 text-teal-text">
                    <Boxes size={20} aria-hidden />
                  </span>
                  <div>
                    <p className="font-heading text-[17px] font-bold text-white">Priced by module</p>
                    <p className="mt-1 font-body text-[14px] leading-relaxed text-muted-foreground">
                      Start with the module you need and add more later.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#19c3b0]/55 bg-[#19c3b0]/15 text-teal-text">
                    <SlidersHorizontal size={20} aria-hidden />
                  </span>
                  <div>
                    <p className="font-heading text-[17px] font-bold text-white">Customisable</p>
                    <p className="mt-1 font-body text-[14px] leading-relaxed text-muted-foreground">
                      Fitted to your operations, not a one-size-fits-all package.
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact?service=demo"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 font-body text-[14px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Book a demo
                </Link>
                <a
                  href="#ueos"
                  className="inline-flex min-h-11 items-center justify-center font-body text-[14px] font-semibold text-teal-text underline-offset-4 hover:underline"
                >
                  See the six modules
                </a>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="UEOS modules">
              {MODULE_NAMES.map((m) => (
                <li
                  key={m}
                  className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-body text-[13px] text-white/90"
                >
                  {m}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
