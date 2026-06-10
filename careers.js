const CAREERS = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "tech",
    icon: "DA",
    color: "#315f9e",
    summary: "Turns raw data into dashboards, insights, and business decisions.",
    tags: ["SQL", "Dashboards", "Business"],
    interests: ["technology", "business", "research"],
    environment: ["hybrid", "remote", "office"],
    weights: { analytical: 5, creative: 2, communication: 3, technical: 4, leadership: 2 },
    roadmap: [
      "Practice spreadsheet analysis, SQL joins, and data cleaning.",
      "Build dashboards with charts, filters, and written insights.",
      "Publish 2 case studies using public datasets.",
      "Apply for analyst internships, junior BI, or operations analyst roles."
    ]
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    category: "creative",
    icon: "UX",
    color: "#d86f50",
    summary: "Designs usable digital experiences through research, wireframes, and testing.",
    tags: ["Research", "Figma", "Product"],
    interests: ["design", "psychology", "technology"],
    environment: ["hybrid", "remote", "office"],
    weights: { analytical: 3, creative: 5, communication: 4, technical: 2, leadership: 2 },
    roadmap: [
      "Learn user interviews, personas, journeys, and usability testing.",
      "Create 3 polished Figma case studies with before-and-after rationale.",
      "Practice accessibility, design systems, and product thinking.",
      "Apply for UX internships, product design trainee, or design analyst roles."
    ]
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "tech",
    icon: "SE",
    color: "#147d78",
    summary: "Builds reliable applications, APIs, and user-facing product features.",
    tags: ["JavaScript", "APIs", "Systems"],
    interests: ["technology", "problem solving", "building"],
    environment: ["remote", "hybrid", "office"],
    weights: { analytical: 4, creative: 3, communication: 2, technical: 5, leadership: 2 },
    roadmap: [
      "Master one language, Git, debugging, and core data structures.",
      "Build full-stack projects with authentication, persistence, and tests.",
      "Practice coding interviews and explain tradeoffs in project READMEs.",
      "Apply for software intern, frontend, backend, or QA automation roles."
    ]
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "business",
    icon: "PM",
    color: "#b5841c",
    summary: "Defines product strategy, prioritizes features, and coordinates teams.",
    tags: ["Strategy", "Roadmaps", "Users"],
    interests: ["business", "psychology", "technology"],
    environment: ["hybrid", "office", "remote"],
    weights: { analytical: 4, creative: 3, communication: 5, technical: 2, leadership: 5 },
    roadmap: [
      "Study product discovery, metrics, prioritization, and market research.",
      "Write PRDs and teardown reports for apps you already use.",
      "Lead a small project and document decisions, scope, and outcomes.",
      "Apply for APM, business analyst, product analyst, or founder's office roles."
    ]
  },
  {
    id: "digital-marketer",
    title: "Digital Marketer",
    category: "business",
    icon: "DM",
    color: "#7a5aa6",
    summary: "Grows audiences and revenue through content, campaigns, SEO, and analytics.",
    tags: ["SEO", "Content", "Growth"],
    interests: ["business", "writing", "design"],
    environment: ["remote", "hybrid", "office"],
    weights: { analytical: 3, creative: 4, communication: 5, technical: 2, leadership: 3 },
    roadmap: [
      "Learn SEO, campaign funnels, copywriting, and marketing analytics.",
      "Run a small campaign for a real or mock brand and track results.",
      "Create a portfolio with ad copy, landing pages, and performance notes.",
      "Apply for growth, social media, SEO, or performance marketing roles."
    ]
  },
  {
    id: "career-counselor",
    title: "Career Counselor",
    category: "business",
    icon: "CC",
    color: "#4d7c48",
    summary: "Helps people choose roles, prepare applications, and make career transitions.",
    tags: ["Coaching", "Research", "People"],
    interests: ["psychology", "education", "research"],
    environment: ["office", "hybrid", "field"],
    weights: { analytical: 3, creative: 2, communication: 5, technical: 1, leadership: 4 },
    roadmap: [
      "Study counseling basics, labor market research, and resume strategy.",
      "Create sample career plans for different student profiles.",
      "Practice mock counseling sessions and feedback conversations.",
      "Apply for student success, placement coordinator, or career services roles."
    ]
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "tech",
    icon: "CS",
    color: "#263f55",
    summary: "Protects systems by monitoring threats, investigating incidents, and improving controls.",
    tags: ["Security", "Networks", "Risk"],
    interests: ["technology", "problem solving", "research"],
    environment: ["office", "hybrid", "remote"],
    weights: { analytical: 5, creative: 2, communication: 3, technical: 5, leadership: 2 },
    roadmap: [
      "Learn networking, Linux, security fundamentals, and threat models.",
      "Practice labs for logs, alerts, incident reports, and basic hardening.",
      "Document security walkthroughs and risk assessments in a portfolio.",
      "Apply for SOC analyst, IT security intern, or risk analyst roles."
    ]
  },
  {
    id: "content-strategist",
    title: "Content Strategist",
    category: "creative",
    icon: "CS",
    color: "#9b4f64",
    summary: "Plans useful content that supports brand voice, user needs, and business goals.",
    tags: ["Writing", "Research", "Brand"],
    interests: ["writing", "design", "business"],
    environment: ["remote", "hybrid", "office"],
    weights: { analytical: 3, creative: 5, communication: 5, technical: 1, leadership: 3 },
    roadmap: [
      "Study audience research, editorial calendars, and conversion copy.",
      "Create content briefs, landing copy, and article samples for a niche.",
      "Measure content performance and revise based on user behavior.",
      "Apply for content intern, copywriter, social strategist, or brand roles."
    ]
  }
];

const INTERESTS = ["technology", "business", "design", "psychology", "writing", "research", "education", "building", "problem solving"];
const SKILLS = ["analytical", "creative", "communication", "technical", "leadership"];
