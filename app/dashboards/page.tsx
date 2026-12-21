import type { Metadata } from "next"
import { Dashboards } from "@/components/site/dashboards"
import { ButtonLink, PageIntro } from "@/components/site/ui"

export const metadata: Metadata = {
  title: "Dashboards",
  description:
    "A visual summary of Sam Watts's sports analysis work: sports covered, environments, impact, research design, tools and career timeline.",
}

export default function DashboardsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Dashboards"
        title="The work, at a glance."
        actions={
          <>
            <ButtonLink href="/portfolio/">See the case studies</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Work with me
            </ButtonLink>
          </>
        }
      >
        A visual summary of the sports, environments, results and tools behind
        my analysis work.
      </PageIntro>
      <Dashboards />
    </>
  )
}
