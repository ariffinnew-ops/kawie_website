"use client"

import { useState, useEffect, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "UEOS Platform", href: "/#ueos" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Training", href: "/#training" },
  { label: "Contact", href: "/contact" },
]

function NavAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string
  className: string
  onClick?: () => void
  children: ReactNode
}) {
  if (href.includes("#")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <a href="#main-content" className="skip-to-content font-body">
        Skip to main content
      </a>
      <header
        className={`sticky top-0 z-50 border-b border-white/10 bg-[#06141a]/80 backdrop-blur-[16px] transition-shadow ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between px-4 sm:px-6">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <Image
              src="/kawie-logo.png"
              alt="Kawie Digital Solutions logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-md object-contain"
              priority
            />
            <span className="font-heading text-[14px] font-bold lowercase leading-tight text-white sm:text-[15px]">
              kawie <span className="text-teal-text">digital</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavAnchor
                key={link.label}
                href={link.href}
                className="font-body text-[13.5px] text-muted-foreground transition-colors hover:text-white"
              >
                {link.label}
              </NavAnchor>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-[13.5px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Talk to Us
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-lg text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-white/10 bg-[#06141a]/95 px-4 pb-6 pt-3 sm:px-6 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavAnchor
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 font-body text-[15px] text-white hover:bg-white/5"
                >
                  {link.label}
                </NavAnchor>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-4 py-3 text-[15px] font-semibold text-primary-foreground"
              >
                Talk to Us
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
