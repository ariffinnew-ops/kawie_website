"use client"

import Link from "next/link"
import { CATEGORY_COLORS, type EcosystemApp } from "@/lib/apps-data"

export function StatusBadge({ app }: { app: EcosystemApp }) {
  if (app.status === "live") {
    return (
      <span className="kd-pill !border-[rgba(16,185,129,0.55)] !bg-[rgba(16,185,129,0.14)] !text-[var(--live)] !tracking-[0.1em] !text-[10px]">
        Live
      </span>
    )
  }
  if (app.combo) {
    return (
      <span className="kd-pill !border-[rgba(196,181,253,0.45)] !bg-[rgba(139,108,255,0.14)] !text-[#C4B5FD] !tracking-[0.1em] !text-[10px]">
        Flagship Combo
      </span>
    )
  }
  if (app.status === "early") {
    return (
      <span className="kd-pill !border-[rgba(79,140,255,0.45)] !bg-[rgba(79,140,255,0.14)] !text-[#A5B4FC] !tracking-[0.1em] !text-[10px]">
        Early Access
      </span>
    )
  }
  return null
}

interface AppCardProps {
  app: EcosystemApp
  open: boolean
  onToggle: () => void
}

export function AppCard({ app, open, onToggle }: AppCardProps) {
  const color = CATEGORY_COLORS[app.category]
  const panelId = `app-detail-${app.slug}`

  return (
    <article
      className="kd-card overflow-hidden transition-transform hover:-translate-y-0.5"
      style={{ borderTop: `3px solid ${color}` }}
    >
      <button
        type="button"
        className="flex w-full flex-col gap-2 p-4 text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-[15px] font-bold leading-snug tracking-tight text-white">
            {app.title}
          </h3>
          <StatusBadge app={app} />
        </div>
        <p className="font-body text-[13px] leading-relaxed text-muted-foreground">{app.description}</p>
        <span className="font-body text-[12px] font-semibold text-teal-text">
          {open ? "Hide details" : "View details"}
        </span>
      </button>
      {open ? (
        <div id={panelId} className="border-t border-white/10 px-4 pb-4 pt-3">
          <ul className="flex flex-col gap-1.5">
            {app.features.map((f) => (
              <li key={f} className="flex items-start gap-2 font-body text-[13px] leading-snug text-white">
                <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-3 font-body text-[12px] leading-snug text-ink-muted">{app.industry}</p>
          <Link
            href={`/contact?service=demo&app=${app.slug}`}
            className="mt-3 inline-flex items-center font-body text-[13px] font-bold text-teal-text hover:underline"
          >
            Request demo for this app →
          </Link>
        </div>
      ) : null}
    </article>
  )
}
