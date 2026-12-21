import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/site/reveal"
import { ButtonLink, Eyebrow, Tile } from "@/components/site/ui"
import { asset, PROJECTS } from "@/lib/site"

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = PROJECTS.find((x) => x.slug === slug)
  return p ? { title: p.title, description: p.summary } : {}
}

const GALLERY: Record<string, { src: string; caption: string }[]> = {
  "bath-city-fc-set-piece-analysis": [
    {
      src: "/assets/thumbnails/bath-city-opposition-report.jpg",
      caption: "Opposition report",
    },
    {
      src: "/assets/thumbnails/braintree-opposition-footage.jpg",
      caption: "Opposition set-piece footage",
    },
  ],
  "squash-dissertation-rally-intensity": [
    {
      src: "/assets/thumbnails/dissertation-poster-defence-preview.jpg",
      caption: "Poster preview",
    },
    { src: "/assets/thumbnails/squash.png", caption: "Summary image" },
  ],
  "liverpool-fc-academy-analysis": [
    { src: "/assets/thumbnails/liverpool.png", caption: "Visual summary" },
  ],
  "cardiff-vikings-performance-and-ops": [
    { src: "/assets/thumbnails/cardiffvikings.png", caption: "Club identity" },
  ],
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  if (i < 0) notFound()
  const p = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const gallery =
    GALLERY[p.slug] ??
    (p.image.endsWith(".svg") ? [{ src: p.image, caption: "" }] : [])
  const isSquash = p.slug === "squash-dissertation-rally-intensity"

  return (
    <article>
      <header className="pt-12 pb-12 sm:pt-16">
        <Link
          href="/portfolio/"
          className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
        >
          ← All projects
        </Link>
        <Eyebrow className="mt-8">{p.category}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-6xl">
          {p.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1a6] sm:text-xl">
          {p.lede}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Badge
              key={t}
              size="md"
              tone={t === "In development" ? "warning" : "neutral"}
            >
              {t}
            </Badge>
          ))}
        </div>
        {isSquash ? (
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={asset("/assets/pdfs/squash-report.pdf")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white hover:bg-[#0077ed]"
            >
              Open dissertation
            </a>
            <a
              href={asset("/assets/thumbnails/dissertation-poster-defence.png")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-[#f5f5f7] hover:bg-white/5"
            >
              Open poster
            </a>
          </div>
        ) : null}
      </header>

      <Reveal>
        <dl className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {p.facts.map(([k, v]) => (
            <div key={k} className="bg-[#1d1d1f] p-6">
              <dt className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                {k}
              </dt>
              <dd className="mt-2 text-lg font-medium text-[#f5f5f7]">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-[#f5f5f7]">
            Project focus
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#a1a1a6]">
            {p.focus}
          </p>
        </Reveal>
        <div className="space-y-10">
          {p.sections.map((s) => (
            <Reveal key={s.title}>
              <h2 className="text-2xl font-semibold tracking-tight text-[#f5f5f7]">
                {s.title}
              </h2>
              {s.body ? (
                <p className="mt-4 text-lg leading-relaxed text-[#a1a1a6]">
                  {s.body}
                </p>
              ) : null}
              {s.bullets ? (
                <ul className="mt-4 space-y-3">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-3 text-lg leading-relaxed text-[#a1a1a6]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-3 size-1.5 shrink-0 rounded-full bg-[#2997ff]"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>

      {gallery.length > 0 ? (
        <Reveal className="mt-16">
          <div
            className={
              gallery.length > 1 ? "grid gap-5 md:grid-cols-2" : "grid gap-5"
            }
          >
            {gallery.map((g) => (
              <figure
                key={g.src}
                className="overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#1d1d1f]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(g.src)}
                  alt={g.caption || `${p.title} cover`}
                  loading="lazy"
                  className={
                    g.src.endsWith(".svg")
                      ? "mx-auto max-h-[360px] w-full object-contain p-12"
                      : "w-full object-cover"
                  }
                />
                {g.caption ? (
                  <figcaption className="border-t border-white/10 px-6 py-3 text-sm text-[#86868b]">
                    {g.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </Reveal>
      ) : null}

      {isSquash ? (
        <Reveal className="mt-16">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
            Full dissertation
          </h2>
          <iframe
            title="Squash dissertation PDF"
            src={asset("/assets/pdfs/squash-report.pdf")}
            className="h-[720px] w-full rounded-[28px] border border-white/[0.08] bg-white"
          />
          <p className="mt-4 text-[#86868b]">
            The dissertation PDF and poster presentation provide the most
            complete published view of this project, including methodology,
            statistical analysis, and coaching implications.
          </p>
        </Reveal>
      ) : null}

      <Reveal className="mt-20">
        <Tile className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-3xl">
              {p.ctaTitle}
            </h2>
            <p className="mt-3 text-[#a1a1a6]">{p.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact/">Get in touch</ButtonLink>
            <ButtonLink href="/portfolio/" variant="secondary">
              All projects
            </ButtonLink>
          </div>
        </Tile>
      </Reveal>

      <nav aria-label="Next project" className="mt-6">
        <Link
          href={`/portfolio/${next.slug}/`}
          className="group flex items-center justify-between rounded-[28px] border border-white/[0.08] px-7 py-6 transition-colors hover:border-white/20 hover:bg-white/[0.03]"
        >
          <span>
            <span className="block text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
              Next project
            </span>
            <span className="mt-1 block text-lg font-medium text-[#f5f5f7]">
              {next.title}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-2xl text-[#2997ff] transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </nav>
    </article>
  )
}
