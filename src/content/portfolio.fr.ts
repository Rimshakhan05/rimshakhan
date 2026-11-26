import * as en from "./portfolio";
import type { VisualProject } from "./portfolio";

/** Natural Parisian French copy; brand and tool names stay untouched. */
export const contact = {
  ...en.contact,
  resumeLabel: "CV",
  resumeDownloadLabel: "Télécharger le CV",
  statement: [
    { text: "Apportez le brief", pop: "yellow" },
    { text: "J’apporte la stratégie", pop: "red" },
  ] as typeof en.contact.statement,
};

export const heroTaglines = ["À l’affiche", "Les moments", "Quand mon cerveau carbure"] as const;

export const education = [
  { degree: "MBA Communication Internationale (Luxe & Brand Management) — Alternance", school: "ISCOM", place: "Paris, France", period: "Sept. 2026 – Sept. 2027" },
  { degree: "MSc Management des Industries Culturelles et Créatives (Master 1 & 2)", school: "KEDGE Business School", place: "Paris, France", period: "Sept. 2023 – Avril 2025" },
  { degree: "Licence en Multimédia et Communication de Masse", school: "Mithibai College of Arts and Commerce", place: "Mumbai, Inde", period: "Sept. 2020 – Avril 2023" },
];

const projectFr: Record<string, Partial<VisualProject>> = {
  renault: {
    role: "Assistante Cheffe de Publicité", period: "En poste",
    overview: "Pilotage de campagnes mondiales multicanales et des points de contact stratégiques pour les grandes gammes automobiles.",
    missions: [
      { title: "Toolkits 360°", text: "Gestion de plus de 3 toolkits de campagne 360° internationaux pour la nouvelle Twingo et les gammes VUL, du brief à la livraison finale." },
      { title: "Coordination transverse", text: "Coordination de plus de 4 équipes transverses (Création, Digital, CRM) pour livrer des contenus de campagne intégrés." },
      { title: "Voiture de l’Année 2027", text: "Contribution à la campagne Car of the Year 2027, en soutien au développement des contenus de Renault Twingo, finaliste." },
      { title: "Benchmark concurrentiel", text: "Réalisation de 3 présentations de benchmark stratégique sur les tendances automobiles et intersectorielles." },
    ],
  },
  nescafe: {
    role: "Assistante Chargée de Clientèle",
    missions: [
      { text: "Coordination de plus de 3 toolkits de campagne 360° internationaux avec plus de 5 équipes transverses, du brief au lancement." },
      { text: "Gestion de la communication pour plus de 20 marchés sur les campagnes Nestlé, en garantissant cohérence de marque et respect des délais." },
      { text: "Production de plus de 5 insights consommateurs et analyses concurrentielles pour nourrir le positionnement de marque." },
      { text: "Analyse de 2 phases d’A/B testing, menant à des optimisations data-driven pour améliorer le ROI." },
      { text: "Centralisation de plus de 25 projets marchés dans Asana, offrant une visibilité totale aux parties prenantes mondiales." },
    ],
  },
  "womens-forum": {
    org: "Bénévole — Key Support Planner", role: "Logistique & contenus d’un sommet mondial",
    missions: [
      { text: "Coordination de la logistique, de la communication et des plannings des partenaires VIP et délégués internationaux au Ritz Paris et au Petit Palais." },
      { text: "Production de photos et de vidéos courtes pour les réseaux sociaux et les canaux internes." },
      { text: "Gestion des plannings et déplacements des intervenants VVIP dans un environnement luxe à forte pression." },
    ],
  },
  vivatech: {
    role: "Capitaine des Bénévoles", period: "Juin 2026 · 1 mois", place: "Sciences et Technologies",
    missions: [
      { text: "Direction et coordination d’une équipe de bénévoles lors du plus grand salon tech et startups d’Europe, pour des opérations quotidiennes fluides." },
      { text: "Gestion des affectations, plannings et de la logistique sur site des bénévoles." },
      { text: "Interlocutrice clé entre organisateurs, staff et bénévoles pour une communication efficace et la résolution des imprévus." },
      { text: "Appui à la gestion des flux, à l’accueil des participants et à la coordination des intervenants, exposants et invités de premier plan." },
      { text: "Contribution à une expérience positive pour des milliers de visiteurs grâce à un parcours fluide et des bénévoles engagés." },
    ],
  },
  ketto: {
    role: "Stagiaire RP & Communication",
    missions: [
      { text: "Relations presse ciblées auprès de plus de 50 journalistes, de la prospection au suivi des retombées." },
      { text: "Rédaction de plus de 50 posts LinkedIn et de 12 études de cas de marque." },
      { text: "Soutien à 3 événements de levée de fonds : communication, logistique et reporting." },
    ],
  },
  "nestle-asia": {
    role: "Assistante Chargée de Clientèle",
    missions: [
      { text: "Veille quotidienne de plus de 70 mentions médias de Nestlé en digital et en presse écrite." },
      { text: "Livraison de plus de 60 rapports Excel sur les retombées et la tonalité." },
      { text: "Création de plus de 10 présentations client sur la performance médias et les tendances marché." },
    ],
  },
};

export const stackedProjects: VisualProject[] = en.stackedProjects.map((p) => ({ ...p, ...projectFr[p.id] }));

export const projectCopy = { back: "Retour aux projets", close: "Fermer", missions: "Exécution & livrables", challenge: "Le défi", approach: "Approche stratégique", previous: "Précédent", next: "Projet suivant", watch: "Voir sur YouTube" };
export const projectCaseStudies: typeof en.projectCaseStudies = {
  renault: { challenge: "Assurer une communication internationale cohérente pour la nouvelle Twingo et les gammes VUL, sur plusieurs canaux de campagne.", approach: "Relier le brief à la livraison finale grâce à la coordination des équipes Création, Digital et CRM, éclairée par des benchmarks automobiles et intersectoriels." },
  nescafe: { challenge: "Garantir la cohérence et le respect des délais des communications de campagne Nestlé sur plus de 20 marchés.", approach: "Coordonner les toolkits 360° internationaux, nourrir le positionnement grâce aux insights consommateurs et à l’analyse concurrentielle, et tirer des optimisations des phases d’A/B testing." },
  "womens-forum": { challenge: "Accompagner un sommet mondial réunissant délégués internationaux, partenaires VIP et intervenants VVIP dans deux lieux parisiens.", approach: "Coordonner les plannings, la communication et la logistique sur site, tout en produisant photos et vidéos courtes pour les réseaux sociaux et les canaux internes." },
  vivatech: { challenge: "Assurer la fluidité des opérations quotidiennes et de l’expérience visiteur au plus grand salon tech et startups d’Europe.", approach: "Piloter les affectations et plannings des bénévoles, relier les organisateurs aux équipes sur site, et accompagner les flux et les invités de premier plan." },
  ketto: { challenge: "Soutenir la communication des collectes de fonds, les relations presse et les récits de marque sur les canaux et événements Ketto.", approach: "Associer relations presse ciblées, contenus LinkedIn et études de cas, avec un soutien à la logistique événementielle et au reporting." },
  "nestle-asia": { challenge: "Donner à Nestlé une vision claire des retombées médias quotidiennes, de leur tonalité et des tendances du marché.", approach: "Transformer la veille digitale et presse en rapports structurés et présentations client chez Burson, WPP Group." },
};

export const workRailCopy = { discover: "Voir le projet", previous: "Projet précédent", next: "Projet suivant" };
export const projectTags: Record<string, string[]> = {
  renault: ["stratégie", "campagne"],
  nescafe: ["campagne", "insights"],
  "womens-forum": ["luxe", "événements"],
  vivatech: ["technologie", "leadership"],
  ketto: ["RP", "collecte de fonds"],
  "nestle-asia": ["insights", "communication"],
};

export const beyondTheBrief = {
  ...en.beyondTheBrief,
  tableTennis: [
    "Je pratique le tennis de table en compétition depuis neuf ans, en représentant mon école, ma ville et mon pays. Lauréate d’une prestigieuse bourse du gouvernement japonais, j’ai passé un an au Japon à étudier, m’entraîner et concourir aux côtés de joueurs d’élite. Ce parcours s’est couronné d’une médaille de bronze lors d’un championnat japonais.",
    "Au-delà du sport, cette aventure a façonné ma manière d’aborder ma vie professionnelle : discipline, résilience, adaptabilité et ouverture interculturelle pour m’épanouir dans des environnements internationaux et performer sous pression.",
  ],
  hulaHoop:
    "Dix heures. Un cerceau. D’innombrables moments où j’ai voulu arrêter. Battre un record dans l’India Book of Records en 2012 m’a appris très tôt le sens de l’endurance. Aujourd’hui, cette même persévérance m’aide à mener de longs processus créatifs, des campagnes complexes et des objectifs ambitieux.",
};

export const storyCopy = {
  ...en.storyCopy,
  flip: {
    kicker: "Au-delà du Brief",
    title: "Un peu plus sur moi",
    front: "Cliquer / Toucher pour retourner ↻",
    back: "Retourner ↺",
    japan: "01 · Tennis de Table — Japon",
    hula: "02 · Hula Hoop — India Book of Records",
    japanStats: ["1 an au Japon", "Médaille de bronze", "3 niveaux : École · Ville · Pays"],
    hulaStats: ["10 heures non-stop", "India Book of Records · 2012"],
  },
};

export const capabilityHeading = ["Ce qui", "m’anime"];
export const capabilities: typeof en.capabilities = [
  { first: "Stratégie", second: "Marque", icon: "target" },
  { first: "Campagnes", second: "360°", icon: "orbit" },
  { first: "Gestion", second: "Clients", icon: "nodes" },
  { first: "Direction", second: "Créative", icon: "eye" },
  { first: "Marques", second: "Luxe", icon: "diamond" },
  { first: "Veille", second: "Marché", icon: "radar" },
];

export const languages: typeof en.languages = [
  { name: "Anglais", level: "Langue maternelle", pct: 100, pop: "pink" },
  { name: "Hindi", level: "Langue maternelle", pct: 100, pop: "yellow" },
  { name: "Français", level: "DELF B2", pct: 70, pop: "red" },
  { name: "Japonais", level: "JLPT 100/180", pct: 56, pop: "red" },
];
