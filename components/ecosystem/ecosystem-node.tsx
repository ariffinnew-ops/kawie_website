"use client"

import { getNodeTypeMeta, isStarterBundleCode, sizeForNodeType, type EcosystemNode as EcosystemNodeType } from "@/lib/ecosystem-data"
import { CATEGORY_COLORS } from "@/lib/apps-data"

interface EcosystemNodeProps {
  node: EcosystemNodeType
  dimmed?: boolean
  highlighted?: boolean
  hubGlow?: boolean
  starterHighlight?: boolean
  domainColor?: string
  onHover?: (code: string) => void
  onLeave?: () => void
  onSelect?: (node: EcosystemNodeType) => void
}

export default function EcosystemNode({
  node,
  dimmed = false,
  highlighted = false,
  hubGlow = false,
  starterHighlight = false,
  domainColor,
  onHover,
  onLeave,
  onSelect,
}: EcosystemNodeProps) {
  const meta = getNodeTypeMeta(node.nodeType)
  const isCombo = node.nodeType === "combo"
  const isCore = node.nodeType === "core"
  const inStarter = isStarterBundleCode(node.code)
  const showStarterRing = starterHighlight && inStarter
  const size = sizeForNodeType(node.nodeType)
  const color = domainColor ?? CATEGORY_COLORS["Business Systems"] ?? "#19c3b0"

  return (
    <button
      type="button"
      aria-label={`${node.name}. ${node.summary}`}
      onMouseEnter={() => onHover?.(node.code)}
      onMouseLeave={() => onLeave?.()}
      onFocus={() => onHover?.(node.code)}
      onBlur={() => onLeave?.()}
      onClick={() => onSelect?.(node)}
      className={[
        "absolute z-[2] flex -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] border bg-[#081f27] p-1.5 text-left outline-none",
        "motion-safe:transition-[opacity,box-shadow,transform,border-color] motion-safe:duration-200",
        isCore ? "shadow-[0_0_22px_rgba(25,195,176,0.35)]" : "",
        highlighted ? "z-[3] motion-safe:scale-[1.03] ring-2 ring-[#19c3b0]/60" : "",
        hubGlow && !highlighted ? "z-[3] ring-2 ring-[#19c3b0]/70 shadow-[0_0_22px_rgba(25,195,176,0.55)]" : "",
        showStarterRing ? "ring-2 ring-[#19c3b0]/80 shadow-[0_0_20px_rgba(25,195,176,0.4)]" : "",
        dimmed ? "opacity-[0.28]" : "opacity-100",
        "focus-visible:ring-2 focus-visible:ring-[#3ed6c3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06141a]",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        left: node.x,
        top: node.y,
        width: node.w ?? size.w,
        height: node.h ?? size.h,
        borderColor: highlighted || hubGlow ? "#19c3b0" : `${color}cc`,
        boxShadow: highlighted || hubGlow || isCore ? undefined : `0 8px 24px -12px ${color}88`,
      }}
    >
      <span className="absolute right-1.5 top-1.5 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] motion-reduce:shadow-none" />
        <span className="sr-only">Online</span>
      </span>

      {inStarter && (
        <span className="absolute left-1.5 top-1 text-[10px] leading-none" aria-hidden>
          ⭐
        </span>
      )}

      {isCombo && (
        <span className="mb-0.5 inline-flex w-fit items-center gap-0.5 rounded border border-white/22 bg-white/5 px-1 py-px font-body text-[7.5px] font-bold uppercase tracking-wide text-amber-brand">
          Combo
        </span>
      )}

      <div className={`flex min-h-0 flex-1 items-start gap-1 ${inStarter ? "pl-3" : ""}`}>
        <span className={`shrink-0 leading-none ${isCore ? "text-base" : "text-xs"}`} aria-hidden>
          {node.glyph}
        </span>
        <div className="min-w-0 flex-1 pr-2">
          <p className="font-body text-[8px] font-semibold uppercase tracking-wide text-ink-muted">
            {node.code}
          </p>
          <p
            className={`line-clamp-2 font-heading font-bold leading-tight text-white ${
              isCore ? "text-[12px]" : "text-[10px]"
            }`}
          >
            {node.name}
          </p>
          <p className="mt-0.5 line-clamp-1 font-body text-[9px] leading-snug text-muted-foreground">
            {node.summary}
          </p>
        </div>
      </div>
      <span className="sr-only">{meta.label}</span>
    </button>
  )
}
