import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Pill({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <span className={cn("kd-pill", className)}>{children}</span>
}
