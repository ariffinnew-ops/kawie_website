"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Play, X } from "lucide-react"

const YOUTUBE_VIDEO_ID = "ejRJRZWDu9E"
const EMBED_SRC = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`

export function WatchOverview() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Watch overview video"
        className="group relative block aspect-video w-full overflow-hidden rounded-[14px] border border-white/22 bg-[#06141a] text-left shadow-[0_14px_40px_-18px_rgba(25,195,176,0.5)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#06141a]"
      >
        <Image
          src="/overview-thumb.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 540px, calc(100vw - 2rem)"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/20" aria-hidden />
        <span
          className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110"
          aria-hidden
        >
          <Play size={20} fill="currentColor" className="ml-0.5" />
        </span>
        <span className="absolute bottom-2 left-2.5 rounded-md bg-black/60 px-2 py-0.5 font-body text-[12px] font-semibold text-white">
          Watch overview
        </span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="overview-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[16px] border border-white/22 bg-[#06141a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h2 id="overview-title" className="font-heading text-[15px] font-bold text-white">
                UEOS Operations Suite overview
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close overview video"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={EMBED_SRC}
                title="UEOS Operations Suite overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
