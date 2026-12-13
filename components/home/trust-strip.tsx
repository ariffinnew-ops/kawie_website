import { FileLock2, ShieldCheck } from "lucide-react"

const ITEMS = [
  { icon: ShieldCheck, text: "PDPA-aware" },
  { icon: FileLock2, text: "Working towards ISO/IEC 27001 & 27701" },
]

export default function TrustStrip() {
  return (
    <section aria-label="Data protection" className="px-4 pb-16 sm:px-6 sm:pb-20">
      <ul className="mx-auto flex max-w-[1180px] flex-col gap-3 rounded-[16px] border border-white/15 bg-white/[0.03] px-5 py-4 sm:flex-row sm:items-center sm:justify-center sm:gap-10">
        {ITEMS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2.5 font-body text-[14px] text-white/90">
            <Icon size={18} className="shrink-0 text-teal-text" aria-hidden />
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
