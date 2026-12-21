import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/site/reveal"
import {
  ButtonLink,
  Eyebrow,
  PageIntro,
  SectionHead,
  Tile,
} from "@/components/site/ui"
import { asset, EXPERIENCE, SITE, TOOLS } from "@/lib/site"

export const metadata: Metadata = {
  title: "CV",
  description:
    "Experience, tools, and education of Sam Watts, sports performance analyst.",
}

const SUMMARY_STATS = [
  ["Olympics", "Team GB Taekwondo support"],
  ["UEFA", "Men’s and women’s Champions League support"],
  ["15%", "scoring consistency increase with Cardiff Archers"],
  ["20%", "win-rate increase with BUCS men’s basketball"],
]

const STRENGTHS = [
  "Real-time coding, pre-match preparation, and post-match analysis",
  "Set-piece review, tactical trends, and opponent profiling",
  "Interactive reports and visual presentations for coaches and athletes",
  "Player development support across team and individual sports",
  "Building quality-checking, scraping, and data-collection tools that speed up analysis workflows",
]

export default function CvPage() {
  return (
    <>
      <PageIntro
        eyebrow="CV"
        title="Experience, tools, and education."
        actions={
          <>
            <a
              href={asset("/assets/Sam-Watts-Curriculum-Vitae.pdf")}
              download
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-[background-color,transform] hover:bg-[#0077ed] active:scale-[0.97]"
            >
              Download CV (PDF, 91 KB)
            </a>
            <ButtonLink href="/contact/" variant="secondary">
              Contact me
            </ButtonLink>
          </>
        }
      >
        My background in sports performance analysis, with a PDF version to
        download.
      </PageIntro>

      <Reveal>
        <dl className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY_STATS.map(([v, l]) => (
            <div key={v} className="bg-[#1d1d1f] p-7">
              <dt className="text-3xl font-semibold tracking-tight text-[#f5f5f7]">
                {v}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-[#86868b]">
                {l}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <section className="grid gap-5 py-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Tile className="h-full">
            <Eyebrow>Professional summary</Eyebrow>
            <p className="mt-4 text-lg leading-relaxed text-[#f5f5f7]">
              Performance analyst with experience across football, squash,
              basketball, wheelchair basketball, taekwondo, hockey, cricket,
              netball, volleyball, and rugby, including work with UEFA, the FA,
              PSA Squash, British Wheelchair Basketball, and at AFCON and
              WAFCON. I deliver tactical insight, player profiling, recruitment
              support, and post-match review through reliable video and data
              workflows.
            </p>
          </Tile>
        </Reveal>
        <Reveal delay={0.06}>
          <Tile className="h-full">
            <Eyebrow>Contact</Eyebrow>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <span className="text-[#86868b]">Email </span>
                <a
                  className="text-[#2997ff] hover:underline"
                  href={`mailto:${SITE.email}`}
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className="text-[#86868b]">Phone </span>
                <a
                  className="text-[#2997ff] hover:underline"
                  href={`tel:${SITE.phoneHref}`}
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <span className="text-[#86868b]">LinkedIn </span>
                <a
                  className="text-[#2997ff] hover:underline"
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  samuel-watts-7194861bb
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </Tile>
        </Reveal>
      </section>

      <section className="grid gap-5 pb-12 md:grid-cols-2">
        <Reveal>
          <Tile className="h-full">
            <Eyebrow>Software</Eyebrow>
            <div className="mt-5 space-y-5">
              {Object.entries(TOOLS).map(([tier, list]) => (
                <div key={tier}>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                    {tier}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {list.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-sm text-[#f5f5f7]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Tile>
        </Reveal>
        <Reveal delay={0.06}>
          <Tile className="h-full">
            <Eyebrow>Strengths</Eyebrow>
            <ul className="mt-5 space-y-3">
              {STRENGTHS.map((s) => (
                <li
                  key={s}
                  className="flex gap-3 leading-relaxed text-[#a1a1a6]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#2997ff]"
                  />
                  {s}
                </li>
              ))}
            </ul>
          </Tile>
        </Reveal>
      </section>

      <section className="py-16">
        <Reveal>
          <SectionHead eyebrow="Experience highlights" title="Experience." />
        </Reveal>
        <ol className="relative space-y-4 border-l border-white/10 pl-6 sm:pl-8">
          {EXPERIENCE.map((e, i) => {
            const current = e.when === "Current" || e.when.includes("present")
            return (
              <li key={e.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[29px] size-2.5 rounded-full bg-[#2997ff] ring-4 ring-black sm:-left-[37px]"
                />
                <Reveal delay={Math.min(i, 3) * 0.04}>
                  <Tile className="p-6 sm:p-7">
                    <Badge tone={current ? "success" : "neutral"} dot={current}>
                      {e.when}
                    </Badge>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f5f5f7]">
                      {e.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-[#a1a1a6]">
                      {e.body}
                    </p>
                  </Tile>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="grid gap-5 pb-8 md:grid-cols-2">
        <Reveal>
          <Tile className="h-full">
            <Eyebrow>Education</Eyebrow>
            <ul className="mt-4 space-y-5">
              <li>
                <p className="text-lg font-medium text-[#f5f5f7]">
                  Hartpury University
                </p>
                <p className="text-[#a1a1a6]">
                  MSc in Applied Sports Performance Analysis (Sep 2023 – Sep
                  2025)
                </p>
                <p className="mt-1 text-sm text-[#86868b]">
                  Dissertation: measuring rally intensity in elite squash,
                  profiling players, and linking it to match outcomes and world
                  ranking.
                </p>
              </li>
              <li>
                <p className="text-lg font-medium text-[#f5f5f7]">
                  Cardiff Metropolitan University
                </p>
                <p className="text-[#a1a1a6]">
                  BSc in Sports Performance Analysis (Sep 2019 – Jun 2022)
                </p>
              </li>
            </ul>
          </Tile>
        </Reveal>
        <Reveal delay={0.06}>
          <Tile className="h-full">
            <Eyebrow>Certifications</Eyebrow>
            <ul className="mt-4 space-y-3 text-lg text-[#f5f5f7]">
              <li>Duty of Care Badge</li>
              <li>Safeguarding Certificate</li>
              <li>First Aid Certification</li>
            </ul>
          </Tile>
        </Reveal>
      </section>
    </>
  )
}
