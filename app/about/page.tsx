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
import { ABOUT_PILLARS, STRENGTHS, TOOLS } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Multi-sport performance analysis shaped by real environments, from clubs and academies to national teams.",
}

const TIMELINE = [
  [
    "Current",
    "RedZone Analysis, Bath",
    "Real-time coding and pre- and post-match analysis for PSA Squash and Bath City FC, plus academy work with Liverpool FC U15/U16.",
  ],
  [
    "Current",
    "UEFA, British Wheelchair Basketball, and Nottingham",
    "Technical observer support and shots coding across the men’s and women’s Champions League, plus analysis for British Wheelchair Basketball and the University of Nottingham.",
  ],
  [
    "Previously",
    "The FA, AFCON, WAFCON, and Team GB",
    "Communication analysis for England’s men’s national team, technical analysis at AFCON and WAFCON, and Olympic-pathway review for Team GB Taekwondo.",
  ],
  [
    "Coaching",
    "Basketball coaching and leadership",
    "Head coach of Cardiff University Women’s BUCS 2s and 3s, analyst lead at Cardiff Archers, and building Cardiff Vikings, a programme still in development.",
  ],
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="Multi-sport analysis shaped by real environments, not theory alone."
        actions={
          <>
            <ButtonLink href="/portfolio/">Explore my work</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Get in touch
            </ButtonLink>
          </>
        }
      >
        I’m Sam Watts, a performance analyst who makes video and data useful for
        coaching, recruitment, and player development, in clubs, academies,
        universities, and national teams.
      </PageIntro>

      <section aria-label="Snapshot" className="pb-16">
        <dl className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Olympics", "Team GB Taekwondo support"],
            ["UEFA", "Technical observer support"],
            ["8+", "sports covered"],
            ["MSc", "Applied Sports Performance Analysis"],
          ].map(([v, l]) => (
            <div key={v} className="bg-[#1d1d1f] p-7">
              <dt className="text-3xl font-semibold tracking-tight text-[#f5f5f7]">
                {v}
              </dt>
              <dd className="mt-1.5 text-sm text-[#86868b]">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {ABOUT_PILLARS.map(([tag, title, body], i) => (
            <Reveal key={tag} delay={i * 0.06}>
              <Tile className="h-full">
                <Eyebrow>{tag}</Eyebrow>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-balance text-[#f5f5f7]">
                  {title}
                </h2>
                <p className="mt-3 leading-relaxed text-[#a1a1a6]">{body}</p>
              </Tile>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHead
            eyebrow="Background"
            title="Across sports, levels and environments."
            className="mb-6"
          />
          <div className="space-y-4 text-lg leading-relaxed text-[#a1a1a6]">
            <p>
              I’ve worked across football, squash, basketball, wheelchair
              basketball, taekwondo, hockey, rugby, cricket, netball, and
              volleyball, with professional clubs, academies, universities, and
              national programmes.
            </p>
            <p>
              Today I work through RedZone Analysis in Bath, providing real-time
              coding and match analysis for PSA Squash and Bath City FC. I also
              support UEFA technical observers across the Champions League, and
              provide analysis for British Wheelchair Basketball and the
              University of Nottingham.
            </p>
            <p>
              Past work includes communication analysis for England’s men’s
              national team with the FA, technical analysis at AFCON and WAFCON,
              and projects with Liverpool FC U15/U16, Cheltenham Town U18s, Team
              GB Taekwondo, Hockey Wales, and the RFU’s head contact study.
            </p>
          </div>
        </Reveal>
        <ol className="relative space-y-4 border-l border-white/10 pl-6">
          {TIMELINE.map(([when, title, body], i) => (
            <li key={title} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[29px] size-2.5 rounded-full bg-[#2997ff] ring-4 ring-black"
              />
              <Reveal delay={i * 0.05}>
                <Tile className="p-6">
                  <Badge
                    tone={when === "Current" ? "success" : "neutral"}
                    dot={when === "Current"}
                  >
                    {when}
                  </Badge>
                  <h3 className="mt-3 text-lg font-semibold text-[#f5f5f7]">
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[#a1a1a6]">{body}</p>
                </Tile>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="py-12">
        <Reveal>
          <SectionHead
            eyebrow="Core strengths"
            title="What I bring to a performance department."
          />
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-2">
          {STRENGTHS.map((s, i) => (
            <Reveal key={s} delay={i * 0.05}>
              <li className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#1d1d1f] p-5 text-[17px] leading-relaxed text-[#f5f5f7]">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#2997ff]/15 text-xs text-[#2997ff]">
                  ✓
                </span>
                {s}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="py-16">
        <Reveal>
          <SectionHead eyebrow="Tools" title="Tools and workflow.">
            My main tools are Hudl, Hudl Studio, Sportscode, Coach Paint,
            Wyscout, and Angles, with Excel, PowerPoint, and Keynote for
            reporting.
          </SectionHead>
        </Reveal>
        <Reveal>
          <div className="space-y-6">
            {Object.entries(TOOLS).map(([tier, list]) => (
              <div
                key={tier}
                className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <p className="w-28 shrink-0 text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                  {tier}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {list.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-[#1d1d1f] px-4 py-1.5 text-sm text-[#f5f5f7]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="py-12">
        <Reveal>
          <Tile className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <Eyebrow>Leadership and coaching</Eyebrow>
              <p className="mt-4 text-xl leading-relaxed text-[#f5f5f7]">
                Coaching keeps my analysis honest. I led a BUCS men’s side to a
                divisional championship with a 20% rise in win rate, and I use
                video review with the players I coach to connect analysis to
                what happens on court.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/cv/">View CV</ButtonLink>
              <ButtonLink href="/contact/" variant="secondary">
                Start a conversation
              </ButtonLink>
            </div>
          </Tile>
        </Reveal>
      </section>
    </>
  )
}
