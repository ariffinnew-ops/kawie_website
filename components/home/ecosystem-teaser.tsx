import Link from "next/link"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import { DOMAINS, DOMAIN_COUNT, shortCategory, TOTAL_APP_COUNT } from "@/lib/apps-data"

export default function EcosystemTeaser() {
  return (
    <section id="ecosystem" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="The UEOS ecosystem"
            title="Expand as you grow."
            description={`${TOTAL_APP_COUNT} apps across ${DOMAIN_COUNT} domains, on one platform. You don't adopt them on day one — start with the module you need and add more when your operation calls for it.`}
          />
        </Reveal>
        <Reveal className="mt-8 flex flex-wrap gap-2.5">
          {DOMAINS.map((domain) => (
            <span
              key={domain}
              className="rounded-full border border-white/22 bg-white/5 px-4 py-2 font-body text-[13px] font-semibold text-muted-foreground"
            >
              {shortCategory(domain)}
            </span>
          ))}
        </Reveal>
        <Reveal className="mt-8">
          <Link
            href="/ecosystem"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 font-body text-[14px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Explore the full ecosystem
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
