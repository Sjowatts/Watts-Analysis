import type { CSSProperties } from "react"
import { BorderBeam } from "@/components/site/beam"
import { HeroOrb } from "@/components/site/hero-orb"
import { ProjectCard } from "@/components/site/project-card"
import { Reveal } from "@/components/site/reveal"
import { ButtonLink, Eyebrow, SectionHead, Tile } from "@/components/site/ui"
import { HERO_STATS, PROCESS, PROJECTS, PROOF, SERVICES } from "@/lib/site"

const FEATURED = [
  "squash-dissertation-rally-intensity",
  "liverpool-fc-academy-analysis",
  "bath-city-fc-set-piece-analysis",
]

export default function HomePage() {
  const featured = FEATURED.map((s) => PROJECTS.find((p) => p.slug === s)!)

  return (
    <>
      {/* Hero */}
      <section className="relative grid gap-10 [overflow-x:clip] pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
        <div
          aria-hidden="true"
          className="bg-dots pointer-events-none absolute inset-x-0 -top-20 -z-10 h-[560px]"
        />
        <HeroOrb />
        <div>
          <Eyebrow className="rise">
            Sam Watts · Sports performance analyst
          </Eyebrow>
          <h1
            style={{ "--d": 1 } as CSSProperties}
            className="rise mt-5 text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-6xl lg:text-7xl"
          >
            Performance insight built for coaches who need{" "}
            <span className="text-gradient">clarity fast.</span>
          </h1>
          <p
            style={{ "--d": 2 } as CSSProperties}
            className="rise mt-6 max-w-xl text-lg leading-relaxed text-[#a1a1a6] sm:text-xl"
          >
            I turn match footage and data into decisions coaches can act on
            before the next session — for clubs, academies and national
            performance environments.
          </p>
          <div
            style={{ "--d": 3 } as CSSProperties}
            className="rise mt-8 flex flex-wrap gap-3"
          >
            <ButtonLink href="/portfolio/">View portfolio</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Work with me
            </ButtonLink>
          </div>
          <dl
            style={{ "--d": 4 } as CSSProperties}
            className="rise mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt className="text-4xl font-semibold tracking-tight text-[#f5f5f7]">
                  {s.value}
                </dt>
                <dd className="mt-1.5 text-sm leading-snug text-[#86868b]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <BorderBeam
          size="md"
          colorVariant="ocean"
          strength={0.55}
          className="rounded-[28px]"
        >
          <aside className="rounded-[28px] border border-white/[0.08] bg-[#1d1d1f]/90 p-6 backdrop-blur sm:p-8">
            <Eyebrow>Where I’ve worked</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Trusted in elite environments.
            </h2>
            <ul className="mt-6 divide-y divide-white/10">
              {PROOF.map(([name, body]) => (
                <li key={name} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="font-medium text-[#f5f5f7]">{name}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#86868b]">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </BorderBeam>
      </section>

      {/* Trusted-by marquee */}
      <section aria-label="Environments I have worked in" className="py-6">
        <div className="marquee">
          {[0, 1].map((n) => (
            <ul
              key={n}
              aria-hidden={n === 1}
              className="marquee-track items-center text-lg font-medium whitespace-nowrap text-[#86868b]"
            >
              {PROOF.map(([name]) => (
                <li key={name} className="flex items-center gap-12">
                  {name}
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-[#2997ff]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section className="py-16 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Featured work" title="Selected work." />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={featured[0]} large />
          </Reveal>
          <Reveal delay={0.05}>
            <ProjectCard project={featured[1]} />
          </Reveal>
          <Reveal delay={0.1}>
            <ProjectCard project={featured[2]} />
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <ButtonLink href="/portfolio/" variant="secondary">
            See all 10 projects
          </ButtonLink>
        </Reveal>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Services" title="How I help." />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {SERVICES.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.06}>
              <Tile className="h-full">
                <p className="font-mono text-sm text-[#2997ff]">0{i + 1}</p>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#f5f5f7]">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#a1a1a6]">{body}</p>
              </Tile>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24">
        <Reveal>
          <SectionHead eyebrow="Process" title="How I work." />
        </Reveal>
        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] md:grid-cols-4">
          {PROCESS.map(([title, body], i) => (
            <li key={title} className="bg-[#1d1d1f] p-6 sm:p-7">
              <Reveal delay={i * 0.06}>
                <span className="grid size-9 place-items-center rounded-full bg-[#2997ff]/15 font-mono text-sm text-[#2997ff]">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#f5f5f7]">
                  {title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1a6]">
                  {body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <Reveal>
          <BorderBeam
            size="md"
            colorVariant="ocean"
            strength={0.5}
            className="rounded-[28px]"
          >
            <div className="flex flex-col gap-8 rounded-[28px] border border-white/[0.08] bg-[#1d1d1f] p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <Eyebrow>Availability</Eyebrow>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-4xl">
                  Open to club, academy, and project work.
                </h2>
                <p className="mt-4 text-lg text-[#a1a1a6]">
                  Tell me what your staff need, and I’ll show you how I can
                  help.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact/">Start a conversation</ButtonLink>
                <ButtonLink href="/cv/" variant="secondary">
                  View CV
                </ButtonLink>
              </div>
            </div>
          </BorderBeam>
        </Reveal>
      </section>
    </>
  )
}
