"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const PlasmaOrb = dynamic(
  () => import("@/components/plasma-orb").then((m) => m.PlasmaOrb),
  { ssr: false }
)

/**
 * HorizonX plasma orb as a quiet hero backdrop. Decorative only: hidden from
 * assistive tech, paused for reduced-motion, and skipped on small screens.
 */
export function HeroOrb() {
  const [show, setShow] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    setShow(window.innerWidth >= 768)
  }, [])

  if (!show) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-24 -right-24 -z-10 h-[640px] w-[640px] [mask-image:radial-gradient(closest-side,black_55%,transparent)] opacity-60"
    >
      <PlasmaOrb
        size={0.62}
        background="#000000"
        rim="#2997ff"
        plasma="#0a4a8a"
        accent="#7cc4ff"
        glow={0.7}
        speed={0.6}
        detail="balanced"
        paused={reduced}
      />
    </div>
  )
}
