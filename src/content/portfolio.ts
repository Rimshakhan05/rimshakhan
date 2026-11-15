export const contact = {
  email: "rimsha05khan@gmail.com",
  linkedin: "https://www.linkedin.com/in/rimsha-khan-/",
  location: "Paris, France",
};

export type Pop = "pink" | "blue" | "yellow" | "red";

export const featuredRole = {
  client: "Renault",
  agency: "Publicis Conseil",
  role: "Assistant Cheffe de Publicité",
  period: "Current",
  location: "Paris",
  pop: "yellow" as Pop,
  overview:
    "Managing multi-channel global campaigns and driving strategic communication touchpoints for major automotive ranges.",
  stats: [
    { value: "3+", label: "International 360° campaign toolkits", pop: "pink" as Pop },
    { value: "4+", label: "Cross-functional teams coordinated", pop: "blue" as Pop },
    { value: "2027", label: "Car of the Year campaign", pop: "yellow" as Pop },
    { value: "3", label: "Competitive benchmark presentations", pop: "red" as Pop },
  ],
  missions: [
    "Managed 3+ international 360° campaign toolkits for Renault's new Twingo and LCV ranges from briefing to final delivery.",
    "Coordinated 4+ cross-functional teams (Creative, Digital, CRM, and internal stakeholders) to seamlessly develop integrated campaign assets.",
    "Contributed to the Car of the Year 2027 campaign, supporting Renault Twingo's finalist nomination through communication asset development.",
    "Delivered 3 competitive benchmarking presentations, analyzing automotive and cross-industry trends to inform brand communications.",
    "Supported multiple Dacia campaigns, coordinating asset development and client-facing toolkit delivery.",
    "Coordinated POSM asset development to ensure consistent brand communication across retail touchpoints.",
  ],
};

export const workIndex: {
  client: string;
  org: string;
  role: string;
  period: string;
  place: string;
  pop: Pop;
  points: string[];
}[] = [
  {
    client: "Nestlé Europe & Global Zones",
    org: "Publicis Conseil",
    role: "Assistant Account Executive",
    period: "2025 — 2026",
    place: "Paris",
    pop: "blue",
    points: [
      "Led coordination of 3+ international 360° campaign toolkits across 5+ cross-functional teams, from briefing to launch.",
      "Managed communications for 20+ markets on Nestlé campaigns, ensuring brand consistency and on-time delivery.",
      "Delivered 5+ consumer insights and competitive analyses to inform brand positioning.",
      "Analyzed 2 A/B testing phases, driving data-led optimizations to improve ROI.",
      "Consolidated 25+ market projects into Asana, giving global stakeholders full visibility.",
    ],
  },
  {
    client: "Women's Forum",
    org: "Volunteer — Key Support Planner",
    role: "Global summit logistics & content",
    period: "2025",
    place: "Paris",
    pop: "pink",
    points: [
      "Coordinated logistics, communications and schedules for VIP partners and international delegates across The Ritz Paris and Petit Palais.",
      "Produced photo and short-form video content for social and internal channels.",
      "Managed VVIP speaker schedules and movements in a high-pressure luxury environment.",
    ],
  },
  {
    client: "Ketto",
    org: "Ketto",
    role: "PR & Communications Intern",
    period: "2022 — 2023",
    place: "Mumbai",
    pop: "yellow",
    points: [
      "Executed targeted media outreach to 50+ journalists, from prospecting to coverage tracking.",
      "Produced 50+ LinkedIn posts and 12 brand case studies.",
      "Supported 3 fundraising events across communications, logistics and reporting.",
    ],
  },
  {
    client: "Nestlé Asia",
    org: "Burson, WPP Group",
    role: "Assistant Account Executive",
    period: "2022",
    place: "Gurugram",
    pop: "red",
    points: [
      "Monitored 70+ daily media mentions for Nestlé across digital and print.",
      "Delivered 60+ Excel reports on coverage and sentiment.",
      "Created 10+ client-ready decks on media performance and market trends.",
    ],
  },
];

export const education = [
  {
    degree: "MBA - International Communication (Luxury & Brand Management) - Alternance Track",
    school: "ISCOM",
    place: "Paris, France",
    period: "September 2026 – September 2027",
  },
  {
    degree: "MSc Arts and Creative Industries Management (Master 1 & 2)",
    school: "KEDGE Business School",
    place: "Paris, France",
    period: "Since September 2023",
  },
  {
    degree: "Bachelors of Arts in Multimedia and Mass Communications",
    school: "Mithibai College of Arts and Commerce",
    place: "Mumbai, MH, India",
    period: "September 2020 – April 2023",
  },
];

export const tools = [
  "Asana",
  "Trello",
  "Notion",
  "Kantar",
  "Google Analytics",
  "Photoshop",
  "InDesign",
  "Illustrator",
  "Microsoft Office",
];

export const competencies = [
  "Consumer Insights",
  "Project Management",
  "360° Campaign Execution",
  "Brand Strategy & Positioning",
  "CRM Management",
  "Market & Competitor Analysis",
];

export const languages: { name: string; level: string; pct: number; pop: Pop }[] = [
  { name: "English", level: "Native", pct: 100, pop: "pink" },
  { name: "Hindi", level: "Native", pct: 100, pop: "red" },
  { name: "French", level: "DELF B2", pct: 70, pop: "blue" },
  { name: "Japanese", level: "JLPT 100/180", pct: 56, pop: "yellow" },
];

export const popBg: Record<Pop, string> = {
  pink: "bg-pop-pink",
  blue: "bg-pop-blue",
  yellow: "bg-pop-yellow",
  red: "bg-pop-red",
};

export const popText: Record<Pop, string> = {
  pink: "text-pop-pink",
  blue: "text-pop-blue",
  yellow: "text-pop-yellow",
  red: "text-pop-red",
};
