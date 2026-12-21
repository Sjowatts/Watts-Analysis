// All copy below is taken from the existing Watts Analysis site.

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
export const asset = (p: string) => `${BASE}${p}`

export const SITE = {
  name: "Watts Analysis",
  person: "Sam Watts",
  email: "samwatts148@outlook.com",
  phone: "+44 7889 742710",
  phoneHref: "+447889742710",
  linkedin: "https://www.linkedin.com/in/samuel-watts-7194861bb",
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSciZvxN16uJVL9Fnmql_AnWhXeFL7v9_XCO0nFLj-PbKfp9_w/viewform?embedded=true",
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/dashboards/", label: "Dashboards" },
  { href: "/cv/", label: "CV" },
  { href: "/contact/", label: "Contact" },
]

export const HERO_STATS = [
  { value: "8+", label: "sports covered" },
  { value: "122", label: "matches in squash research" },
  { value: "15%", label: "scoring consistency gain at Cardiff Archers" },
  { value: "20%", label: "win-rate rise with a BUCS men’s side" },
]

export const PROOF = [
  [
    "England men’s national team",
    "Communication analysis with the FA for World Cup preparation and coverage.",
  ],
  [
    "UEFA Champions League",
    "Technical observer support and shots coding in the men’s and women’s competitions.",
  ],
  [
    "PSA Squash",
    "Real-time coding and match analysis through RedZone Analysis.",
  ],
  ["British Wheelchair Basketball", "Performance analysis and coding support."],
  [
    "Liverpool FC U15/U16",
    "Attacking analysis and zone-penetration reporting.",
  ],
  ["Team GB Taekwondo", "Competition review on the Olympic pathway."],
]

export const SERVICES = [
  [
    "Match and opposition analysis",
    "Pre-match planning, live support, and post-match review that pull out the few themes coaches need.",
  ],
  [
    "Player profiling and recruitment",
    "Structured role-fit analysis across video and data, built to support recruitment decisions and player development conversations.",
  ],
  [
    "Reporting and research translation",
    "Clear visual reporting that turns dense analysis into presentations, clips, and summaries staff can use immediately.",
  ],
]

export const PROCESS = [
  [
    "Frame the question",
    "Start with the decision staff actually need to make, not just the data that happens to be available.",
  ],
  [
    "Build the workflow",
    "Create dependable coding, tagging, and reporting processes that hold up under normal weekly pressure.",
  ],
  [
    "Interpret clearly",
    "Turn patterns into concise themes around tactics, player roles, opposition behaviours, or set-piece detail.",
  ],
  [
    "Deliver for action",
    "Package the work in a format coaches and athletes can absorb quickly and use with confidence.",
  ],
]

export type Project = {
  slug: string
  title: string
  category: "Football" | "Basketball" | "Research" | "Applied practice"
  tags: string[]
  summary: string
  lede: string
  image: string
  facts: [string, string][]
  focus: string
  sections: { title: string; body?: string; bullets?: string[] }[]
  ctaTitle: string
  ctaBody: string
  status?: string
}

export const PROJECTS: Project[] = [
  {
    slug: "squash-dissertation-rally-intensity",
    title: "Squash Dissertation: Rally Intensity",
    category: "Research",
    tags: ["Research", "Squash"],
    summary:
      "Research using 122 matches across six PSA World Tour events to examine rally intensity, player profiling, and the link between outcome and ranking.",
    lede: "Research into time between shots, shots per minute, player profiling, and how rally intensity relates to match outcomes and world ranking in elite squash, using 122 matches from six PSA World Tour events.",
    image: "/assets/thumbnails/squash.png",
    facts: [
      ["Dataset", "122 matches"],
      ["Events", "Six PSA World Tour events"],
      ["Metrics", "TB and SPM"],
      ["Outputs", "Poster and dissertation"],
    ],
    focus:
      "The dissertation examines whether rally intensity can be measured effectively, how players can be profiled using those measures, and how the resulting patterns relate to outcome and ranking.",
    sections: [
      {
        title: "Method and takeaway",
        body: "Video analysis and Angles software were used to code the dataset. The study found that higher rally intensity aligned with faster time between shots, higher shots per minute, and stronger match performance, particularly among top-ranked players.",
      },
    ],
    ctaTitle: "Interested in research-led analysis?",
    ctaBody:
      "I’m open to projects where rigorous analysis and clear communication both matter.",
  },
  {
    slug: "liverpool-fc-academy-analysis",
    title: "Liverpool FC Academy Analysis",
    category: "Football",
    tags: ["Football", "Academy"],
    summary:
      "Academy analysis support for Liverpool FC U15/U16, focused on zone penetration, attacking strategies, and clear visual communication.",
    lede: "Academy analysis support for Liverpool FC U15/U16, focused on zone penetration, attacking strategies, and concise visual reporting for staff.",
    image: "/assets/thumbnails/liverpool.png",
    facts: [
      ["Environment", "Liverpool FC academy football"],
      ["Focus", "Zone penetration and attacking strategies"],
      ["Squads", "U15 and U16"],
      ["Output", "Visual summary"],
    ],
    focus:
      "This work focused on helping academy staff see attacking patterns more clearly, especially around how the team penetrated key areas and how those moments could be communicated back in a practical format.",
    sections: [
      {
        title: "Analysis themes",
        bullets: [
          "Zone penetration and attacking access into valuable areas",
          "Visual communication designed for fast coach review",
          "Academy reporting that stays short and to the point",
        ],
      },
    ],
    ctaTitle:
      "Available for academy analysis, reporting, and player development support.",
    ctaBody:
      "Need clear visual reporting for academy staff? I’d be happy to help.",
  },
  {
    slug: "bath-city-fc-set-piece-analysis",
    title: "Bath City FC Set-Piece Analysis",
    category: "Football",
    tags: ["Football", "Set pieces"],
    summary:
      "Senior football support combining real-time coding, set-piece review, and tactical reporting to sharpen scoring opportunities.",
    lede: "Senior football analysis support combining real-time coding, pre- and post-match review, and set-piece analysis to sharpen tactical detail and scoring opportunities.",
    image: "/assets/thumbnails/bath-city-opposition-report.jpg",
    facts: [
      ["Environment", "Bath City FC"],
      ["Role", "Real-time coding and match review"],
      ["Focus", "Set-piece and tactical analysis"],
      ["Impact", "Sharper scoring opportunities"],
    ],
    focus:
      "This work centres on structuring set-piece review in a way that makes tendencies easier to spot, easier to communicate, and easier for staff to use in a normal match week.",
    sections: [
      {
        title: "Delivered through RedZone Analysis",
        body: "Through RedZone Analysis, this work contributed to refining team tactics and set-piece strategies, helping increase the success rate of scoring opportunities for Bath City FC. This page draws on a real opposition report built ahead of a Bath City matchday, using footage of the upcoming opponent to break down their attacking and defensive set-piece patterns.",
      },
      {
        title: "Key contributions",
        bullets: [
          "Repeatable set-piece trend summaries",
          "Tagging logic that supports consistent weekly review",
          "Communication built around what coaches do next",
        ],
      },
      {
        title: "Report format",
        body: "Opposition reports are built to be read fast: club branding up front, then footage broken into attacking style, defensive shape, and set-piece routines so coaching staff can move straight from report to matchday plan.",
      },
    ],
    ctaTitle: "Open to football analysis and reporting work.",
    ctaBody:
      "Need structured set-piece review or opposition reports? I’m happy to talk.",
  },
  {
    slug: "cardiff-vikings-performance-and-ops",
    title: "Cardiff Vikings Performance and Ops",
    category: "Basketball",
    tags: ["Basketball", "In development"],
    summary:
      "Setting up performance support, coaching, and operations for a basketball programme that’s still in development.",
    lede: "A new basketball programme that isn’t up and running yet. I’m setting up its performance support, coaching, and operations ahead of launch.",
    image: "/assets/thumbnails/cardiffvikings.png",
    status: "In development",
    facts: [
      ["Environment", "Club basketball"],
      ["Focus", "Performance and operations"],
      ["Status", "In development"],
    ],
    focus:
      "Cardiff Vikings sits where analysis, coaching, and programme management overlap: building the structure, decision-making, and performance support a club needs from day one.",
    sections: [
      {
        title: "Status",
        body: "The programme isn’t running yet. Session review examples and case-study detail will follow once it launches.",
      },
      {
        title: "Key themes",
        bullets: [
          "Coaching and performance support",
          "Operational leadership and structure",
          "Communication across staff and players",
        ],
      },
    ],
    ctaTitle: "Open to analysis and programme support work.",
    ctaBody:
      "Building a programme and want performance support from day one? Let’s talk.",
  },
  {
    slug: "rfu-rugby-head-contact-tagging",
    title: "RFU Rugby Head Contact Tagging",
    category: "Research",
    tags: ["Research", "Rugby"],
    summary:
      "Coding and analysis support for the RFU’s 2024/25 head contact study, supporting player-welfare research in English rugby union.",
    lede: "Coding and analysis support for the RFU’s 2024/25 head contact study, capturing contact events to support player-welfare research in English rugby union.",
    image: "/assets/covers/rugby.svg",
    facts: [
      ["Environment", "RFU / English rugby union"],
      ["Focus", "Head contact event tagging"],
      ["Season", "2024/25"],
      ["Purpose", "Player-welfare research"],
    ],
    focus:
      "Contributed coding and analysis to the RFU’s 2024/25 head contact study, a research programme focused on capturing head contact events across English rugby union to support player-welfare research. The value comes from consistency, reliability, and clean organisation of event data.",
    sections: [
      {
        title: "What I contributed",
        bullets: [
          "Coding and analysis for the RFU’s 2024/25 head contact study",
          "Capturing head contact events consistently across English rugby union matches",
          "Clean, reliable event data for player-welfare research",
        ],
      },
    ],
    ctaTitle:
      "Available for tagging, review, and research-support analysis work.",
    ctaBody:
      "Need dependable event tagging for a research project? Get in touch.",
  },
  {
    slug: "team-gb-taekwondo-performance-insights",
    title: "Team GB Taekwondo Performance Insights",
    category: "Applied practice",
    tags: ["Applied", "Taekwondo"],
    summary:
      "Competition review and performance insight supporting Team GB Taekwondo’s Olympic-pathway preparation.",
    lede: "Performance analysis support for Team GB Taekwondo, helping turn competition review into sharper team strategy and individual athlete preparation on the road to the Olympics.",
    image: "/assets/covers/taekwondo.svg",
    facts: [
      ["Environment", "Team GB Taekwondo"],
      ["Focus", "Competition review and feedback"],
      ["Status", "Previous engagement"],
      ["Highlight", "Olympic-pathway preparation"],
    ],
    focus:
      "The emphasis here is on turning post-competition footage and observations into concise feedback that supports athlete review, coaching discussion, and clearer strategic preparation for elite competition.",
    sections: [
      {
        title: "What this work added",
        body: "This analysis supported both team-level strategy and individual preparation, helping staff and athletes move from footage to practical next steps more efficiently.",
      },
      {
        title: "Where it fits",
        bullets: [
          "Competition footage turned into concise, usable feedback",
          "Team-level strategy and individual athlete review supported together",
          "One of the Olympic-level environments listed on my CV",
        ],
      },
    ],
    ctaTitle: "Available for competition review and performance insight work.",
    ctaBody:
      "Need competition footage turned into review material athletes can use? Let’s talk.",
  },
  {
    slug: "cheltenham-town-fc-u18-analysis",
    title: "Cheltenham Town FC U18 Analysis",
    category: "Football",
    tags: ["Football", "Academy"],
    summary:
      "Dartfish-led post-match and set-piece analysis with interactive reporting for academy coaches and players.",
    lede: "Academy-focused post-match and set-piece analysis support for Cheltenham Town U18s, built around clear reporting and practical communication back to coaches.",
    image: "/assets/covers/football.svg",
    facts: [
      ["Environment", "Cheltenham Town U18s"],
      ["Toolkit", "Dartfish"],
      ["Output", "Interactive reports"],
      ["Impact", "Reduced goal concession rate"],
      ["Period", "Sep – Nov 2023"],
      ["Role", "Led post-match and set-piece analysis"],
    ],
    focus:
      "This work was built around giving academy coaches more granular insight into player performance, team dynamics, and set-piece detail, while keeping the output structured enough to be useful immediately.",
    sections: [
      {
        title: "What the work supported",
        body: "Interactive reports highlighted important metrics and trends to support decisions on player rotations, match strategy, and defensive improvements. A key outcome from this work was identifying and addressing set-piece vulnerabilities, which contributed to stronger defensive resilience.",
      },
      {
        title: "What I delivered",
        bullets: [
          "Post-match and set-piece analysis, led from start to finish in Dartfish",
          "Interactive reports that put the key metrics and trends in front of coaches",
          "Defensive vulnerabilities identified and addressed, which helped reduce goals conceded",
        ],
      },
    ],
    ctaTitle: "Available for youth development and academy analysis projects.",
    ctaBody:
      "Need structured review or opposition prep for an academy squad? Get in touch.",
  },
  {
    slug: "cricket-video-analysis",
    title: "Cricket Video Analysis",
    category: "Applied practice",
    tags: ["Applied", "Cricket"],
    summary:
      "Structured video review that turns cricket footage into clear breakdowns.",
    lede: "Structured video review that turns cricket footage into clear breakdowns for coaches and players.",
    image: "/assets/covers/cricket.svg",
    facts: [
      ["Environment", "Cricket performance"],
      ["Focus", "Review and breakdown"],
      ["Context", "One of ten sports I work across"],
    ],
    focus:
      "Footage is coded and organised so staff and players can find key moments quickly, with breakdowns built around what they need to discuss in review.",
    sections: [
      {
        title: "How I approach video review",
        bullets: [
          "Real-time coding and post-match analysis",
          "Reliable video and data workflows that staff can trust",
          "Interactive reports and visual presentations for coaches and players",
        ],
      },
      {
        title: "Tools I use across my video work",
        body: "Advanced: Hudl, Hudl Studio, Sportscode, Coach Paint, Wyscout and Angles. Proficient: Nacsport, Dartfish, Gamebreaker and Klipdraw.",
      },
    ],
    ctaTitle:
      "Open to video-based analysis projects across cricket and other sports.",
    ctaBody:
      "Need footage turned into review material players will use? Let’s talk.",
  },
  {
    slug: "netball-performance-review",
    title: "Netball Performance Review",
    category: "Applied practice",
    tags: ["Applied", "Netball"],
    summary:
      "Match review and feedback that makes post-match discussion clearer.",
    lede: "Match review and feedback support that makes post-match discussion clearer for staff and players.",
    image: "/assets/covers/netball.svg",
    facts: [
      ["Environment", "Netball performance"],
      ["Focus", "Review and feedback"],
      ["Context", "Part of my university-sport work"],
    ],
    focus:
      "Clips, trends, and summaries organised so staff and players get more out of every post-match discussion.",
    sections: [
      {
        title: "Where it sits",
        body: "I currently provide analysis support across the University of Nottingham’s netball, basketball, volleyball and rugby programmes. Netball is one of ten sports I work across.",
      },
      {
        title: "How I approach match review",
        bullets: [
          "Real-time coding and post-match analysis",
          "Interactive reports and visual presentations for coaches and athletes",
          "Clips and trends organised around the discussion staff want to have",
        ],
      },
    ],
    ctaTitle: "Open to applied review and reporting work across team sports.",
    ctaBody:
      "Want post-match review your players will actually use? Get in touch.",
  },
  {
    slug: "university-womens-basketball-coaching",
    title: "University Women’s Basketball Coaching",
    category: "Basketball",
    tags: ["Basketball", "Coaching"],
    summary:
      "Head coaching and video-supported player development across Cardiff University Women’s BUCS 2s and 3s.",
    lede: "Head coaching and video-supported player development across Cardiff University Women’s BUCS 2s and 3s.",
    image: "/assets/covers/basketball.svg",
    facts: [
      ["Environment", "Cardiff University Women’s BUCS"],
      ["Role", "Head coach"],
      ["Focus", "Skill development and game strategy"],
      ["Impact", "Improved team cohesion"],
      ["Status", "Current"],
      ["Level", "BUCS 2s and 3s"],
    ],
    focus:
      "This work is framed around helping a university programme connect coaching priorities with structured review, technical development, and supportive communication.",
    sections: [
      {
        title: "What the role involves",
        body: "The role includes tactical and technical training sessions, game strategy, and video analysis to help players better understand team dynamics and improve individual performance.",
      },
      {
        title: "Basketball across my work",
        bullets: [
          "Head coach of Cardiff University Women’s BUCS 2s and 3s",
          "Analyst lead at Cardiff Archers, where I directed analysts and improved scoring consistency by 15%",
          "Supported BUCS men’s basketball to a divisional championship, with a 20% increase in win rate through analytics-driven coaching",
          "Performance analysis and coding support for British Wheelchair Basketball",
          "Building Cardiff Vikings, a programme still in development",
        ],
      },
    ],
    ctaTitle: "Open to coaching and analysis work in basketball.",
    ctaBody:
      "Need analysis that works inside a coaching set-up? I’d be glad to talk.",
  },
]

export const FILTERS = [
  "All",
  "Football",
  "Basketball",
  "Research",
  "Applied practice",
] as const

export const ABOUT_PILLARS = [
  [
    "Range",
    "Comfort across team and individual sports",
    "Football, squash, basketball, wheelchair basketball, taekwondo, hockey, rugby, cricket, netball, and volleyball each need a different lens. I enjoy switching between them.",
  ],
  [
    "Communication",
    "Analysis built for coaches, not just analysts",
    "The best output is not the most complicated one. It is the one that helps staff understand a problem quickly and act with confidence.",
  ],
  [
    "Research",
    "Evidence-led thinking that improves practice",
    "Research matters most when it improves practice. I try to keep that connection visible in everything from reporting to long-form project work.",
  ],
]

export const STRENGTHS = [
  "Reporting that keeps coaches focused on the clearest next action",
  "Reliable coding and tagging workflows under live and post-match pressure",
  "Player and team profiling that links evidence to tactical decisions",
  "Comfort adapting analytical frameworks across team and individual sports",
]

export const TOOLS = {
  Advanced: [
    "Hudl",
    "Hudl Studio",
    "Sportscode",
    "Coach Paint",
    "Wyscout",
    "Angles",
    "Excel",
    "PowerPoint",
    "Keynote",
  ],
  Proficient: ["Nacsport", "Dartfish", "Gamebreaker", "Klipdraw"],
  Familiar: ["Tableau", "Power BI"],
}

export const EXPERIENCE: { when: string; title: string; body: string }[] = [
  {
    when: "Aug 2023 – present",
    title: "RedZone Analysis, Bath",
    body: "Real-time coding and pre- and post-match analysis for PSA Squash and Bath City FC, strategic insight for Liverpool FC U15/U16 around zone penetration and attacking efficiency, and in-house quality-checking and data-collection tools.",
  },
  {
    when: "Current",
    title: "UEFA technical observer support",
    body: "Shots coding and analysis support for UEFA technical observers across all stages of the men’s and women’s Champions League.",
  },
  {
    when: "Current",
    title: "British Wheelchair Basketball",
    body: "Performance analysis and coding support for British Wheelchair Basketball.",
  },
  {
    when: "Current",
    title: "University of Nottingham",
    body: "Analysis support across the university’s netball, basketball, volleyball, and rugby programmes.",
  },
  {
    when: "Current",
    title: "Cardiff University Women’s basketball",
    body: "Head coach of the BUCS 2s and 3s, using video review to support player development and game strategy.",
  },
  {
    when: "2025–26",
    title: "England men’s national team",
    body: "Communication analysis for England’s men’s senior team with the FA, supporting preparation for and coverage of the World Cup.",
  },
  {
    when: "2025–26",
    title: "AFCON and WAFCON",
    body: "Technical analysis support for teams at the Africa Cup of Nations and the Women’s Africa Cup of Nations.",
  },
  {
    when: "2024/25 season",
    title: "RFU head contact study",
    body: "Contributed coding and analysis to the RFU’s 2024/25 head contact study, capturing contact events to support player-welfare research in English rugby union.",
  },
  {
    when: "Sep – Nov 2023",
    title: "Cheltenham Town U18s",
    body: "Led post-match and set-piece analysis with Dartfish, created interactive reports, and helped reduce goals conceded by identifying defensive vulnerabilities.",
  },
  {
    when: "Previously",
    title: "Team GB Taekwondo",
    body: "Supported Olympic-pathway preparation through performance analysis, contributing to team strategy and individual athlete review.",
  },
  {
    when: "Previously",
    title: "Hockey Wales Girls U18/U16",
    body: "Produced analysis reports with Nacsport and Klipdraw, developed Gamebreaker proficiency, and supported coaching discussion with clear performance feedback.",
  },
  {
    when: "Previously",
    title: "Cardiff Archers and BUCS basketball",
    body: "Directed analysts, improved scoring consistency by 15%, and supported a divisional championship with a 20% increase in win rate through analytics-driven coaching.",
  },
]
