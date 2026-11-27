import Image from "next/image"
import { UEOS_SHOTS, type UeosShotKey } from "@/lib/ueos-shots"
import { cn } from "@/lib/utils"

export function ScreenshotFrame({
  shot,
  className,
  accent,
  fit = "natural",
  sizes = "(min-width: 1024px) 540px, 100vw",
  label,
  alt,
}: {
  shot: UeosShotKey
  className?: string
  accent?: string
  /** `cover` only when a fixed-height crop is intended (module cards). */
  fit?: "natural" | "cover"
  sizes?: string
  label?: string
  alt?: string
}) {
  const config = UEOS_SHOTS[shot]
  const glow = accent ?? "#19c3b0"
  const aspect = `${config.width} / ${config.height}`
  const frameLabel = label ?? config.label
  const frameAlt = alt ?? config.alt

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[16px] border border-white/22 bg-[#06141a]",
        className,
      )}
      style={{ boxShadow: `0 18px 50px -20px ${glow}66` }}
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-black/35 px-3">
        <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-white/25" aria-hidden />
        <span className="ml-2 truncate font-body text-[10.5px] tracking-[0.06em] text-ink-muted">
          {frameLabel}
        </span>
      </div>
      {config.available ? (
        fit === "cover" ? (
          <div className="relative aspect-[5/2] w-full overflow-hidden bg-[#06141a]">
            <Image
              src={config.src}
              alt={frameAlt}
              width={config.width}
              height={config.height}
              sizes={sizes}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="w-full" style={{ aspectRatio: aspect }}>
            <Image
              src={config.src}
              alt={frameAlt}
              width={config.width}
              height={config.height}
              sizes={sizes}
              className="h-full w-full object-contain object-top"
            />
          </div>
        )
      ) : (
        <div
          role="img"
          aria-label={frameAlt}
          className="flex items-end p-5"
          style={{
            aspectRatio: fit === "cover" ? "5 / 2" : aspect,
            background: `linear-gradient(145deg, ${glow}33 0%, #081f27 42%, #06141a 100%)`,
          }}
        >
          <div>
            <p className="font-heading text-lg font-bold text-white">{frameLabel}</p>
            <p className="mt-1 font-body text-[12px] text-muted-foreground">UEOS module preview</p>
          </div>
        </div>
      )}
    </figure>
  )
}
