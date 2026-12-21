"use client"

import { AnimatePresence, motion, MotionConfig } from "motion/react"
import { useId, useState } from "react"
import { ProjectCard } from "@/components/site/project-card"
import { FILTERS, PROJECTS } from "@/lib/site"
import { cn } from "@/lib/utils"

type Filter = (typeof FILTERS)[number]

export function FilterGrid() {
  const [active, setActive] = useState<Filter>("All")
  const pillId = useId()
  const shown =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active)

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label="Filter projects"
        className="mb-10 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-white/10 bg-[#1d1d1f] p-1"
      >
        {FILTERS.map((f) => {
          const selected = f === active
          return (
            <button
              key={f}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(f)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors duration-200",
                selected ? "text-white" : "text-[#a1a1a6] hover:text-white"
              )}
            >
              {selected ? (
                <motion.span
                  layoutId={pillId}
                  className="absolute inset-0 rounded-full bg-[#0071e3]"
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                />
              ) : null}
              <span className="relative">{f}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </MotionConfig>
  )
}
