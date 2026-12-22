import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { asset, type Project } from "@/lib/site"
import { cn } from "@/lib/utils"

export function ProjectCard({
  project,
  large = false,
}: {
  project: Project
  large?: boolean
}) {
  const isCover = project.image.endsWith(".svg")
  return (
    <Link
      data-spot=""
      href={`/portfolio/${project.slug}/`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#1d1d1f] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/20",
        large && "md:flex-row"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-black/40",
          large ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(project.image)}
          alt=""
          loading="lazy"
          className={cn(
            "size-full transition-transform duration-500 ease-out group-hover:scale-[1.04]",
            isCover ? "object-contain p-10 opacity-90" : "object-cover"
          )}
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          large && "md:w-1/2 md:justify-center"
        )}
      >
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Badge
              key={t}
              tone={t === "In development" ? "warning" : "neutral"}
            >
              {t}
            </Badge>
          ))}
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-[#a1a1a6]">
          {project.summary}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-[#2997ff]">
          Open project
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  )
}
