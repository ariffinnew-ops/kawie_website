"use client"

import { CATEGORY_COLORS, FILTER_CATEGORIES, SME_STARTER_CATEGORY, shortCategory } from "@/lib/apps-data"

interface CategoryFilterTabsProps {
  active: string
  onChange: (category: string) => void
  className?: string
}

export function CategoryFilterTabs({ active, onChange, className = "" }: CategoryFilterTabsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`} role="tablist" aria-label="Filter by domain">
      {FILTER_CATEGORIES.map((cat) => {
        const color = cat === "All" ? "var(--primary)" : CATEGORY_COLORS[cat]
        const isActive = cat === active
        const isStarter = cat === SME_STARTER_CATEGORY
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={`inline-flex items-center gap-[7px] rounded-full border px-3.5 py-[7px] font-body text-[12.5px] font-bold uppercase tracking-[0.08em] transition-all duration-150 ${
              isActive
                ? "border-transparent text-[#04201b]"
                : isStarter
                  ? "border-[#19c3b0]/70 bg-[rgba(25,195,176,0.14)] text-teal-text hover:border-[#3ed6c3]"
                  : "border-white/22 text-muted-foreground hover:text-white"
            }`}
            style={isActive ? { background: color } : undefined}
          >
            <span
              className="h-[7px] w-[7px] rounded-full"
              style={{ background: isActive ? "#04201b" : color }}
              aria-hidden
            />
            {shortCategory(cat)}
          </button>
        )
      })}
    </div>
  )
}
