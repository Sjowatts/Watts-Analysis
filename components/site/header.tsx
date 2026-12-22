"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { NAV } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname() ?? "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300",
        scrolled || open
          ? "border-white/10 bg-[#161617]/80"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-3"
          aria-label="Watts Analysis home"
        >
          <span className="text-[17px] font-semibold tracking-tight text-[#f5f5f7]">
            Watts Analysis
          </span>
          <span className="hidden text-xs text-[#86868b] md:inline">
            Sports Performance Analysis
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                isActive(item.href)
                  ? "text-white"
                  : "text-[#a1a1a6] hover:text-white"
              )}
            >
              {isActive(item.href) ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Badge tone="success" live className="hidden sm:inline-flex">
            Open to new work
          </Badge>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-[#f5f5f7] hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-5 bg-current transition-all duration-200",
                  open ? "top-1.5 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-5 bg-current transition-all duration-200",
                  open ? "top-1.5 -rotate-45" : "top-3"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <nav className="min-h-0 overflow-hidden" aria-label="Mobile">
          <ul className="space-y-1 px-5 pt-2 pb-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-lg",
                    isActive(item.href)
                      ? "bg-white/10 text-white"
                      : "text-[#a1a1a6]"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
