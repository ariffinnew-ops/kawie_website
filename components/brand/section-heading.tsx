import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Pill } from "./pill"

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  className?: string
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? <Pill>{eyebrow}</Pill> : null}
      <h2
        className={cn(
          "text-balance font-heading text-[clamp(28px,3.8vw,44px)] font-extrabold leading-[1.08] tracking-tight text-white",
          eyebrow ? "mt-4" : null,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-[62ch] font-body text-[15.5px] leading-relaxed text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
