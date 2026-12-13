import { DOMAIN_COUNT, TOTAL_APP_COUNT } from "@/lib/apps-data"

const STATS = [
  { value: `${TOTAL_APP_COUNT} apps`, label: "in the UEOS ecosystem" },
  { value: `${DOMAIN_COUNT} domains`, label: "covering how you operate" },
  { value: "20+ years combined experience", label: "building for operators" },
]

export default function StatsStrip() {
  return (
    <div className="px-4 pt-4 sm:px-6">
      <dl className="mx-auto grid max-w-[1180px] grid-cols-1 gap-px overflow-hidden rounded-[16px] border border-white/22 bg-white/10 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.value} className="bg-[#081f27] px-5 py-5">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-heading text-[20px] font-extrabold tracking-tight text-white sm:text-[22px]">
              {stat.value}
            </dd>
            <p className="mt-1 font-body text-[12px] text-ink-muted">{stat.label}</p>
          </div>
        ))}
      </dl>
    </div>
  )
}
