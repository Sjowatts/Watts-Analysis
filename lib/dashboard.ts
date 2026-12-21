import { EXPERIENCE, PROJECTS, TOOLS } from "@/lib/site"

/**
 * Everything on the dashboards page is derived from facts already published
 * elsewhere on this site (EXPERIENCE, PROJECTS, TOOLS and the CV copy).
 * Nothing here is estimated or invented: the tags below only classify the
 * engagements that are already listed.
 */

export type Level =
  | "International & elite"
  | "Professional & academy clubs"
  | "University & club basketball"
  | "Governing bodies & research"

export const LEVELS: Level[] = [
  "International & elite",
  "Professional & academy clubs",
  "University & club basketball",
  "Governing bodies & research",
]

export const LEVEL_COLOURS: Record<Level, string> = {
  "International & elite": "#2997ff",
  "Professional & academy clubs": "#30d158",
  "University & club basketball": "#bf5af2",
  "Governing bodies & research": "#ff9f0a",
}

type Engagement = { name: string; sports: string[]; level?: Level }

export const ENGAGEMENTS: Engagement[] = [
  {
    name: "PSA Squash (RedZone Analysis)",
    sports: ["Squash"],
    level: "International & elite",
  },
  {
    name: "Bath City FC",
    sports: ["Football"],
    level: "Professional & academy clubs",
  },
  {
    name: "Liverpool FC U15/U16",
    sports: ["Football"],
    level: "Professional & academy clubs",
  },
  {
    name: "Cheltenham Town U18s",
    sports: ["Football"],
    level: "Professional & academy clubs",
  },
  {
    name: "UEFA Champions League (men's and women's)",
    sports: ["Football"],
    level: "International & elite",
  },
  {
    name: "England men's national team (FA)",
    sports: ["Football"],
    level: "International & elite",
  },
  {
    name: "AFCON and WAFCON",
    sports: ["Football"],
    level: "International & elite",
  },
  {
    name: "British Wheelchair Basketball",
    sports: ["Wheelchair basketball"],
    level: "International & elite",
  },
  {
    name: "Team GB Taekwondo",
    sports: ["Taekwondo"],
    level: "International & elite",
  },
  {
    name: "RFU head contact study",
    sports: ["Rugby"],
    level: "Governing bodies & research",
  },
  {
    name: "Hockey Wales U18/U16",
    sports: ["Hockey"],
    level: "Governing bodies & research",
  },
  {
    name: "Squash dissertation (Hartpury MSc)",
    sports: ["Squash"],
    level: "Governing bodies & research",
  },
  {
    name: "University of Nottingham",
    sports: ["Netball", "Basketball", "Volleyball", "Rugby"],
    level: "University & club basketball",
  },
  {
    name: "Cardiff University Women's basketball",
    sports: ["Basketball"],
    level: "University & club basketball",
  },
  {
    name: "Cardiff Archers and BUCS basketball",
    sports: ["Basketball"],
    level: "University & club basketball",
  },
  { name: "Cricket performance review", sports: ["Cricket"] },
]

export const SPORT_COUNTS = Object.entries(
  ENGAGEMENTS.flatMap((e) => e.sports).reduce<Record<string, number>>(
    (acc, s) => {
      acc[s] = (acc[s] ?? 0) + 1
      return acc
    },
    {}
  )
)
  .map(([sport, count]) => ({ sport, count }))
  .sort((a, b) => b.count - a.count || a.sport.localeCompare(b.sport))

export const LEVEL_COUNTS = LEVELS.map((level) => ({
  level,
  count: ENGAGEMENTS.filter((e) => e.level === level).length,
  fill: LEVEL_COLOURS[level],
}))

export const SPORT_TOTAL = SPORT_COUNTS.length

export const KPIS = [
  { value: 122, label: "matches coded for my MSc dissertation" },
  { value: 6, label: "PSA World Tour events in that dataset" },
  { value: SPORT_TOTAL, label: "sports analysed or coached" },
  { value: PROJECTS.length, label: "case studies on this site" },
]

export const IMPACT = [
  { value: 15, label: "scoring consistency", context: "Cardiff Archers" },
  {
    value: 20,
    label: "win-rate increase",
    context: "BUCS men's basketball, divisional championship",
  },
]

export const TOOL_TIERS = Object.entries(TOOLS).map(([tier, tools]) => ({
  tier,
  tools,
}))

const isNow = (w: string) => w === "Current" || w.includes("present")
const isRecent = (w: string) => w.startsWith("2025") || w.startsWith("2024")

export const TIMELINE = [
  {
    label: "Now",
    items: EXPERIENCE.filter((e) => isNow(e.when)).map((e) => e.title),
  },
  {
    label: "2024 – 26",
    items: EXPERIENCE.filter((e) => !isNow(e.when) && isRecent(e.when)).map(
      (e) => e.title
    ),
  },
  {
    label: "Earlier",
    items: EXPERIENCE.filter((e) => !isNow(e.when) && !isRecent(e.when)).map(
      (e) => e.title
    ),
  },
]
