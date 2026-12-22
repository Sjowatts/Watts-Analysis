import Link from "next/link"
import type { ComponentProps, CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "text-[13px] font-medium tracking-[0.14em] text-[#2997ff] uppercase",
        className
      )}
    >
      {children}
    </p>
  )
}

export function SectionHead({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-4xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-4 text-lg leading-relaxed text-[#a1a1a6]">
          {children}
        </p>
      ) : null}
    </div>
  )
}

type LinkProps = ComponentProps<typeof Link>

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: LinkProps & { variant?: "primary" | "secondary" }) {
  return (
    <Link
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-[background-color,transform,border-color] duration-200 active:scale-[0.97]",
        variant === "primary"
          ? "bg-[#0071e3] text-white hover:bg-[#0077ed] hover:shadow-[0_0_32px_-6px_rgba(41,151,255,0.8)]"
          : "border border-white/20 text-[#f5f5f7] hover:border-white/40 hover:bg-white/5",
        className
      )}
    />
  )
}

export function Tile({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-spot=""
      {...props}
      className={cn(
        "rounded-[28px] border border-white/[0.08] bg-[#1d1d1f] p-6 sm:p-8",
        className
      )}
    />
  )
}

export function PageIntro({
  eyebrow,
  title,
  children,
  actions,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Eyebrow className="rise">{eyebrow}</Eyebrow>
      <h1
        style={{ "--d": 1 } as CSSProperties}
        className="rise mt-4 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#f5f5f7] sm:text-6xl"
      >
        {title}
      </h1>
      {children ? (
        <p
          style={{ "--d": 2 } as CSSProperties}
          className="rise mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1a6] sm:text-xl"
        >
          {children}
        </p>
      ) : null}
      {actions ? (
        <div
          style={{ "--d": 3 } as CSSProperties}
          className="rise mt-8 flex flex-wrap gap-3"
        >
          {actions}
        </div>
      ) : null}
    </header>
  )
}
