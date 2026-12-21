"use client"

import { animate, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { ChartContainer } from "@/components/evilcharts/ui/recharts-chart"
import { Reveal } from "@/components/site/reveal"
import { Eyebrow, Tile } from "@/components/site/ui"
import {
  ENGAGEMENTS,
  IMPACT,
  KPIS,
  LEVEL_COUNTS,
  SPORT_COUNTS,
  TIMELINE,
  TOOL_TIERS,
} from "@/lib/dashboard"

const BLUE = "#2997ff"
const tooltipStyle = {
  background: "#1d1d1f",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 12,
  color: "#f5f5f7",
  fontSize: 13,
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, {
      duration: 1.4,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => c.stop()
  }, [inView, reduce, to])

  return (
    <span ref={ref}>
      {reduce ? to : n}
      {suffix}
    </span>
  )
}

function Ring({
  value,
  label,
  context,
}: {
  value: number
  label: string
  context: string
}) {
  const ref = useRef<SVGCircleElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const r = 52
  const c = 2 * Math.PI * r
  const shown = inView || reduce
  return (
    <div className="flex items-center gap-6">
      <svg
        viewBox="0 0 128 128"
        className="size-32 shrink-0 -rotate-90"
        role="img"
        aria-label={`Plus ${value} percent ${label}`}
      >
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="12"
        />
        <circle
          ref={ref}
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={BLUE}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={shown ? c * (1 - value / 100) : c}
          style={{
            transition: reduce
              ? "none"
              : "stroke-dashoffset 1.4s cubic-bezier(0.23,1,0.32,1)",
          }}
        />
        <text
          x="64"
          y="64"
          transform="rotate(90 64 64)"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#f5f5f7"
          fontSize="26"
          fontWeight="600"
        >
          +{value}%
        </text>
      </svg>
      <div>
        <p className="text-lg font-medium text-[#f5f5f7]">{label}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#86868b]">{context}</p>
      </div>
    </div>
  )
}

export function Dashboards() {
  const maxSport = SPORT_COUNTS[0]?.count ?? 1
  const engagementTotal = LEVEL_COUNTS.reduce((s, l) => s + l.count, 0)
  return (
    <div className="space-y-5 pb-8">
      {/* KPI strip */}
      <Reveal>
        <dl className="grid gap-px overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((k) => (
            <div key={k.label} className="bg-[#1d1d1f] p-7">
              <dt className="text-5xl font-semibold tracking-tight text-[#f5f5f7] tabular-nums">
                <CountUp to={k.value} />
              </dt>
              <dd className="mt-2 text-sm leading-snug text-[#86868b]">
                {k.label}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Sports */}
        <Reveal>
          <Tile className="h-full">
            <Eyebrow>Range</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Engagements by sport
            </h2>
            <p className="mt-2 text-sm text-[#86868b]">
              Roles and projects listed on this site, counted per sport.
            </p>
            <ChartContainer
              config={{
                count: {
                  label: "Engagements",
                  colors: { dark: [BLUE], light: [BLUE] },
                },
              }}
              className="mt-4 aspect-auto h-[340px]"
            >
              <BarChart
                data={SPORT_COUNTS}
                layout="vertical"
                margin={{ left: 8, right: 16 }}
              >
                <XAxis type="number" hide domain={[0, maxSport + 1]} />
                <YAxis
                  type="category"
                  dataKey="sport"
                  width={140}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#a1a1a6", fontSize: 13 }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  contentStyle={tooltipStyle}
                  formatter={(v) => [String(v), "Engagements"]}
                />
                <Bar
                  dataKey="count"
                  radius={[0, 8, 8, 0]}
                  fill={BLUE}
                  barSize={18}
                  animationDuration={900}
                />
              </BarChart>
            </ChartContainer>
          </Tile>
        </Reveal>

        {/* Level */}
        <Reveal delay={0.06}>
          <Tile className="h-full">
            <Eyebrow>Level</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Where the work sits
            </h2>
            <p className="mt-2 text-sm text-[#86868b]">
              {engagementTotal} engagements grouped by environment.
            </p>
            <div className="mt-4 grid items-center gap-6 sm:grid-cols-[220px_1fr]">
              <ChartContainer
                config={{
                  count: {
                    label: "Engagements",
                    colors: { dark: [BLUE], light: [BLUE] },
                  },
                }}
                className="mx-auto aspect-square h-[220px] w-[220px] flex-none"
              >
                <PieChart>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    itemStyle={{ color: "#f5f5f7" }}
                  />
                  <Pie
                    data={LEVEL_COUNTS}
                    dataKey="count"
                    nameKey="level"
                    innerRadius={62}
                    outerRadius={100}
                    paddingAngle={3}
                    stroke="none"
                    animationDuration={900}
                  >
                    {LEVEL_COUNTS.map((l) => (
                      <Cell key={l.level} fill={l.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <ul className="space-y-4">
                {LEVEL_COUNTS.map((l) => (
                  <li key={l.level} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-3 shrink-0 rounded-full"
                      style={{ background: l.fill }}
                    />
                    <div>
                      <p className="text-[15px] font-medium text-[#f5f5f7]">
                        {l.level}{" "}
                        <span className="text-[#86868b]">· {l.count}</span>
                      </p>
                      <p className="mt-0.5 text-sm leading-snug text-[#86868b]">
                        {ENGAGEMENTS.filter((e) => e.level === l.level)
                          .map((e) => e.name)
                          .join(", ")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
        </Reveal>
      </div>

      {/* Impact + squash */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Tile className="h-full">
            <Eyebrow>Impact</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Measured results
            </h2>
            <p className="mt-2 text-sm text-[#86868b]">
              From analytics-driven coaching in basketball.
            </p>
            <div className="mt-8 space-y-8">
              {IMPACT.map((i) => (
                <Ring key={i.label} {...i} />
              ))}
            </div>
          </Tile>
        </Reveal>

        <Reveal delay={0.06}>
          <Tile className="h-full">
            <Eyebrow>Research</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
              Squash study at a glance
            </h2>
            <p className="mt-2 text-sm text-[#86868b]">
              The design of my MSc dissertation on rally intensity.
            </p>
            <ol className="mt-6 space-y-3">
              {[
                ["122", "matches coded with video analysis and Angles"],
                ["6", "PSA World Tour events"],
                [
                  "2",
                  "intensity metrics: time between shots (TB) and shots per minute (SPM)",
                ],
                ["2", "outputs: a poster and the full dissertation"],
              ].map(([n, t], i) => (
                <li
                  key={t}
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4"
                  style={{ marginLeft: `${i * 14}px` }}
                >
                  <span className="w-12 text-3xl font-semibold tracking-tight text-[#2997ff] tabular-nums">
                    {n}
                  </span>
                  <span className="text-[15px] leading-snug text-[#f5f5f7]">
                    {t}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-[#a1a1a6]">
              Finding: higher rally intensity lined up with faster time between
              shots, more shots per minute and stronger match performance,
              especially among top-ranked players.
            </p>
          </Tile>
        </Reveal>
      </div>

      {/* Tools */}
      <Reveal>
        <Tile>
          <Eyebrow>Toolkit</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
            Tools by confidence level
          </h2>
          <div className="mt-6 space-y-6">
            {TOOL_TIERS.map((t) => (
              <div
                key={t.tier}
                className="grid items-center gap-3 md:grid-cols-[130px_1fr]"
              >
                <div>
                  <p className="text-[15px] font-medium text-[#f5f5f7]">
                    {t.tier}
                  </p>
                  <p className="text-sm text-[#86868b]">
                    {t.tools.length} tools
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border px-4 py-1.5 text-sm text-[#f5f5f7]"
                      style={{
                        borderColor:
                          t.tier === "Advanced"
                            ? "rgba(41,151,255,0.5)"
                            : "rgba(255,255,255,0.12)",
                        background:
                          t.tier === "Advanced"
                            ? "rgba(41,151,255,0.12)"
                            : "rgba(255,255,255,0.03)",
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Tile>
      </Reveal>

      {/* Timeline */}
      <Reveal>
        <Tile>
          <Eyebrow>Career</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
            Experience timeline
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {TIMELINE.map((col, i) => (
              <div key={col.label}>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tracking-[0.14em] text-[#2997ff] uppercase">
                    {col.label}
                  </span>
                  <span className="text-sm text-[#86868b]">
                    {col.items.length}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-white/10"
                  />
                </div>
                <ul className="mt-4 space-y-2">
                  {col.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-xl border border-white/[0.08] bg-black/40 px-4 py-2.5 text-[15px] text-[#f5f5f7]"
                      style={{ opacity: 1 - i * 0.12 }}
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

      <p className="px-2 pt-2 text-sm leading-relaxed text-[#86868b]">
        Every figure on this page comes from the case studies and CV elsewhere
        on this site. Engagement counts group the roles and projects listed
        there, and a single role can cover several sports.
      </p>
    </div>
  )
}
