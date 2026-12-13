import { Layers, Puzzle, SlidersHorizontal } from "lucide-react"
import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"

const POINTS = [
  {
    label: "Keep",
    title: "The systems that already work for you",
    body: "No rip-and-replace. What works today stays in place.",
    icon: Layers,
    color: "#4f8cff",
  },
  {
    label: "Fill the gap",
    title: "UEOS modules digitalise the work that falls between them",
    body: "The work that sits between your tools, handled in one place.",
    icon: Puzzle,
    color: "#19c3b0",
  },
  {
    label: "Customise",
    title: "Fitted to your company's workflow",
    body: "Modules are shaped around how you operate, not the other way round.",
    icon: SlidersHorizontal,
    color: "#ffb547",
  },
]

export default function SystemsGap() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHeading
            eyebrow="How it fits"
            title="Keep your systems. Close the gaps."
            description="UEOS can work alongside your current system. Integration depends on scope."
          />
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {POINTS.map((p, i) => {
            const Icon = p.icon
            return (
              <li key={p.label}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="kd-card h-full overflow-hidden">
                    <div className="h-1.5 w-full" style={{ background: p.color }} aria-hidden />
                    <div className="p-6">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-xl border"
                        style={{ borderColor: `${p.color}88`, background: `${p.color}1f`, color: p.color }}
                      >
                        <Icon size={22} aria-hidden />
                      </span>
                      <p
                        className="mt-5 font-body text-[12px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: p.color }}
                      >
                        {p.label}
                      </p>
                      <h3 className="mt-2 font-heading text-[18px] font-bold leading-snug text-white">
                        {p.title}
                      </h3>
                      <p className="mt-2.5 font-body text-[14px] leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
