import {
  Briefcase,
  Building2,
  Fuel,
  GraduationCap,
  HardHat,
  Server,
  Warehouse,
} from "lucide-react"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

const INDUSTRIES: { name: string; apps: string; icon: typeof Fuel }[] = [
  { name: "Oil & Gas", apps: "UEOS Core · Crewing · HSE · Supply Chain", icon: Fuel },
  { name: "Construction", apps: "UEOS Project Mgmt · Site Ops · Tender & Costing", icon: HardHat },
  { name: "Enterprise IT", apps: "Digital Documentation · Asset Mgmt · Client Portal", icon: Server },
  { name: "Warehousing & Logistics", apps: "Supply Chain · Asset & Equipment · Facilities", icon: Warehouse },
  { name: "Training & Education", apps: "Training & Learning Center · Talent Suite", icon: GraduationCap },
  { name: "SMEs & Associations", apps: "SME Starter · Back-Office Suite · Invoicing", icon: Building2 },
  { name: "Professional Services", apps: "Consulting & PSA · Commission & Sales", icon: Briefcase },
]

export default function Industries() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="Industries served"
            title="Built by practitioners. For operators."
            description="20+ years of combined experience — with PDPA compliance and regulatory nuance built into everything we ship."
          />
        </Reveal>
        <Reveal className="mt-8 flex flex-wrap gap-2.5">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon
            return (
              <span
                key={ind.name}
                title={ind.apps}
                className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/5 px-4 py-2.5 font-body text-[13px] text-muted-foreground"
              >
                <Icon size={15} className="text-teal-text" aria-hidden />
                {ind.name}
              </span>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
