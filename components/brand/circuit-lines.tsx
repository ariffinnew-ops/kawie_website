import { useId } from "react"
import { cn } from "@/lib/utils"

export function CircuitLines({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "")
  const gradientId = `circuit-stroke-${uid}`

  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="40" y1="20" x2="620" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19c3b0" stopOpacity="0" />
          <stop offset="35%" stopColor="#3ed6c3" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#4f8cff" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path
        d="M80 40 H260 L320 90 H480 L540 40 H620"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.4"
      />
      <path
        d="M180 40 V120 L240 170 H400 L460 230 V320"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.4"
      />
      <path
        d="M320 90 V160 L380 210 H560 L610 260"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.4"
      />
      <path
        d="M460 230 H540 L600 180"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.4"
      />
      <path
        d="M240 170 V250 L300 300 H420"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.4"
      />
      {[
        [80, 40],
        [260, 40],
        [320, 90],
        [540, 40],
        [180, 120],
        [240, 170],
        [460, 230],
        [610, 260],
        [600, 180],
        [420, 300],
        [380, 210],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" fill="#3ed6c3" fillOpacity="0.85" />
      ))}
    </svg>
  )
}
