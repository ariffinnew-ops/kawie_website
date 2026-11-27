import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import { PosterLink } from "@/components/brand/poster-link"
import {
  Briefcase,
  Building2,
  Fuel,
  GraduationCap,
  HardHat,
  Server,
  Warehouse,
} from "lucide-react"

const PILLARS = [
  {
    num: "PILLAR 01",
    title: "Custom Software Development",
    body: "We design, develop, and maintain software tailored to your workflows. No off-the-shelf compromise.",
    items: [
      "Custom web & mobile applications",
      "Database management systems",
      "Analytics portals & dashboards",
      "Hosting & maintenance",
    ],
  },
  {
    num: "PILLAR 02",
    title: "IT Consultancy & Digital Transformation",
    body: "We assess your operations, identify the gaps, and build a practical roadmap — step by step.",
    items: [
      "Digital transformation strategy",
      "IT infrastructure management",
      "Integrated digital solutions",
      "Process automation",
    ],
  },
  {
    num: "PILLAR 03",
    title: "Training & Skills Development",
    body: "Technology is only as good as the people using it. We build real capability in your team.",
    items: [
      "Enterprise system operator training",
      "Workshops, seminars & coaching",
      "Educational consultancy",
      "Purple-Ayerspot@Cyber9HUB venue",
    ],
  },
]

const INDUSTRIES: { name: string; apps: string; icon: typeof Fuel }[] = [
  { name: "Oil & Gas", apps: "UEOS Core · Crewing · HSE · Supply Chain", icon: Fuel },
  { name: "Construction", apps: "UEOS Project Mgmt · Site Ops · Tender & Costing", icon: HardHat },
  { name: "Enterprise IT", apps: "Digital Documentation · Asset Mgmt · Client Portal", icon: Server },
  { name: "Warehousing & Logistics", apps: "Supply Chain · Asset & Equipment · Facilities", icon: Warehouse },
  { name: "Training & Education", apps: "Training & Learning Center · Talent Suite", icon: GraduationCap },
  { name: "SMEs & Associations", apps: "SME Starter · Back-Office Suite · Invoicing", icon: Building2 },
  { name: "Professional Services", apps: "Consulting & PSA · Commission & Sales", icon: Briefcase },
]

export default function BuildConsultTrain() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <div id="services">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Three pillars. One partner."
              description="From building your system to training your team — the full digital transformation journey, covered."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.num} delay={i * 80}>
                <article className="kd-card h-full px-6 py-7">
                  <p className="font-body text-[11px] font-bold tracking-[0.14em] text-teal-text">
                    {p.num}
                  </p>
                  <h3 className="mt-3.5 font-heading text-lg font-bold tracking-tight text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 mb-4 font-body text-[13.5px] leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {p.items.map((item) => (
                      <li key={item} className="flex gap-2 font-body text-[13px] text-muted-foreground">
                        <span className="shrink-0 text-primary" aria-hidden>
                          →
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div id="training" className="mt-12">
          <Reveal>
            <article className="kd-card-raised flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="kd-pill">Flagship Programme</p>
                <h3 className="mt-3 font-heading text-[20px] font-bold text-white">
                  UEOS-APOG Integrated Framework Application
                </h3>
                <p className="mt-2 max-w-[62ch] font-body text-[14px] leading-relaxed text-muted-foreground">
                  Operator &amp; Data Lodger training — enterprise system integration, workflow
                  automation, and cloud-based operations for offshore, construction, and workforce
                  teams.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Unified dashboard", "Smart automation", "Real-time tracking", "Digital SOP control"].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-body text-[11.5px] text-muted-foreground"
                      >
                        {chip}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <PosterLink
                  href="/poster.png"
                  alt="UEOS-APOG Integrated Framework Application — Operator and Data Lodger Training Program poster"
                />
                <a
                  href="/contact#venue"
                  className="font-body text-[13px] font-semibold text-teal-text underline-offset-4 hover:underline"
                >
                  Training venue &amp; directions
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <div id="about" className="mt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Industries"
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
      </div>
    </section>
  )
}
