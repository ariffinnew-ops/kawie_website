import Link from "next/link"
import { CircuitLines } from "@/components/brand/circuit-lines"
import { GradientText } from "@/components/brand/gradient-text"
import { Pill } from "@/components/brand/pill"
import { ScreenshotFrame } from "@/components/brand/screenshot-frame"
import { WatchOverview } from "@/components/brand/watch-overview"
import { whatsappUrl } from "@/lib/company-contact"

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
      <CircuitLines className="absolute -right-10 -top-8 h-[280px] w-[420px] opacity-80 sm:right-0 sm:h-[360px] sm:w-[540px]" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <Pill>For new companies &amp; growing SMEs</Pill>
          <h1 className="mt-5 text-balance font-heading text-[clamp(36px,6vw,64px)] font-extrabold leading-[1.05] tracking-tight text-white">
            Run your business.
            <br />
            <GradientText>Know your numbers.</GradientText>
          </h1>
          <p className="mt-5 max-w-[52ch] font-body text-[17px] leading-relaxed text-white/90">
            For SMEs and mid-size operations — digitalise your work, close the gaps between your
            systems, customised to how you operate.
          </p>
          <p className="mt-3 max-w-[46ch] font-body text-[15.5px] leading-relaxed text-muted-foreground">
            PR, PO and invoice are auto-created by the system. See where your cash stands.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?service=demo"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 font-body text-[14px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Book a demo
            </Link>
            <a
              href={whatsappUrl("Hi Kawie Digital, I'd like to know more about UEOS.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/22 bg-white/5 px-5 py-2.5 font-body text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 hover:border-teal-bright"
            >
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <ScreenshotFrame
            shot="launcher"
            accent="#19c3b0"
            sizes="(min-width: 1024px) 540px, calc(100vw - 2rem)"
          />
          <WatchOverview />
        </div>
      </div>
    </section>
  )
}
