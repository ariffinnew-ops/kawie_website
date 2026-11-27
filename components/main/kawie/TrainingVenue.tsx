import { ExternalLink, MapPin } from "lucide-react"
import { COMPANY_ADDRESS_LINES, COMPANY_ADDRESS_SINGLE_LINE } from "@/lib/company-contact"

const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(COMPANY_ADDRESS_SINGLE_LINE)}&hl=en&z=16&output=embed`
const MAP_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS_SINGLE_LINE)}`

export function TrainingVenue() {
  return (
    <section id="venue" className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
      <div className="kd-card overflow-hidden">
        <div className="grid lg:grid-cols-[1fr_minmax(280px,460px)]">
          <div className="p-6 sm:p-8">
            <p className="kd-pill">Training venue</p>
            <h2 className="mt-4 font-heading text-[22px] font-extrabold text-white">
              Purple-Ayerspot@Cyber9HUB Training Space
            </h2>
            <p className="mt-2 max-w-[52ch] font-body text-[14px] leading-relaxed text-muted-foreground">
              Classroom and hands-on UEOS-APOG sessions at our partner venue — Kenwingston Business
              Centre, Cyberjaya.
            </p>
            <div className="mt-5 rounded-xl border border-white/22 bg-[#06141a] p-5">
              <p className="flex items-center gap-2 font-body text-[13px] font-semibold text-white">
                <MapPin size={15} className="text-teal-text" aria-hidden />
                Location
              </p>
              <address className="mt-2.5 font-body text-[13px] not-italic leading-relaxed text-muted-foreground">
                {COMPANY_ADDRESS_LINES.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </address>
            </div>
            <a
              href={MAP_OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/5 px-5 py-2.5 font-body text-[13.5px] font-semibold text-white hover:border-teal-bright"
            >
              Get directions <ExternalLink size={14} aria-hidden />
            </a>
          </div>
          <div className="relative min-h-[280px] border-t border-white/10 lg:min-h-full lg:border-l lg:border-t-0">
            <iframe
              src={MAP_EMBED_SRC}
              title="Map — Kenwingston Business Centre, Cyberjaya"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
