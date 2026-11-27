"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Navbar from "@/components/main/navbar"
import Footer from "@/components/main/footer"
import { AppCard } from "@/components/ecosystem/app-card"
import { CategoryFilterTabs } from "@/components/ecosystem/category-tabs"
import EcosystemMap from "@/components/ecosystem/ecosystem-map"
import { appsForFilter, DOMAIN_COUNT, TOTAL_APP_COUNT } from "@/lib/apps-data"
import { useMinWidth } from "@/lib/use-media-query"

export default function EcosystemPageClient() {
  const isDesktop = useMinWidth(1024)
  const [view, setView] = useState<"map" | "cards">("map")
  const [active, setActive] = useState("All")
  const [openCode, setOpenCode] = useState<string | null>(null)

  const list = useMemo(() => appsForFilter(active), [active])
  const showMap = isDesktop === true && view === "map"

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-dvh">
        <section className="mx-auto max-w-[1180px] px-4 pb-6 pt-12 sm:px-6">
          <p className="kd-pill">{DOMAIN_COUNT} domains</p>
          <h1 className="mt-4 font-heading text-[clamp(32px,5vw,48px)] font-extrabold tracking-tight text-white">
            UEOS ecosystem
          </h1>
          <p className="mt-3 max-w-[56ch] font-body text-[16px] leading-relaxed text-muted-foreground">
            {TOTAL_APP_COUNT} modules across {DOMAIN_COUNT} domains — filter by domain, then book a
            demo.
          </p>
          <Link
            href="/contact?service=demo"
            className="mt-6 inline-flex items-center rounded-full bg-primary px-5 py-2.5 font-body text-[14px] font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Book a demo
          </Link>
        </section>

        <section className="mx-auto max-w-[1180px] px-4 pb-6 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <CategoryFilterTabs
              active={active}
              onChange={(cat) => {
                setActive(cat)
                setOpenCode(null)
              }}
            />
            <p className="font-body text-xs font-medium text-ink-muted" aria-live="polite">
              {list.length} apps
            </p>
          </div>

          {isDesktop === true ? (
            <div className="mt-5 inline-flex rounded-full border border-white/22 bg-[#06141a] p-1" role="tablist" aria-label="Ecosystem view">
              <button
                type="button"
                role="tab"
                aria-selected={view === "map"}
                onClick={() => setView("map")}
                className={`rounded-full px-4 py-1.5 font-body text-[13px] font-bold ${
                  view === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-white"
                }`}
              >
                Map
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === "cards"}
                onClick={() => setView("cards")}
                className={`rounded-full px-4 py-1.5 font-body text-[13px] font-bold ${
                  view === "cards" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-white"
                }`}
              >
                Cards
              </button>
            </div>
          ) : null}
        </section>

        {isDesktop === null ? (
          <div className="flex h-[40vh] items-center justify-center px-4">
            <p className="font-body text-sm text-ink-muted">Loading ecosystem…</p>
          </div>
        ) : showMap ? (
          <div className="flex min-h-[calc(100dvh-220px)] flex-col pb-10">
            <EcosystemMap filterCategory={active} />
          </div>
        ) : (
          <section className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
            <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((app) => (
                <AppCard
                  key={app.code}
                  app={app}
                  open={openCode === app.code}
                  onToggle={() => setOpenCode((c) => (c === app.code ? null : app.code))}
                />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
