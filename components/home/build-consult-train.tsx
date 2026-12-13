import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import { PosterLink } from "@/components/brand/poster-link"

const PILLARS = [
  {
    num: "PILLAR 01",
    title: "Custom Software",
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
    title: "IT Consultancy",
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
    title: "Training",
    body: "Technology is only as good as the people using it. We build real capability in your team.",
    items: [
      "Enterprise system operator training",
      "Workshops, seminars & coaching",
      "Educational consultancy",
      "Purple-Ayerspot@Cyber9HUB venue",
    ],
  },
]

export default function BuildConsultTrain() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <div id="services">
          <Reveal>
            <SectionHeading
              eyebrow="Beyond the platform"
              title="Tailored Builds, Consulting & Training"
              description="When a ready-made module isn't the right fit, we build, advise and train around your operation."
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
      </div>
    </section>
  )
}
