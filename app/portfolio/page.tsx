import type { Metadata } from "next"
import { FilterGrid } from "@/components/site/filter-grid"
import { Reveal } from "@/components/site/reveal"
import { ButtonLink, PageIntro, Tile } from "@/components/site/ui"
import { PROJECTS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies from football, squash, rugby, basketball, taekwondo, cricket, and netball.",
}

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        eyebrow="Portfolio"
        title="From academy football to Olympic taekwondo."
      >
        Case studies from football, squash, rugby, basketball, taekwondo,
        cricket, and netball.
      </PageIntro>

      <dl className="mb-14 grid grid-cols-2 gap-6 border-y border-white/10 py-8 sm:grid-cols-4">
        {[
          [String(PROJECTS.length), "projects"],
          ["8+", "sports"],
          ["122", "matches in squash research"],
          ["MSc", "Applied Sports Performance Analysis"],
        ].map(([v, l]) => (
          <div key={l}>
            <dt className="text-3xl font-semibold tracking-tight text-[#f5f5f7]">
              {v}
            </dt>
            <dd className="mt-1 text-sm text-[#86868b]">{l}</dd>
          </div>
        ))}
      </dl>

      <FilterGrid />

      <Reveal className="mt-24">
        <Tile className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-[0.14em] text-[#2997ff] uppercase">
              Need a closer look?
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7] sm:text-3xl">
              Happy to share more context around any of these projects.
            </h2>
            <p className="mt-3 text-[#a1a1a6]">
              If you want to discuss a relevant example or see how this work
              could translate to your environment, get in touch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact/">Contact me</ButtonLink>
            <ButtonLink href="/cv/" variant="secondary">
              View CV
            </ButtonLink>
          </div>
        </Tile>
      </Reveal>
    </>
  )
}
