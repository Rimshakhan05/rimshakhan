import nescafeCampaign from "@/assets/nescafe_gold_campaign.png.asset.json";
import womensForumPhoto from "@/assets/womens_forum_global_meeting.png.asset.json";
import vivaTechPhoto from "@/assets/vivatech_volunteer_captain.png.asset.json";
import nescafeVideo from "@/assets/nescafe_video.jpg.asset.json";
import renaultVideo from "@/assets/renault_video.jpg.asset.json";
import nescafeFilm from "@/assets/nescafe_gold_campaign.mp4.asset.json";
import renaultFilm from "@/assets/renault_twingo_campaign.mp4.asset.json";

export const contact = {
  email: "rimsha05khan@gmail.com",
  linkedin: "https://www.linkedin.com/in/rimsha-khan-/",
  cv: "/Rimsha_Khan_CV.pdf",
  resumeLabel: "Resume",
  resumeDownloadLabel: "Download CV",
  location: "Paris, France",
  /** Oversized stacked statement; each line ends in a coloured full stop. */
  statement: [
    { text: "Bring the brief", pop: "yellow" },
    { text: "I’ll bring the strategy", pop: "red" },
  ] as { text: string; pop: Pop }[],
};

/** Accent colours. Blue is intentionally excluded: the identity is black, white and signature red. */
export type Pop = "pink" | "yellow" | "red";

/** Hero intro: "Hello" in the four languages Rimsha speaks, in order. */
export const heroGreetings = [
  { lang: "ja", text: "こんにちは", label: "01 — 日本語", font: "ja" },
  { lang: "fr", text: "Bonjour", label: "02 — Français", font: "fr" },
  { lang: "en", text: "Hello", label: "03 — English", font: "en" },
  { lang: "hi", text: "नमस्ते", label: "04 — हिन्दी", font: "hi" },
] as const;

export const heroTaglines = [
  "Featuring",
  "The moments",
  "When my brain is braining",
] as const;

export const featuredRole = {
  client: "Renault",
  agency: "Publicis Conseil",
  role: "Assistant Cheffe de Publicité",
  period: "Current",
  location: "Paris",
  pop: "yellow" as Pop,
  figure: {
    index: "FIG 01 — RENAULT",
    meta: "Twingo · COTY 2027",
    caption: "Twingo — Car of the Year 2027 finalist",
  },
  overview:
    "Managing multi-channel global campaigns and driving strategic communication touchpoints for major automotive ranges.",
  stats: [
    { value: "3+", label: "International 360° campaign toolkits", pop: "pink" as Pop },
    { value: "4+", label: "Cross-functional teams coordinated", pop: "red" as Pop },
    { value: "2027", label: "Car of the Year campaign", pop: "yellow" as Pop },
    { value: "3", label: "Competitive benchmark presentations", pop: "pink" as Pop },
  ],
  missions: [
    {
      title: "360° Toolkits",
      text: "Managed 3+ international 360° campaign toolkits for the new Twingo and LCV ranges, from briefing to final delivery.",
    },
    {
      title: "Cross-Functional Leadership",
      text: "Coordinated 4+ cross-functional teams (Creative, Digital, CRM) to deliver integrated campaign assets.",
    },
    {
      title: "Car of the Year 2027",
      text: "Contributed to the Car of the Year 2027 campaign, supporting Renault Twingo's finalist nomination asset development.",
    },
    {
      title: "Competitive Benchmarking",
      text: "Delivered 3 strategic benchmarking presentations analyzing automotive and cross-industry trends.",
    },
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
  media?: {
    /** Editorial index caption shown above the photo, e.g. "FIG 02 — NESCAFÉ". */
    fig: string;
    src: string;
    alt: string;
    caption: string;
    label: string;
    orientation: "landscape" | "portrait";
  };
}[] = [
  {
    client: "Nestlé Europe & Global Zones",
    org: "Publicis Conseil",
    role: "Assistant Account Executive",
    period: "2025 — 2026",
    place: "Paris",
    pop: "red",
    points: [
      "Led coordination of 3+ international 360° campaign toolkits across 5+ cross-functional teams, from briefing to launch.",
      "Managed communications for 20+ markets on Nestlé campaigns, ensuring brand consistency and on-time delivery.",
      "Delivered 5+ consumer insights and competitive analyses to inform brand positioning.",
      "Analyzed 2 A/B testing phases, driving data-led optimizations to improve ROI.",
      "Consolidated 25+ market projects into Asana, giving global stakeholders full visibility.",
    ],
    media: {
      fig: "FIG 02 — NESCAFÉ",
      src: nescafeCampaign.url,
      alt: "Nescafé Gold campaign film still — a woman climbing a giant Nescafé Gold jar in a sunlit kitchen",
      caption: "Nescafé Gold — European campaign",
      label: "NESCAFÉ GOLD",
      orientation: "landscape",
    },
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
    media: {
      fig: "FIG 03 — PARIS",
      src: womensForumPhoto.url,
      alt: "Rimsha on site at the Women's Forum Global Meeting 2025, in front of the “Courage — Bold Moves for a Better World” backdrop",
      caption: "Women's Forum Global Meeting 2025 — Paris",
      label: "GLOBAL MEETING 2025",
      orientation: "portrait",
    },
  },
  {
    client: "VivaTech",
    org: "VivaTech",
    role: "Volunteer Captain",
    period: "Jun 2026 · 1 mo",
    place: "Science and Technology",
    pop: "yellow",
    points: [
      "Led and coordinated a team of volunteers during Europe's leading technology and startup event, ensuring smooth execution of daily operations.",
      "Managed volunteer assignments, schedules, and on-site logistics across event activities.",
      "Served as a key point of contact between event organizers, staff, and volunteers to maintain effective communication and problem resolution.",
      "Assisted in crowd management, attendee support, and operational coordination for high-profile speakers, exhibitors, and guests.",
      "Facilitated a positive experience for thousands of attendees by ensuring efficient event flow and volunteer engagement.",
    ],
    media: {
      fig: "FIG 04 — VIVATECH",
      src: vivaTechPhoto.url,
      alt: "Rimsha volunteering at VivaTech, holding the giant yellow VivaTech foam finger and a “Download our app” sign",
      caption: "VivaTech — Volunteer Captain",
      label: "VIVATECH 2026",
      orientation: "portrait",
    },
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

export type VisualProject = {
  id: string;
  title: string;
  client: string;
  org: string;
  role: string;
  period: string;
  place: string;
  preview: string;
  alt: string;
  videoId?: string;
  videoSrc?: string;
  editorial?: boolean;
  overview?: string;
  missions: { title?: string; text: string }[];
  campaign?: { src: string; caption: string };
};

const nestleEurope = workIndex.find((item) => item.client === "Nestlé Europe & Global Zones");
const womensForum = workIndex.find((item) => item.client === "Women's Forum");
const vivaTech = workIndex.find((item) => item.client === "VivaTech");
export const visualProjects: VisualProject[] = [
  ...(nestleEurope ? [{
    id: "nescafe", title: "Nescafé Gold", client: nestleEurope.client,
    org: nestleEurope.org, role: nestleEurope.role, period: nestleEurope.period, place: nestleEurope.place,
    preview: nescafeVideo.url, alt: "Nescafé Gold campaign video", videoId: "qClSSSAgbNM", videoSrc: nescafeFilm.url,
    missions: nestleEurope.points.map((text) => ({ text })),
    campaign: { src: nescafeCampaign.url, caption: "Nescafé Gold — European campaign" },
  }] : []),
  {
    id: "renault", title: featuredRole.client, client: featuredRole.agency,
    org: featuredRole.agency, role: featuredRole.role, period: featuredRole.period, place: featuredRole.location,
    preview: renaultVideo.url, alt: "Renault campaign video", videoId: "HCYpmvGe4PU", videoSrc: renaultFilm.url,
    overview: featuredRole.overview, missions: featuredRole.missions,
  },
  ...(womensForum ? [{
    id: "womens-forum", title: womensForum.client, client: "Global Meeting 2025",
    org: womensForum.org, role: womensForum.role, period: womensForum.period, place: womensForum.place,
    preview: womensForumPhoto.url, alt: womensForum.media?.alt ?? womensForum.client,
    missions: womensForum.points.map((text) => ({ text })),
  }] : []),
  ...(vivaTech ? [{
    id: "vivatech", title: vivaTech.client, client: "Paris",
    org: vivaTech.org, role: vivaTech.role, period: vivaTech.period, place: vivaTech.place,
    preview: vivaTechPhoto.url, alt: vivaTech.media?.alt ?? vivaTech.client,
    missions: vivaTech.points.map((text) => ({ text })),
  }] : []),
];

/** One canonical sequence for the scroll deck and its detail panels. */
export const stackedProjects: VisualProject[] = [
  ...["renault", "nescafe", "womens-forum", "vivatech"].flatMap((id) => {
    const project = visualProjects.find((item) => item.id === id);
    return project ? [project] : [];
  }),
  ...["Ketto", "Nestlé Asia"].flatMap((client) => {
    const item = workIndex.find((entry) => entry.client === client);
    return item ? [{
      id: client === "Ketto" ? "ketto" : "nestle-asia",
      title: item.client, client: item.client, org: item.org, role: item.role,
      period: item.period, place: item.place, preview: "", alt: "", editorial: true,
      missions: item.points.map((text) => ({ text })),
    }] : [];
  }),
];

export const projectCopy = { back: "Back to Selected Work", close: "Close", missions: "Execution & deliverables", challenge: "The challenge", approach: "Strategic approach", previous: "Previous", next: "Next project", watch: "Watch on YouTube" };

/** Case-study summaries use only the documented responsibilities and outcomes above. */
export const projectCaseStudies: Record<string, { challenge: string; approach: string }> = {
  renault: { challenge: "Deliver consistent international communications for new Twingo and LCV ranges across multiple campaign channels.", approach: "Connect the brief to final delivery through coordinated Creative, Digital and CRM teams, supported by automotive and cross-industry benchmarking." },
  nescafe: { challenge: "Keep Nestlé campaign communications consistent and on time across more than 20 markets.", approach: "Coordinate international 360° toolkits, use consumer insights and competitive analysis to inform positioning, and turn A/B testing into data-led optimizations." },
  "womens-forum": { challenge: "Support a global summit with international delegates, VIP partners and VVIP speakers across two Paris venues.", approach: "Coordinate schedules, communications and on-site logistics while capturing photo and short-form video content for social and internal channels." },
  vivatech: { challenge: "Keep daily operations and the attendee experience running smoothly at Europe’s leading technology and startup event.", approach: "Lead volunteer assignments and schedules, connect organizers with on-site teams, and support crowd flow and high-profile guests." },
  ketto: { challenge: "Support fundraising communications, media relations and brand storytelling across Ketto’s channels and events.", approach: "Combine targeted journalist outreach with LinkedIn content and brand case studies, alongside event logistics and reporting." },
  "nestle-asia": { challenge: "Give Nestlé clear visibility into daily media coverage, sentiment and market trends.", approach: "Turn digital and print monitoring into structured coverage reports and client-ready presentations at Burson, WPP Group." },
};

export const workRailCopy = { discover: "Click to open", previous: "Previous project", next: "Next project" };
export const projectTags: Record<string, string[]> = {
  renault: ["strategy", "campaign"],
  nescafe: ["campaign", "insights"],
  "womens-forum": ["luxury", "events"],
  vivatech: ["technology", "leadership"],
  ketto: ["PR", "fundraising"],
  "nestle-asia": ["insights", "communication"],
};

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
    period: "September 2023 – April 2025",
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
  { name: "Hindi", level: "Native", pct: 100, pop: "yellow" },
  { name: "French", level: "DELF B2", pct: 70, pop: "red" },
  { name: "Japanese", level: "JLPT 100/180", pct: 56, pop: "red" },
];

export const popBg: Record<Pop, string> = {
  pink: "bg-pop-pink",
  yellow: "bg-pop-yellow",
  red: "bg-pop-red",
};

export const popText: Record<Pop, string> = {
  pink: "text-pop-pink",
  yellow: "text-pop-yellow",
  red: "text-pop-red",
};

export const beyondTheBrief = {
  figures: {
    newspaper: { index: "FIG 01 — JAPAN", meta: "Fukuchiyama Seibi H.S." },
    hulaHoop: { index: "FIG 02 — 2012", meta: "India Book of Records" },
  },
  tableTennis: [
    "I have pursued competitive table tennis for nine years, representing my school, city, and country. Awarded a prestigious Japanese Government Scholarship, I spent a year in Japan studying, training, and competing alongside elite players. My journey culminated in a bronze medal at a Japanese championship.",
    "Beyond sport, this journey shaped the way I approach my professional life today, instilling in me the discipline, resilience, adaptability and cross-cultural mindset to thrive in international environments and perform under pressure.",
  ],
  hulaHoop:
    "Ten hours. One hula hoop. Countless moments of wanting to stop. Breaking an India Book of Records title in 2012 taught me an early lesson in endurance. Today, the same persistence helps me navigate long creative processes, complex campaigns, and ambitious goals.",
};

export const storyCopy = {
  back: "Back to Beyond the Brief",
  japan: { title: "Elite table tennis", stat: "1 YR", levels: "3 LEVELS", detail: "School, City, Country" },
  record: { title: "India Book of Records · 2012", stat: "10h" },
  flip: {
    kicker: "Beyond the brief",
    title: "A little more of me",
    front: "Click / Tap to flip ↻",
    back: "Flip back ↺",
    japan: "01 · Table Tennis — Japan",
    hula: "02 · Hula Hoop — India Book of Records",
    japanStats: ["1 YR in Japan", "Bronze medal", "3 levels: School · City · Country"],
    hulaStats: ["10 hours continuous", "India Book of Records · 2012"],
  },
};

export type CapabilityIcon = "target" | "orbit" | "nodes" | "eye" | "diamond" | "radar";
export const capabilityHeading = ["This is", "my thing"];
export const capabilities: { first: string; second: string; icon: CapabilityIcon }[] = [
  { first: "Brand", second: "Strategy", icon: "target" },
  { first: "360°", second: "Campaigns", icon: "orbit" },
  { first: "Account", second: "Coordination", icon: "nodes" },
  { first: "Creative", second: "Direction", icon: "eye" },
  { first: "Luxury", second: "Branding", icon: "diamond" },
  { first: "Market", second: "Benchmarking", icon: "radar" },
];
