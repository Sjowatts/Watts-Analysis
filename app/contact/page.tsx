import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { CopyEmail, FormEmbed } from "@/components/site/contact-widgets"
import { Eyebrow, PageIntro, Tile } from "@/components/site/ui"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Sam Watts",
  description:
    "Contact Sam Watts for match analysis, recruitment, reporting, or freelance project support for clubs, academies, universities, and national teams.",
}

const BEST_FIT = [
  "Match and opposition analysis",
  "Recruitment and player profiling",
  "Performance reporting, set-piece review, and research-led work",
  "Freelance and short-term support when your analysts need extra capacity",
  "Workflows for academy, senior, and individual-sport environments",
]

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let’s talk about analysis support that staff can actually use."
      >
        Whether you’re a club, academy, university, or national team, reach me
        directly or send a message below.
      </PageIntro>

      <div className="grid gap-8 pb-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="space-y-5">
          <Tile>
            <Badge tone="success" live>
              Open to new work
            </Badge>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Reach me directly.
            </h2>
            <ul className="mt-6 space-y-4">
              <li className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                    Email
                  </p>
                  <a
                    className="mt-1 block text-lg text-[#f5f5f7] hover:text-[#2997ff]"
                    href={`mailto:${SITE.email}`}
                  >
                    {SITE.email}
                  </a>
                </div>
                <CopyEmail />
              </li>
              <li className="border-b border-white/10 pb-4">
                <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                  Phone
                </p>
                <a
                  className="mt-1 block text-lg text-[#f5f5f7] hover:text-[#2997ff]"
                  href={`tel:${SITE.phoneHref}`}
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
                  LinkedIn
                </p>
                <a
                  className="mt-1 block text-lg text-[#f5f5f7] hover:text-[#2997ff]"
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

          <Tile>
            <Eyebrow>How I can help</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Best fit for
            </h2>
            <ul className="mt-5 space-y-3">
              {BEST_FIT.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 leading-relaxed text-[#a1a1a6]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#2997ff]"
                  />
                  {b}
                </li>
              ))}
            </ul>
          </Tile>
        </div>

        <section aria-labelledby="send-message">
          <h2
            id="send-message"
            className="mb-4 text-2xl font-semibold tracking-tight text-[#f5f5f7]"
          >
            Send a message
          </h2>
          <FormEmbed />
        </section>
      </div>
    </>
  )
}
