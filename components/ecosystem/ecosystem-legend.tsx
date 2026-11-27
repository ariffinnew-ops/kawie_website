"use client"

import { NODE_TYPES, type NodeTypeId } from "@/lib/ecosystem-data"

const TYPE_ORDER: NodeTypeId[] = ["core", "combo", "sub", "support", "addon", "standalone"]

interface EcosystemLegendProps {
  starterOn: boolean
  onToggleStarter: () => void
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
  onZoomReset: () => void
}

export default function EcosystemLegend({
  starterOn,
  onToggleStarter,
  zoom,
  onZoomIn,
  onZoomOut,
  onZoomReset,
}: EcosystemLegendProps) {
  return (
    <div className="flex shrink-0 flex-col gap-1 rounded-[14px] border border-white/22 bg-[#081f27]/90 p-1 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="font-body text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Node roles
          </p>
          <span className="flex items-center gap-1 font-body text-[9.5px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
            All modules live in production
          </span>
        </div>
        <div className="mt-0.5 flex flex-wrap gap-1">
          {TYPE_ORDER.map((id) => {
            const meta = NODE_TYPES[id]
            return (
              <span
                key={id}
                className={`inline-flex items-center gap-1 rounded-md border border-white/22 px-1.5 py-0.5 font-body text-[9.5px] font-medium text-muted-foreground ${meta.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-sm border ${meta.borderClass} bg-[#081f27]`}
                  aria-hidden
                />
                {meta.label}
              </span>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <button
          type="button"
          onClick={onToggleStarter}
          aria-pressed={starterOn}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-body text-[11px] font-semibold transition-colors ${
            starterOn
              ? "border-[#19c3b0]/70 bg-[rgba(25,195,176,0.16)] text-teal-text"
              : "border-white/22 bg-[#06141a] text-muted-foreground hover:text-white"
          }`}
        >
          <span aria-hidden>⭐</span>
          Highlight Starter Package
        </button>

        <div className="inline-flex items-center overflow-hidden rounded-lg border border-white/22 bg-[#06141a]">
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Zoom out"
            className="px-2.5 py-1.5 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
          >
            −
          </button>
          <span className="min-w-[3.25rem] border-x border-white/22 px-1.5 text-center font-body text-[11px] tabular-nums text-ink-muted">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Zoom in"
            className="px-2.5 py-1.5 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
          >
            +
          </button>
          <button
            type="button"
            onClick={onZoomReset}
            aria-label="Reset zoom"
            className="border-l border-white/22 px-2.5 py-1.5 font-body text-[10px] font-semibold uppercase tracking-wide text-ink-muted transition-colors hover:bg-white/10 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
