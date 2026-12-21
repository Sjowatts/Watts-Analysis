import { ButtonLink, PageIntro } from "@/components/site/ui"

export default function NotFound() {
  return (
    <PageIntro
      eyebrow="404"
      title="That page isn’t here."
      actions={
        <>
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/portfolio/" variant="secondary">
            Portfolio
          </ButtonLink>
        </>
      }
    >
      The link may be out of date. Head back to the home page or browse the
      portfolio.
    </PageIntro>
  )
}
