import { r2MediaUrl } from "./r2Media";
// Données officielles extraites intégralement des Bulletins d'information INSP!R-Sénégal
// N°3 (2024-2025) et N°4 (2025-2026) ainsi que du Cahier des charges v2.0 (§11).

export interface ActivityArticle {
  id: string;
  slug: string;
  title: string;
  dateLabel: string;
  isoDate: string;
  location: string;
  region: string;
  category:
    | "Gouvernance et stratégie"
    | "Veille citoyenne"
    | "Plaidoyer et législation"
    | "Formation et renforcement"
    | "Employabilité des jeunes"
    | "Genre et inclusion";
  bulletinSource: "Bulletin n°4 (2025-2026)" | "Bulletin n°3 (2024-2025)";
  image: string;
  gallery?: string[];
  excerpt: string;
  content: string[];
  orgsInvolved: string[];
  externalUrl?: string;
  featured?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  organization: string;
  photo: string;
}

export interface ThematicGroup {
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  leadOrgs: string[];
  priorities: string[];
  image: string;
}

export interface CVCRegion {
  id: string;
  name: string;
  region: string;
  status: "Pôle actif et émissions radio" | "Rapport alternatif publié" | "Cellule opérationnelle";
  radioPartner?: string;
  summary: string;
  highlights: string[];
  image: string;
  lat: number;
  lng: number;
}

export const PRESIDENT_DATA = {
  name: "Moustapha Mbengue",
  role: "Président d'INSP!R Sénégal",
  organization: "INSP!R Sénégal",
  portrait: r2MediaUrl("/bulletins/b14_53.jpg"),
  secondaryPortrait: r2MediaUrl("/bulletins/b15_59.jpg"),
  groupPhoto: r2MediaUrl("/bulletins/b3/p2_12.jpg"),
  ceremonyPhoto: r2MediaUrl("/bulletins/b3_14.jpg"),
  transitionJustePhoto: r2MediaUrl("/bulletins/b5_22.jpg"),
  slogan: "La protection sociale n'est pas un privilège, c'est un droit humain !",
  motto: "Ensemble pour une protection sociale pour tous !",
  quoteTransitionJuste:
    "« La transition juste ne pourra être une réalité que si elle s'appuie sur une protection sociale forte et une approche intégrée de la santé. »",
  editorialBulletin4: [
    "Chers membres, chers alliés, chers partenaires et chers lecteurs,",
    "La protection sociale est bien plus qu'un ensemble de dispositifs techniques : elle constitue un engagement collectif en faveur de la dignité humaine, de la solidarité et de la justice sociale. Fort de ses 25 membres, 13 membres actifs et 12 alliés, le réseau INSP!R Sénégal interagit avec l'ensemble des acteurs concernés : institutions publiques nationales, collectivités territoriales, syndicats, mutuelles de santé, société civile, partenaires techniques et réseaux internationaux.",
    "Les derniers mois ont confirmé la pertinence de notre démarche multi-acteurs. À travers nos 5 groupes de plaidoyer et le déploiement des Cellules de veille citoyenne (CVC) dans les régions, des cadres permanents de dialogue, de suivi citoyen et de redevabilité ont été consolidés. Ces actions ont permis d'informer les citoyens sur leurs droits, de renforcer les mutuelles de santé en lien avec la SEN-CSU et de produire des contributions rigoureuses pour la Loi d'orientation relative à la protection sociale.",
    "Ces résultats rappellent une conviction fondatrice : lorsque les citoyens et leurs organisations sont associés aux décisions publiques, les politiques de protection sociale gagnent en efficacité, en transparence et en impact durable. Les communautés ne sont pas de simples bénéficiaires : elles sont des actrices incontournables du changement.",
    "À l'approche du nouveau cycle stratégique 2027-2031, les défis restent importants : pérennisation du financement de la protection sociale, extension de la couverture aux travailleurs de l'économie informelle et aux groupes vulnérables, transition écologique juste et gouvernance locale inclusive.",
    "Je salue l'engagement constant de nos 13 membres actifs, de nos 12 alliés, de nos partenaires (notamment WSM, la DGD, la Mutualité chrétienne, l'Union européenne et la SEN-CSU), des autorités nationales et territoriales ainsi que des équipes des CVC qui œuvrent chaque jour sur le terrain.",
    "Ensemble, continuons à faire de la solidarité et de la participation citoyenne le socle d'une protection sociale universelle, afin de ne laisser personne de côté au Sénégal.",
  ],
  tribuneTransitionJuste: [
    "Avant cette formation (tenue les 26 et 27 juin 2025 à Thiès), ma compréhension de la transition juste restait principalement centrée sur l'équilibre entre les enjeux environnementaux et sociaux. Je n'avais pas pleinement mesuré les liens étroits entre cette transition, la protection sociale et la Couverture Sanitaire Universelle (CSU), pourtant indispensables pour garantir une transformation inclusive et durable.",
    "Cette formation a permis d'approfondir ma vision de la transition juste comme une approche globale, intégrant les dimensions sociales, économiques et environnementales. J'ai retenu qu'elle ne peut être durable sans des mécanismes solides de protection sociale capables d'accompagner les populations face aux changements climatiques, économiques et sociaux.",
    "La protection sociale, notamment à travers la CSU, apparaît ainsi comme un levier stratégique pour réduire les inégalités, renforcer la résilience des ménages et mieux répondre aux crises sanitaires, climatiques et économiques. Cette réflexion a également renforcé l'importance d'intégrer les déterminants sociaux de la santé, tels que l'accès à l'eau, l'environnement, le cadre de vie, les systèmes alimentaires durables et les pratiques agricoles respectueuses de l'environnement.",
    "Dans le cadre des activités d'INSP!R Sénégal, ces acquis contribueront à enrichir la réflexion stratégique du programme 2027-2031, en renforçant les actions liées aux mutuelles de santé, à la CSU, à la protection sociale et à la promotion de pratiques durables.",
    "À l'issue de cette formation, je suis convaincu que la transition juste constitue une véritable opportunité pour repenser nos modèles de développement. En plaçant la santé, l'équité et la protection sociale au cœur des politiques publiques, nous pouvons construire des sociétés plus résilientes, inclusives et durables.",
  ],
  tribuneLoiOrientation: [
    "« Ma participation à l'atelier de relecture critique de l'avant-projet de Loi d'Orientation relative à la Protection sociale (décembre 2025) visait avant tout à contribuer à l'élaboration d'une réforme plus ambitieuse, en cohérence avec le Référentiel Sénégal 2050. Pour INSP!R-Sénégal, cette loi constitue une opportunité majeure pour renforcer durablement le système de protection sociale dans notre pays.",
    "Au cours des échanges, nous avons plaidé en faveur d'une augmentation progressive du financement de la protection sociale, d'un renforcement du rôle des collectivités territoriales, d'une meilleure reconnaissance des mutuelles de santé dans le cadre de la Couverture Sanitaire Universelle, ainsi que d'une gouvernance alignée sur les normes de l'UEMOA. Nous avons également insisté sur la nécessité d'intégrer pleinement les déterminants sociaux de la santé, notamment l'accès à l'eau, la préservation de l'environnement et la promotion d'une agriculture durable.",
    "Je suis convaincu que ces contributions ont enrichi les débats en mettant en avant des propositions concrètes et en rappelant l'importance de territorialiser les politiques sociales afin de mieux répondre aux réalités des populations.",
    "INSP!R-Sénégal poursuivra son engagement à travers ses actions de plaidoyer, son accompagnement des mutuelles de santé et le suivi citoyen de la mise en œuvre de cette réforme. J'appelle enfin l'ensemble des parties prenantes à accélérer le processus d'adoption de cette loi, afin de faire de la protection sociale un véritable levier de développement humain et de justice sociale pour toutes et tous au Sénégal. »",
  ],
};

export const ACTIVITIES_ARTICLES: ActivityArticle[] = [
  // ── BULLETIN N°4 (2025 - 2026) ───────────────────────────────────────────
  {
    id: "bilan-quinquennat-2027-2031",
    slug: "atelier-bilan-2022-2026-et-planification-quinquennat-2027-2031",
    title: "Atelier national de bilan des avancées 2022-2026 et réflexion sur le quinquennat 2027-2031",
    dateLabel: "10 – 12 février 2026",
    isoDate: "2026-02-12",
    location: "Thiès, Sénégal",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b12_47.jpg"),
    gallery: [r2MediaUrl("/bulletins/b12_49.jpg"), r2MediaUrl("/bulletins/b12_50.jpg")],
    excerpt:
      "Du 10 au 12 février 2026, le réseau INSP!R Sénégal a organisé un atelier national de bilan et de planification stratégique afin d'évaluer les avancées du programme 2022-2026 et de définir les grandes orientations du nouveau quinquennat 2027-2031.",
    content: [
      "Du 10 au 12 février 2026, le réseau INSP!R Sénégal a organisé un atelier national de bilan et de planification stratégique afin d'évaluer les avancées du programme 2022-2026 et de définir les grandes orientations du nouveau quinquennat 2027-2031 (#INSPIRSénégal2027_2031).",
      "Cet atelier a réuni les membres actifs du réseau (GRAIM, CNTS, AJE, UNAMUSC, ROP), les organisations alliées de la société civile, les syndicats, les partenaires techniques et financiers ainsi que plusieurs acteurs institutionnels engagés dans les domaines de la protection sociale, de la santé et de l'emploi.",
      "Les travaux ont permis de consolider une vision concertée pour une protection sociale inclusive et l'emploi décent au Sénégal pour la période 2027-2031.",
    ],
    orgsInvolved: ["graim", "cnts", "aje", "unamusc", "rop", "wsm", "dgd"],
    featured: true,
  },
  {
    id: "relecture-loi-orientation-2025",
    slug: "atelier-relecture-critique-avant-projet-loi-orientation-protection-sociale",
    title: "INSP!R-Sénégal au cœur de la relecture critique de l'avant-projet de Loi d'Orientation relative à la Protection sociale",
    dateLabel: "Décembre 2025",
    isoDate: "2025-12-28",
    location: "Dakar / Thiès, Sénégal",
    region: "Dakar",
    category: "Plaidoyer et législation",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b14_53.jpg"),
    excerpt:
      "Le Président d'INSP!R-Sénégal, M. Moustapha Mbengue, porte les propositions du réseau pour aligner l'avant-projet de Loi d'Orientation sur le Référentiel Sénégal 2050 et renforcer le rôle des mutuelles de santé et des collectivités territoriales.",
    content: [
      "À l'occasion de l'atelier de relecture critique et de mise en cohérence de l'avant-projet de Loi d'Orientation relative à la Protection sociale tenu en décembre 2025, le réseau INSP!R-Sénégal a formulé des contributions structurantes pour une réforme ambitieuse, inclusive et durable.",
      "Le plaidoyer du réseau porte sur quatre axes majeurs : l'augmentation progressive du financement public de la protection sociale, le renforcement du rôle des collectivités territoriales, la pleine reconnaissance des mutuelles de santé communautaires dans l'architecture de la CSU, et l'alignement de la gouvernance sur les normes de l'UEMOA.",
      "INSP!R-Sénégal a également insisté sur l'intégration des déterminants sociaux de la santé : accès à l'eau potable, préservation de l'environnement et promotion d'une agriculture durable.",
    ],
    orgsInvolved: ["unamusc", "graim", "cnts", "dgpsn", "fnms"],
    featured: true,
  },
  {
    id: "rencontre-reflexion-aje-daral-peulh",
    slug: "rencontre-reflexion-orientations-strategies-2026-aje-daral-peulh",
    title: "Rencontre de réflexion sur les orientations et stratégies 2026 au siège de l'AJE à Daral Peulh",
    dateLabel: "22 décembre 2025",
    isoDate: "2025-12-22",
    location: "Siège de l'AJE, Daral Peulh",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b10_44.png"),
    excerpt:
      "Réunis le 22 décembre 2025 au siège d'Action Jeunesse et Environnement (AJE) à Daral Peulh, les membres du réseau ont dressé le bilan 2025 et défini les stratégies d'adaptation et d'action pour l'année 2026.",
    content: [
      "Une rencontre de réflexion a réuni les membres du Réseau INSP!R le 22 décembre 2025 au siège d'Action Jeunesse et Environnement (AJE) à Daral Peulh. Cette rencontre a permis de faire le bilan des actions réalisées en 2025 et de définir les principales orientations stratégiques pour l'année 2026.",
      "Dans un contexte marqué par des contraintes financières, des retards dans les décaissements et des évolutions importantes du paysage institutionnel de la protection sociale au Sénégal, le Réseau INSP!R a engagé une réflexion collective sur les stratégies à adopter pour poursuivre efficacement sa mission auprès des travailleurs de l'informel et des groupes vulnérables.",
    ],
    orgsInvolved: ["aje", "graim", "cnts", "unamusc", "rop"],
    featured: false,
  },
  {
    id: "cvc-dialogue-national-dec-2025",
    slug: "cellules-de-veille-citoyenne-cvc-renforcent-dialogue-protection-sociale",
    title: "Les Cellules de Veille Citoyenne (CVC) renforcent le dialogue autour de la protection sociale dans les régions",
    dateLabel: "Décembre 2025",
    isoDate: "2025-12-15",
    location: "Thiès, Kaolack, Diourbel, Saint-Louis, Ziguinchor & Matam",
    region: "National",
    category: "Veille citoyenne",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/cvc/cvc-thies.png"),
    gallery: [
      r2MediaUrl("/bulletins/cvc/cvc-thies.png"),
      r2MediaUrl("/bulletins/cvc/cvc-saint-louis.png"),
      r2MediaUrl("/bulletins/cvc/cvc-kaolack.jpg"),
      r2MediaUrl("/bulletins/cvc/cvc-diourbel.jpg"),
      r2MediaUrl("/bulletins/cvc/cvc-matam.png"),
      r2MediaUrl("/bulletins/cvc/cvc-ziguinchor.jpg"),
    ],
    excerpt:
      "En décembre 2025, INSP!R-Sénégal a accompagné plusieurs Cellules de Veille Citoyenne (CVC) à Thiès, Kaolack, Diourbel, Saint-Louis, Ziguinchor et Matam à travers des émissions radios interactives et des cadres de redevabilité.",
    content: [
      "Dans le cadre de son programme de suivi citoyen de l'effectivité des politiques de protection sociale, INSP!R-Sénégal a accompagné, en décembre 2025, plusieurs Cellules de Veille Citoyenne (CVC) dans les régions de Thiès, Kaolack, Diourbel, Saint-Louis, Ziguinchor et Matam.",
      "À travers des émissions radiophoniques citoyennes (notamment sur Coorkat FM 90.2 et Sud-FM Saint-Louis) et des rencontres communautaires, les CVC ont donné la parole aux usagers, aux mutuelles de santé et aux autorités sanitaires pour lever les goulots d'étranglement dans l'accès aux soins.",
    ],
    orgsInvolved: ["graim", "unamusc", "rop", "fafs"],
    featured: true,
  },
  {
    id: "rapport-alternatif-cvc-saint-louis",
    slug: "saint-louis-cvc-rapport-alternatif-defis-protection-sociale",
    title: "À Saint-Louis, la Cellule de Veille Communautaire (CVC) révèle les défis persistants de la protection sociale",
    dateLabel: "Décembre 2025",
    isoDate: "2025-12-10",
    location: "Saint-Louis, Sénégal",
    region: "Saint-Louis",
    category: "Veille citoyenne",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b9_42.png"),
    gallery: [r2MediaUrl("/bulletins/b8_37.png")],
    excerpt:
      "Le rapport alternatif réalisé par la CVC de Saint-Louis avec l'appui d'INSP!R Sénégal dresse un diagnostic rigoureux de l'accès aux soins, des retards de remboursement et de la prise en charge des groupes vulnérables.",
    content: [
      "Si les programmes de protection sociale ont permis d'améliorer l'accès aux soins pour de nombreuses personnes, leur mise en œuvre demeure confrontée à des insuffisances qui limitent encore leur pleine efficacité. C'est l'un des principaux enseignements du rapport alternatif réalisé par la Cellule de Veille Citoyenne (CVC) de Saint-Louis avec l'appui d'INSP!R Sénégal.",
      "Ce rapport documente de manière indépendante et participative le fonctionnement des mutuelles de santé, l'application des gratuités (Plan Sésame, enfants de moins de 5 ans, césariennes, Carte d'égalité des chances) et formule des recommandations concrètes aux autorités territoriales et nationales.",
    ],
    orgsInvolved: ["graim", "unamusc", "cnas", "fnpvh"],
    featured: false,
  },
  {
    id: "comite-technique-oct-2025",
    slug: "rencontre-comite-technique-inspir-senegal-bilan-perspectives-2025",
    title: "Rencontre du Comité Technique d'INSP!R Sénégal, Bilan et perspectives 2025",
    dateLabel: "29 octobre 2025",
    isoDate: "2025-10-29",
    location: "Locaux du GRAIM, Thiès",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b7_30.jpg"),
    gallery: [r2MediaUrl("/bulletins/b7_32.jpg"), r2MediaUrl("/bulletins/b7_33.jpg")],
    excerpt:
      "Le mercredi 29 octobre 2025, le Comité Technique d'INSP!R-Sénégal s'est réuni à Thiès dans les locaux du GRAIM pour faire le point sur la mise en œuvre du plan d'action annuel 2025 validé par WSM.",
    content: [
      "Le mercredi 29 octobre 2025, le Comité Technique d'INSP!R-Sénégal s'est réuni à Thiès dans les locaux du GRAIM pour faire le point sur la mise en œuvre du plan d'action annuel 2025, validé par WSM.",
      "Les points focaux et responsables des organisations membres (GRAIM, CNTS, AJE, UNAMUSC, ROP) ont examiné le niveau d'exécution technique et budgétaire des activités, préparé le déploiement de fin d'année des CVC et coordonné l'agenda de plaidoyer national.",
    ],
    orgsInvolved: ["graim", "cnts", "aje", "unamusc", "rop", "wsm"],
    featured: false,
  },
  {
    id: "atelier-intercontinental-juillet-2025",
    slug: "atelier-concertation-intercontinentale-nouveau-programme-2027-2031",
    title: "Atelier de concertation intercontinentale en vue du nouveau programme quinquennal 2027-2031",
    dateLabel: "1er, 2 et 3 juillet 2025",
    isoDate: "2025-07-03",
    location: "Locaux de la CNTS, Dakar & En ligne (Afrique, Asie, Amérique latine)",
    region: "Dakar",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b6_26.jpg"),
    gallery: [r2MediaUrl("/bulletins/b6_28.jpg"), r2MediaUrl("/bulletins/b6_29.jpg")],
    excerpt:
      "Trois jours de travaux intercontinentaux réunissant les réseaux INSP!R d'Afrique, d'Asie, d'Amérique latine et des Caraïbes, avec des sessions en présentiel hébergées par la CNTS à Dakar.",
    content: [
      "Dans le cadre de la préparation du prochain programme quinquennal 2027-2031, un atelier intercontinental s'est tenu en ligne les 1er, 2 et 3 juillet 2025, réunissant les pays membres d'INSP!R issus de l'Afrique, de l'Asie, de l'Amérique latine et des Caraïbes.",
      "Au Sénégal, les sessions ont été organisées en présentiel dans les locaux de la Confédération Nationale des Travailleurs du Sénégal (CNTS). Pendant trois jours, les membres d'INSP!R-Sénégal et leurs alliés ont activement contribué aux travaux, dans le prolongement de l'atelier de concertation nationale tenu le 30 mai 2025.",
    ],
    orgsInvolved: ["cnts", "graim", "aje", "unamusc", "rop", "inspir-int", "wsm"],
    featured: false,
  },
  {
    id: "formation-transition-juste-juin-2025",
    slug: "atelier-formation-transition-juste-articulation-protection-sociale",
    title: "Atelier de formation sur la Transition Juste en articulation avec la Protection Sociale",
    dateLabel: "26 et 27 juin 2025",
    isoDate: "2025-06-27",
    location: "Résidence Khadija, Thiès",
    region: "Thiès",
    category: "Formation et renforcement",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b5_22.jpg"),
    gallery: [r2MediaUrl("/bulletins/b5_23.jpg"), r2MediaUrl("/bulletins/b5_24.jpg")],
    excerpt:
      "Organisé à la résidence Khadija de Thiès en présence des syndicats, de la société civile et d'institutions étatiques pour renforcer les capacités des membres du réseau sur la transition juste et la CSU.",
    content: [
      "Le Réseau INSP!R-Sénégal a organisé les jeudi 26 et vendredi 27 juin 2025 à la résidence Khadija de Thiès un atelier de formation dédié à la transition juste et à son articulation avec la protection sociale, en présence d'acteurs engagés issus d'organisations syndicales, de la société civile et d'institutions étatiques.",
      "Objectif : renforcer les capacités des membres du réseau sur la transition juste et son articulation avec la protection sociale et la Couverture Sanitaire Universelle (CSU) en tenant compte du contexte climatique, économique et social sénégalais.",
    ],
    orgsInvolved: ["graim", "cnts", "aje", "unamusc", "rop", "enda", "udts"],
    featured: true,
  },
  {
    id: "concertation-nationale-mai-2025",
    slug: "concertation-nationale-preparatoire-atelier-intercontinental-inspir",
    title: "Concertation nationale préparatoire de l'atelier intercontinental d'INSP!R",
    dateLabel: "30 mai 2025",
    isoDate: "2025-05-30",
    location: "Hôtel Croissant Magique, Thiès",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b4_17.jpg"),
    gallery: [r2MediaUrl("/bulletins/b4_19.jpg"), r2MediaUrl("/bulletins/b4_20.jpg"), r2MediaUrl("/bulletins/b4_21.jpg")],
    excerpt:
      "Tenue le vendredi 30 mai 2025 à l'hôtel Croissant Magique de Thiès en amont de l'atelier intercontinental pour harmoniser la contribution du réseau sénégalais au programme WSM/DGD 2027-2031.",
    content: [
      "Dans le cadre du processus d'élaboration du programme WSM/DGD 2027-2031, plusieurs ateliers ont été programmés aux échelles nationale, continentale et intercontinentale.",
      "C'est ainsi que le vendredi 30 mai 2025 à Thiès, à l'hôtel Croissant Magique, s'est tenue la concertation nationale préparatoire réunissant les membres actifs et alliés d'INSP!R-Sénégal pour dégager les priorités nationales en matière de droit à la protection sociale et au travail décent.",
    ],
    orgsInvolved: ["graim", "cnts", "aje", "unamusc", "rop", "wsm", "dgd"],
    featured: false,
  },
  {
    id: "auto-evaluation-dgd-fev-2025",
    slug: "auto-evaluation-mi-parcours-programmes-dgd-et-preparation-2027-2031",
    title: "Auto-évaluation des résultats mi-parcours des programmes DGD & préparation du programme stratégique 2027-2031",
    dateLabel: "4 et 5 février 2025",
    isoDate: "2025-02-05",
    location: "Siège du GRAIM, Thiès",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°4 (2025-2026)",
    image: r2MediaUrl("/bulletins/b3_14.jpg"),
    gallery: [r2MediaUrl("/bulletins/b3_16.jpg"), r2MediaUrl("/bulletins/b11_46.jpg")],
    excerpt:
      "Session d'auto-évaluation réunissant AJE, CNTS, GRAIM, UNAMUSC et INSP!R-Sénégal pour mesurer les avancées du programme 2022-2026 et lancer la préparation stratégique 2027-2031.",
    content: [
      "Les 4 et 5 février 2025, les membres du réseau INSP!R-Sénégal se sont réunis au GRAIM dans le cadre d'une rencontre de concertation consacrée à l'actualisation de l'auto-évaluation du programme DGD 2022-2026 et à la préparation du futur programme stratégique 2027-2031.",
      "Cet échange a rassemblé les organisations partenaires, AJE, CNTS, GRAIM, UNAMUSC et INSP!R-Sénégal, afin d'évaluer les résultats en termes d'impacts, d'effets et d'activités saillantes, tout en mettant l'accent sur les défis transversaux liés au genre et à l'environnement.",
    ],
    orgsInvolved: ["aje", "cnts", "graim", "unamusc", "dgd", "wsm"],
    featured: false,
  },

  // ── BULLETIN N°3 (2024 - 2025) ───────────────────────────────────────────
  {
    id: "groupes-thematiques-cnts-dec-2024",
    slug: "atelier-definition-roles-missions-5-groupes-thematiques-cnts",
    title: "Atelier de définition des rôles, responsabilités et missions des 5 groupes thématiques d'INSP!R-Sénégal",
    dateLabel: "30 décembre 2024",
    isoDate: "2024-12-30",
    location: "Siège de la CNTS, Dakar",
    region: "Dakar",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p9_31.jpg"),
    gallery: [r2MediaUrl("/bulletins/b3/p9_31.jpg"), r2MediaUrl("/bulletins/b3/p9_32.jpg"), r2MediaUrl("/bulletins/b3/p9_33.jpg")],
    excerpt:
      "La CNTS a accueilli l'atelier structurant les cinq groupes thématiques du réseau : Assurance Santé/Protection Sociale, Économie Informelle/Insertion, Formalisation/Syndicalisation, Action Politique et Genre/Inclusion/Environnement.",
    content: [
      "Le lundi 30 décembre 2024, la Confédération Nationale des Travailleurs du Sénégal (CNTS), membre actif d'INSP!R Sénégal, a accueilli un atelier dédié au partage et à la validation du document de fonctionnement des groupes thématiques.",
      "Cette rencontre a défini clairement les rôles, responsabilités et missions des cinq groupes thématiques : (1) Assurance Santé / Protection Sociale, (2) Économie Informelle, Apprentissage / Insertion Professionnelle, (3) Formalisation et Syndicalisation, (4) Action Politique et (5) Genre, Inclusion Sociale / Environnement.",
    ],
    orgsInvolved: ["cnts", "graim", "aje", "unamusc", "rop", "udts"],
    externalUrl:
      "https://www.graim.sn/atelier-de-definition-des-roles-responsabilites-et-mission-des-groupes-thematiques-dinspr-senegal-un-pas-vers-une-meilleure-organisation/",
    featured: false,
  },
  {
    id: "validation-etude-employabilite-jeunes-dec-2024",
    slug: "atelier-partage-validation-resultats-etude-employabilite-jeunes",
    title: "Atelier de partage et de validation des résultats de l'étude sur l'employabilité des jeunes",
    dateLabel: "27 décembre 2024",
    isoDate: "2024-12-27",
    location: "Résidence JB, Thiès",
    region: "Thiès",
    category: "Employabilité des jeunes",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p8_29.jpg"),
    excerpt:
      "À la Résidence JB de Thiès, les organisations membres et alliées (AJE, GRAIM, UDTS, UNAMUSC, CNTS, ANPEJ, coopératives et microfinances) ont validé les conclusions de l'étude sur l'employabilité des jeunes.",
    content: [
      "Le vendredi 27 décembre 2024, la Résidence JB de Thiès a accueilli la rencontre de partage et de validation des résultats de l'étude portant sur les mécanismes d'employabilité des jeunes au Sénégal.",
      "Organisé par le réseau INSP!R Sénégal, cet atelier a rassemblé de nombreux acteurs du secteur de l'emploi, dont les représentants d'AJE, GRAIM, UDTS, UNAMUSC, CNTS et ANPEJ, ainsi que des coopératives (MIFTAH), artisans (Professionnels du bois de Thiès) et institutions de microfinance locales.",
    ],
    orgsInvolved: ["aje", "graim", "udts", "unamusc", "cnts", "anpej", "pbt", "miftah"],
    externalUrl:
      "https://www.graim.sn/atelier-de-partage-et-de-validation-des-resultats-de-letude-sur-lemployabilite-des-jeunes/",
    featured: false,
  },
  {
    id: "approfondissement-etude-employabilite-oct-2024",
    slug: "approfondissement-etude-employabilite-jeunes-chambre-metiers-thies",
    title: "Approfondissement de l'étude sur les mécanismes d'employabilité des jeunes au Sénégal",
    dateLabel: "4 octobre 2024",
    isoDate: "2024-10-04",
    location: "Chambre des Métiers (Village artisanal), Thiès",
    region: "Thiès",
    category: "Employabilité des jeunes",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p6_22.jpg"),
    gallery: [r2MediaUrl("/bulletins/b3/p6_22.jpg"), r2MediaUrl("/bulletins/b3/p6_23.jpg"), r2MediaUrl("/bulletins/b3/p6_24.jpg")],
    excerpt:
      "Face au défi du chômage et du sous-emploi, INSP!R Sénégal a réuni les acteurs de l'artisanat et de la jeunesse à la Chambre des Métiers de Thiès pour approfondir son étude de plaidoyer.",
    content: [
      "La lutte contre le chômage et le sous-emploi demeure une préoccupation majeure au Sénégal. Face à ce défi, le Réseau National Multi-Acteurs de Protection Sociale (INSP!R Sénégal) s'est engagé dans une action politique articulée autour du renforcement de capacités et du plaidoyer en faveur de l'employabilité et de l'auto-emploi des jeunes.",
      "Le vendredi 4 octobre 2024, dans les locaux de la Chambre des Métiers (village artisanal) de Thiès, s'est tenu l'atelier d'approfondissement de cette étude avec les artisans et organisations de jeunesse.",
    ],
    orgsInvolved: ["aje", "graim", "anpej", "pbt"],
    externalUrl: "https://graim.sn/approfondissement-de-letude-sur-lemployabilite-des-jeunes/",
    featured: false,
  },
  {
    id: "visite-echange-rop-kaolack-sept-2024",
    slug: "visite-echange-et-apprentissage-genre-rop-kaolack",
    title: "Visite d'échange et d'apprentissage sur le genre auprès du Réseau Oyofal Paj (ROP) à Kaolack",
    dateLabel: "19 septembre 2024",
    isoDate: "2024-09-19",
    location: "Siège du ROP / APROFES, Kaolack",
    region: "Kaolack",
    category: "Genre et inclusion",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p5_20.jpg"),
    excerpt:
      "Rencontre d'interconnaissance et d'apprentissage mutuel au siège du Réseau Oyofal Paj (ROP) à Kaolack autour des pratiques d'inclusion du genre et de mutualité de santé communautaire.",
    content: [
      "Dans le cadre de la mise en œuvre de ses activités, INSP!R-Sénégal a organisé le 19 septembre 2024 à Kaolack une visite d'échange et d'apprentissage avec le Réseau Oyofal Paj (ROP), axée sur la connaissance mutuelle de l'organisation et l'apprentissage commun sur le genre.",
      "Cette immersion a permis aux points focaux genre et aux représentants de GRAIM, CNTS, AJE et UNAMUSC de capitaliser les bonnes pratiques du ROP et de l'APROFES en matière de leadership féminin et d'accès des femmes rurales aux soins de santé.",
    ],
    orgsInvolved: ["rop", "graim", "aje", "cnts", "unamusc", "fafs"],
    externalUrl: "https://graim.sn/visite-dechange-et-dapprentissage-entre-acteurs-du-reseau-inspr-senegal/",
    featured: false,
  },
  {
    id: "remobilisation-14-cvc-oscar-2024",
    slug: "remobilisation-14-cellules-veille-communautaire-cvc-oscar",
    title: "INSP!R-Sénégal remobilise les 14 Cellules de Veille Communautaire (CVC) dans les 14 régions du Sénégal",
    dateLabel: "Septembre 2024",
    isoDate: "2024-09-12",
    location: "14 régions du Sénégal (Session nationale & visio)",
    region: "National",
    category: "Veille citoyenne",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p4_16.png"),
    gallery: [r2MediaUrl("/bulletins/b3/p4_16.png"), r2MediaUrl("/bulletins/b3/p4_17.png"), r2MediaUrl("/bulletins/b3/p4_18.png")],
    excerpt:
      "Mise en place et appui technique au système indépendant et participatif de veille communautaire dans les 14 régions du Sénégal (partenariat projet OSCAR / INSP!R-Sénégal).",
    content: [
      "Dans le cadre de la mise en œuvre de ses activités, le projet OSCAR, en partenariat avec son réceptacle le réseau INSP!R-Sénégal, a mis en place et appuyé techniquement un système de veille communautaire dans les 14 régions du Sénégal à travers des Cellules de Veille Communautaire (CVC) outillées.",
      "Ces 14 CVC collectent des données de terrain, gèrent des bases de données citoyennes et produisent des rapports périodiques d'observation et de recommandation destinés aux autorités publiques, aux OSC et aux citoyens.",
    ],
    orgsInvolved: ["graim", "unamusc", "aje", "cnts", "rop"],
    featured: false,
  },
  {
    id: "comite-technique-sept-2024",
    slug: "rencontre-comite-technique-inspir-senegal-5-septembre-2024",
    title: "Rencontre du Comité Technique d'INSP!R-Sénégal au GRAIM : planification et révision des TDR",
    dateLabel: "5 septembre 2024",
    isoDate: "2024-09-05",
    location: "Siège du GRAIM, Thiès",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p3_14.jpg"),
    excerpt:
      "Réunion du comité technique au GRAIM consacrée à l'examen du plan d'action, à la révision des termes de référence (TDR) et au chronogramme opérationnel.",
    content: [
      "Le comité technique d'INSP!R-Sénégal s'est réuni le jeudi 5 septembre 2024 au GRAIM à Thiès. L'ordre du jour portait sur l'examen du plan d'action, la sélection des dates de réalisation des activités ainsi que la révision des termes de référence (TDR).",
      "Les travaux ont permis d'arrêter un chronogramme précis et concerté entre les cinq organisations membres actifs du réseau.",
    ],
    orgsInvolved: ["graim", "cnts", "aje", "unamusc", "rop"],
    featured: false,
  },
  {
    id: "rencontre-ministre-famille-parlementaires-aout-2024",
    slug: "rencontre-ministre-famille-solidarites-et-parlementaires-protection-sociale",
    title: "Rencontre entre le Ministre de la Famille et des Solidarités et les Parlementaires pour renforcer la protection sociale",
    dateLabel: "12 août 2024",
    isoDate: "2024-08-12",
    location: "Ministère de la Famille et des Solidarités, Dakar",
    region: "Dakar",
    category: "Plaidoyer et législation",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p7_26.jpg"),
    excerpt:
      "Audience officielle réunissant le Ministre de la Famille et des Solidarités et le réseau des parlementaires de l'Assemblée nationale pour accélérer les réformes de protection sociale.",
    content: [
      "Le lundi 12 août 2024, le Ministre de la Famille et des Solidarités a accueilli en audience le réseau des parlementaires représentant l'ensemble des sensibilités siégeant à l'Assemblée nationale.",
      "Placée sous le signe de la collaboration et du dialogue institutionnel, cette rencontre a permis de renforcer la synergie entre l'Exécutif, le Parlement et la société civile autour du financement et du cadre légal de la protection sociale au Sénégal.",
    ],
    orgsInvolved: ["mfs", "dgpsn", "graim", "unamusc"],
    externalUrl:
      "https://wassarenews.com/2024/08/rencontre-entre-le-ministre-de-la-famille-et-les-parlementaires-pour-renforcer-la-protection-sociale/",
    featured: false,
  },
  {
    id: "mission-wsm-juillet-2024",
    slug: "mission-gestionnaire-programmes-afrique-ouest-wsm-juillet-2024",
    title: "Mission d'appui stratégique de WSM au Sénégal (M. Ilère NGONGANG & M. Valère PIHOUN KOFFI)",
    dateLabel: "15 – 26 juillet 2024",
    isoDate: "2024-07-26",
    location: "Dakar & Thiès, Sénégal",
    region: "Thiès",
    category: "Gouvernance et stratégie",
    bulletinSource: "Bulletin n°3 (2024-2025)",
    image: r2MediaUrl("/bulletins/b3/p2_12.jpg"),
    excerpt:
      "Mission conjointe du Gestionnaire de Programmes Afrique de l'Ouest de WSM (M. Ilère Ngongang) et du Coordinateur continental (M. Valère Pihoun Koffi) auprès des organisations partenaires sénégalaises.",
    content: [
      "Du 15 au 26 juillet 2024 s'est déroulée au Sénégal la mission de M. Ilère NGONGANG, Gestionnaire de Programmes Afrique de l'Ouest de WSM, conjointement du 22 au 24 juillet avec celle de M. Valère PIHOUN KOFFI, Coordinateur continental au niveau de WSM.",
      "Son objectif principal était le renforcement de l'impact du programme WSM-DGD 2022-2026 au Sénégal à travers le suivi de la gestion du cycle de programme avec les organisations partenaires (GRAIM, CNTS, AJE, UNAMUSC, ROP) et l'appui stratégique au réseau INSP!R-Sénégal.",
    ],
    orgsInvolved: ["wsm", "dgd", "graim", "cnts", "aje", "unamusc", "rop"],
    featured: false,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Moustapha Mbengue",
    role: "Président INSP!R-Sénégal",
    organization: "INSP!R-Sénégal",
    photo: r2MediaUrl("/bulletins/b15_59.jpg"),
  },
  {
    name: "Anna Gueye",
    role: "Coordonnatrice INSP!R-Sénégal",
    organization: "INSP!R-Sénégal",
    photo: r2MediaUrl("/bulletins/b15_56.jpg"),
  },
  {
    name: "Ndiouga Wade",
    role: "SGA CNTS (Secrétaire général adjoint)",
    organization: "CNTS",
    photo: r2MediaUrl("/bulletins/b15_61.jpg"),
  },
  {
    name: "André Demba Wade",
    role: "SG GRAIM / P. UNAMUSC",
    organization: "GRAIM et UNAMUSC",
    photo: r2MediaUrl("/bulletins/b15_68.jpg"),
  },
  {
    name: "Judith Mukamana",
    role: "Coordonnatrice AJE",
    organization: "AJE, Action Jeunesse et Environnement",
    photo: r2MediaUrl("/bulletins/b15_60.jpg"),
  },
  {
    name: "Aboulaye Thiaw",
    role: "Point focal UNAMUSC",
    organization: "UNAMUSC",
    photo: r2MediaUrl("/bulletins/b15_55.jpg"),
  },
  {
    name: "Pascaline Mylia Diatta",
    role: "Point focal AJE",
    organization: "AJE, Action Jeunesse et Environnement",
    photo: r2MediaUrl("/bulletins/b15_57.jpg"),
  },
  {
    name: "Antoinette Khady Mbaye",
    role: "Point focal GRAIM",
    organization: "GRAIM",
    photo: r2MediaUrl("/bulletins/b15_63.jpg"),
  },
  {
    name: "Seynabou Gueye",
    role: "Représentante & point focal CNTS",
    organization: "CNTS",
    photo: "",
  },
  {
    name: "Aminata",
    role: "Point focal ROP",
    organization: "ROP, Réseau Oyofal Paj",
    photo: r2MediaUrl("/bulletins/b15_65.jpg"),
  },
  {
    name: "Diao Diop",
    role: "Point focal genre au GRAIM",
    organization: "GRAIM",
    photo: r2MediaUrl("/bulletins/b15_58.jpg"),
  },
  {
    name: "Lobé Cissokho",
    role: "Coordinatrice ROP",
    organization: "ROP, Réseau Oyofal Paj",
    photo: r2MediaUrl("/bulletins/b15_67.jpg"),
  },
  {
    name: "Mademba Sow",
    role: "RAF INSP!R-Sénégal",
    organization: "INSP!R-Sénégal",
    photo: r2MediaUrl("/bulletins/b15_66.jpg"),
  },
];

export const FOUR_STRATEGIC_MISSIONS = [
  {
    number: 1,
    title: "Plaidoyer législatif, budgétaire et gouvernance de la protection sociale",
    mission:
      "Porter la voix des citoyens et des organisations membres auprès de l'État, du Parlement et des collectivités territoriales pour un cadre légal ambitieux et des financements pérennes.",
    objectives: [
      "Contribuer à l'adoption et à l'application effective de la Loi d'orientation relative à la protection sociale",
      "Plaider pour l'augmentation des allocations budgétaires nationales et locales dédiées à la protection sociale",
      "Interagir de manière structurée avec l'ensemble des acteurs publics, privés et communautaires concernés",
    ],
  },
  {
    number: 2,
    title: "Extension de la Couverture sanitaire universelle (CSU) et consolidation des mutuelles",
    mission:
      "Renforcer l'accès équitable aux soins de santé de qualité et la pérennisation des mutuelles de santé communautaires en partenariat avec la SEN-CSU et les acteurs mutualistes.",
    objectives: [
      "Garantir l'intégration pleine et durable des mutuelles de santé dans l'architecture de la CSU",
      "Améliorer l'effectivité des politiques de gratuité (maternité, enfants de moins de 5 ans, Plan Sésame, Carte d'égalité des chances)",
      "Accompagner l'enrôlement des ménages ruraux, artisans et travailleurs de l'économie informelle",
      "Moderniser et digitaliser les mutuelles de santé grâce à des solutions telles que SenMutuelles (carte de santé numérique QR/NFC, cotisations Wave et Orange Money, télémédecine, bons de pharmacie et accompagnement IA en français et wolof)",
    ],
  },
  {
    number: 3,
    title: "Travail décent, formalisation et insertion socio-professionnelle des jeunes et des femmes",
    mission:
      "Promouvoir la protection sociale des travailleurs de l'économie informelle, l'employabilité des jeunes et l'autonomisation des femmes dans une transition écologique juste.",
    objectives: [
      "Accompagner la formalisation progressive et la syndicalisation des travailleurs de l'économie informelle",
      "Développer les mécanismes d'apprentissage, d'employabilité décente et de couverture des risques professionnels",
      "Intégrer l'approche genre, l'inclusion des personnes vivant avec un handicap et la transition juste",
    ],
  },
  {
    number: 4,
    title: "Veille citoyenne territoriale, redevabilité et synergies multi-acteurs",
    mission:
      "Animer un dispositif citoyen indépendant de suivi des politiques publiques à travers les Cellules de veille citoyenne (CVC) et fédérer les 25 membres du réseau (13 membres actifs et 12 alliés).",
    objectives: [
      "Produire des rapports alternatifs citoyens et des émissions radiophoniques de redevabilité dans les régions",
      "Renforcer les capacités opérationnelles des 13 membres actifs, 12 alliés et points focaux régionaux",
      "Développer les synergies avec les partenaires techniques et financiers et les réseaux internationaux",
    ],
  },
];

export const THEMATIC_GROUPS: ThematicGroup[] = [
  {
    number: 1,
    title: "Assurance santé et protection sociale",
    shortTitle: "Assurance santé et couverture sanitaire",
    description:
      "Promotion de la couverture sanitaire universelle, renforcement et pérennisation financière des mutuelles de santé communautaires, suivi des politiques de gratuité (plan Sésame, moins de 5 ans, carte d'égalité des chances).",
    leadOrgs: ["UNAMUSC", "GRAIM", "FNMS", "ROP", "CNAS"],
    priorities: [
      "Intégration pleine des mutuelles de santé dans l'architecture de la couverture sanitaire universelle",
      "Apurement de la dette de l'État envers les structures sanitaires et mutuelles",
      "Extension des régimes d'assurance maladie aux ménages ruraux et vulnérables",
      "Digitalisation des mutuelles communautaires via SenMutuelles (senmutuelles.cloud) : carte de santé numérique QR/NFC, adhésion et cotisations Wave/Orange Money, télémédecine, bons de pharmacie et assistante IA français/wolof",
    ],
    image: r2MediaUrl("/bulletins/b6_26.jpg"),
  },
  {
    number: 2,
    title: "Économie informelle, apprentissage et insertion professionnelle",
    shortTitle: "Économie informelle et jeunes",
    description:
      "Plaidoyer et recherche-action sur les mécanismes d'employabilité et d'auto-emploi des jeunes, protection sociale des artisans, transporteurs et apprentis du secteur informel.",
    leadOrgs: ["AJE", "ANPEJ", "Professionnels du bois de Thiès", "Fédération des vélo-taxis", "MIFTAH"],
    priorities: [
      "Mise en œuvre des recommandations de l'étude nationale sur l'employabilité des jeunes",
      "Sécurité sociale et couverture des accidents professionnels dans l'artisanat et le transport",
      "Accompagnement de l'entrepreneuriat solidaire des jeunes et des femmes",
    ],
    image: r2MediaUrl("/bulletins/b3/p6_22.jpg"),
  },
  {
    number: 3,
    title: "Formalisation et syndicalisation",
    shortTitle: "Formalisation et syndicats",
    description:
      "Accompagnement de la transition de l'économie informelle vers le secteur formel, défense du travail décent, liberté syndicale et négociation collective.",
    leadOrgs: ["CNTS", "UDTS"],
    priorities: [
      "Syndicalisation et représentation des travailleurs de l'économie informelle et domestique",
      "Application des conventions de l'OIT (dont la recommandation n°202 sur les socles de protection sociale)",
      "Dialogue social tripartite entre État, employeurs et syndicats sur les retraites et salaires",
    ],
    image: r2MediaUrl("/bulletins/b3/p9_31.jpg"),
  },
  {
    number: 4,
    title: "Action politique et cadre légal",
    shortTitle: "Action politique et loi",
    description:
      "Plaidoyer législatif et budgétaire auprès du gouvernement, de l'Assemblée nationale et des collectivités territoriales, et coordination des 14 cellules de veille citoyenne.",
    leadOrgs: ["GRAIM", "UNAMUSC", "CNTS", "DGPSN", "Ministère de la Famille et des Solidarités"],
    priorities: [
      "Adoption d'une loi d'orientation relative à la protection sociale ambitieuse",
      "Augmentation progressive des allocations budgétaires nationales et locales dédiées à la protection sociale",
      "Institutionnalisation du suivi citoyen par les 14 cellules de veille citoyenne",
    ],
    image: r2MediaUrl("/bulletins/b14_53.jpg"),
  },
  {
    number: 5,
    title: "Genre, inclusion sociale et environnement (transition juste)",
    shortTitle: "Genre, handicap et climat",
    description:
      "Intégration transversale du genre, inclusion des personnes vivant avec un handicap, et articulation entre transition écologique juste, déterminants sociaux de la santé et protection sociale.",
    leadOrgs: ["ROP", "FAFS", "ANHMS", "FNPVH", "Enda"],
    priorities: [
      "Articulation entre transition écologique juste, résilience climatique et couverture sanitaire",
      "Autonomisation des femmes rurales et leadership féminin dans la gouvernance mutualiste",
      "Effectivité des droits liés à la carte d'égalité des chances pour les personnes handicapées",
    ],
    image: r2MediaUrl("/bulletins/b5_22.jpg"),
  },
];

export const CVC_REGIONS: CVCRegion[] = [
  {
    id: "cvc-saint-louis",
    name: "CVC Saint-Louis",
    region: "Saint-Louis",
    status: "Rapport alternatif publié",
    radioPartner: "Sud-FM Saint-Louis",
    summary:
      "La CVC de Saint-Louis a publié en décembre 2025 un rapport alternatif de référence révélant les défis persistants de la protection sociale et animé des plateaux radios citoyens sur Sud-FM Saint-Louis (Bulletin n°4, pages 8 et 9).",
    highlights: [
      "Publication du Rapport alternatif sur l'effectivité de la protection sociale à Saint-Louis",
      "Émissions interactives sur Sud-FM Saint-Louis avec les mutuelles de santé et usagers",
      "Plaidoyer auprès des autorités sanitaires régionales sur les gratuités et groupes vulnérables",
    ],
    image: r2MediaUrl("/bulletins/cvc/cvc-saint-louis.png"),
    lat: 16.0179,
    lng: -16.4896,
  },
  {
    id: "cvc-thies",
    name: "CVC Thiès",
    region: "Thiès",
    status: "Pôle actif et émissions radio",
    radioPartner: "Coorkat FM 90.2",
    summary:
      "Accompagnée en décembre 2025 par INSP!R-Sénégal, la CVC de Thiès mène des émissions radiophoniques citoyennes sur Coorkat FM 90.2 (« La radio au service des communautés ») et assure le suivi local des mutuelles de santé et de la CSU (Bulletin n°4, page 8).",
    highlights: [
      "Émissions radiophoniques interactives sur Coorkat FM 90.2 à Thiès",
      "Suivi citoyen de l'effectivité des politiques publiques de protection sociale et des mutuelles",
      "Concertations multi-acteurs avec les collectivités territoriales, artisans et jeunes",
    ],
    image: r2MediaUrl("/bulletins/cvc/cvc-matam.png"),
    lat: 14.791,
    lng: -16.9256,
  },
  {
    id: "cvc-kaolack",
    name: "CVC Kaolack",
    region: "Kaolack",
    status: "Pôle actif et émissions radio",
    radioPartner: "Radios régionales de Kaolack",
    summary:
      "Accompagnée en décembre 2025 par INSP!R-Sénégal en synergie avec le Réseau Oyofal Paj (ROP), la CVC de Kaolack anime des plateaux radios de dialogue citoyen sur la santé communautaire, le genre et l'accès aux soins (Bulletin n°4, page 8).",
    highlights: [
      "Émissions radiophoniques de sensibilisation sur les droits à la protection sociale à Kaolack",
      "Suivi de l'enrôlement des ménages et femmes rurales dans les mutuelles de santé",
      "Intégration de l'approche genre dans le contrôle citoyen avec le ROP",
    ],
    image: r2MediaUrl("/bulletins/cvc/cvc-thies.png"),
    lat: 14.152,
    lng: -16.0726,
  },
  {
    id: "cvc-diourbel",
    name: "CVC Diourbel",
    region: "Diourbel",
    status: "Pôle actif et émissions radio",
    radioPartner: "Diourbel FM 98.7 (RTS)",
    summary:
      "Accompagnée en décembre 2025 par INSP!R-Sénégal, la CVC de Diourbel a animé des émissions citoyennes sur Diourbel FM 98.7 (RTS) pour le suivi des bourses de sécurité familiale, de la Carte d'égalité des chances et des mutuelles de santé (Bulletin n°4, page 8).",
    highlights: [
      "Plateaux radiophoniques sur Diourbel FM Nationale 98.7 (RTS)",
      "Collecte de données citoyennes sur l'accès aux soins et aux programmes sociaux",
      "Accompagnement des mutuelles de santé départementales dans le Baol",
    ],
    image: r2MediaUrl("/bulletins/cvc/cvc-diourbel.jpg"),
    lat: 14.655,
    lng: -16.2314,
  },
  {
    id: "cvc-matam",
    name: "CVC Matam",
    region: "Matam",
    status: "Pôle actif et émissions radio",
    radioPartner: "Radios communautaires de Matam",
    summary:
      "Accompagnée en décembre 2025 par INSP!R-Sénégal, la CVC de Matam conduit des émissions radiophoniques et cadres de dialogue communautaire pour informer les populations du Dandé Mayo et du Ferlo sur leurs droits sociaux (Bulletin n°4, page 8).",
    highlights: [
      "Plateaux radiophoniques communautaires de la CVC de Matam",
      "Sensibilisation des ménages vulnérables et agropasteurs sur les filets sociaux et mutuelles",
      "Dialogue de redevabilité avec les acteurs locaux de la santé",
    ],
    image: r2MediaUrl("/bulletins/b3/p6_23.jpg"),
    lat: 15.6559,
    lng: -13.2554,
  },
  {
    id: "cvc-ziguinchor",
    name: "CVC Ziguinchor",
    region: "Ziguinchor",
    status: "Pôle actif et émissions radio",
    radioPartner: "Radios communautaires de Ziguinchor",
    summary:
      "Accompagnée en décembre 2025 par INSP!R-Sénégal, la CVC de Ziguinchor anime des émissions radios et espaces de dialogue citoyen en Basse-Casamance autour de l'accès équitable aux services sociaux de base (Bulletin n°4, page 8).",
    highlights: [
      "Émissions radios citoyennes de la CVC de Ziguinchor en décembre 2025",
      "Plaidoyer pour le renforcement des mutuelles de santé et plateaux techniques",
      "Suivi de la prise en charge des personnes handicapées, femmes et aînés",
    ],
    image: r2MediaUrl("/bulletins/cvc/cvc-ziguinchor.jpg"),
    lat: 12.5681,
    lng: -16.2719,
  },
  {
    id: "cvc-dakar",
    name: "CVC Dakar",
    region: "Dakar",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille citoyenne intégrée au dispositif national des 14 CVC (OSCAR / INSP!R-Sénégal), en lien avec les ateliers nationaux organisés à Dakar (CNTS, UNAMUSC, Ministère de la Famille et DGPSN).",
    highlights: [
      "Suivi citoyen de la protection sociale des travailleurs de l'économie informelle urbaine",
      "Plaidoyer national avec les membres actifs, syndicats et institutions à Dakar",
      "Collecte et partage d'observations dans le système participatif des 14 CVC",
    ],
    image: r2MediaUrl("/bulletins/b3/p9_31.jpg"),
    lat: 14.7167,
    lng: -17.4677,
  },
  {
    id: "cvc-louga",
    name: "CVC Louga",
    region: "Louga",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire mobilisée dans le cadre du dispositif national OSCAR / INSP!R-Sénégal des 14 régions (représentée lors des sessions de remobilisation nationale, Bulletin n°3, page 4).",
    highlights: [
      "Participation active à la remobilisation nationale des 14 CVC (OSCAR / INSP!R-Sénégal)",
      "Collecte périodique de données communautaires sur les programmes de protection sociale",
      "Diffusion d'observations et recommandations aux autorités locales et OSC",
    ],
    image: r2MediaUrl("/bulletins/b3/p9_33.jpg"),
    lat: 15.6144,
    lng: -16.2286,
  },
  {
    id: "cvc-fatick",
    name: "CVC Fatick",
    region: "Fatick",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire implantée dans le cadre du système participatif des 14 CVC (OSCAR / INSP!R-Sénégal, Bulletin n°3, page 4) pour le suivi des programmes de protection sociale dans la région de Fatick.",
    highlights: [
      "Système de veille communautaire indépendant et participatif (OSCAR / INSP!R-Sénégal)",
      "Collecte de données locales et remontée des besoins vers la coordination nationale",
    ],
    image: r2MediaUrl("/bulletins/b3/p4_18.png"),
    lat: 14.339,
    lng: -16.411,
  },
  {
    id: "cvc-kaffrine",
    name: "CVC Kaffrine",
    region: "Kaffrine",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire du dispositif national des 14 CVC (OSCAR / INSP!R-Sénégal, Bulletin n°3, page 4), dédiée au suivi citoyen des mutuelles rurales et des filets sociaux à Kaffrine.",
    highlights: [
      "Suivi citoyen participatif des programmes de protection sociale (OSCAR / INSP!R-Sénégal)",
      "Production et partage d'observations à l'intention des autorités et citoyens",
    ],
    image: r2MediaUrl("/bulletins/b3/p10_36.jpg"),
    lat: 14.1059,
    lng: -15.5508,
  },
  {
    id: "cvc-tambacounda",
    name: "CVC Tambacounda",
    region: "Tambacounda",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire du réseau national des CVC (OSCAR / INSP!R-Sénégal, Bulletin n°3, page 4), mobilisée sur l'équité territoriale d'accès aux soins et aux programmes sociaux au Sénégal oriental.",
    highlights: [
      "Veille communautaire indépendante dans le dispositif national des CVC",
      "Remontée des défis d'accès aux soins et de protection sociale dans la région",
    ],
    image: r2MediaUrl("/bulletins/b3/p10_38.jpg"),
    lat: 13.7707,
    lng: -13.6673,
  },
  {
    id: "cvc-kolda",
    name: "CVC Kolda",
    region: "Kolda",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire implantée par le projet OSCAR en partenariat avec INSP!R-Sénégal (Bulletin n°3, page 4) pour le suivi participatif de la protection sociale et des mutuelles au Fouladou.",
    highlights: [
      "Collecte de données citoyennes sur l'effectivité des programmes sociaux à Kolda",
      "Coordination avec le réseau national des CVC d'INSP!R-Sénégal",
    ],
    image: r2MediaUrl("/bulletins/b3/p10_40.jpg"),
    lat: 12.8939,
    lng: -14.9412,
  },
  {
    id: "cvc-sedhiou",
    name: "CVC Sédhiou",
    region: "Sédhiou",
    status: "Cellule opérationnelle",
    summary:
      "Cellule régionale de veille communautaire du dispositif national des CVC (OSCAR / INSP!R-Sénégal, Bulletin n°3, page 4) assurant le suivi citoyen des gratuités sanitaires et des filets sociaux dans la région de Sédhiou.",
    highlights: [
      "Veille citoyenne et gestion de base de données communautaire (OSCAR / INSP!R-Sénégal)",
      "Dialogue entre acteurs locaux, OSC et citoyens sur les droits sociaux",
    ],
    image: r2MediaUrl("/bulletins/b3/p10_45.jpg"),
    lat: 12.7081,
    lng: -15.5569,
  },
];

export const BULLETINS_LIST = [
  {
    id: "bulletin-4",
    number: "N° 4",
    title: "Bulletin d'information INSP!R-Sénégal N°4 (2025-2026)",
    period: "2025 – Février 2026",
    pages: 15,
    pdfUrl: "/documents/bulletin-inspir-senegal-n4-2025-2026.pdf",
    coverImage: r2MediaUrl("/bulletins/b3_12.png"),
    description:
      "Éditorial du Président Moustapha Mbengue, auto-évaluation mi-parcours DGD, concertation nationale et intercontinentale 2027-2031, formation sur la transition juste, déploiement des CVC (Saint-Louis, Matam, Thiès, Kaolack, Diourbel, Ziguinchor), relecture critique de l'avant-projet de Loi d'orientation sur la protection sociale et atelier national de bilan 2022-2026.",
    highlights: [
      "Éditorial du Président : « La protection sociale n'est pas un privilège, c'est un droit humain ! »",
      "Dossier spécial : Les Cellules de Veille Citoyenne (CVC) & le Rapport alternatif de Saint-Louis",
      "Tribunes présidentielles : Transition juste & Avant-projet de Loi d'Orientation (Sénégal 2050)",
      "Préparation du nouveau programme stratégique quinquennal 2027-2031 (#INSPIRSénégal2027_2031)",
    ],
  },
  {
    id: "bulletin-3",
    number: "N° 3",
    title: "Bulletin d'information INSP!R-Sénégal N°3 (2024-2025)",
    period: "Juillet 2024 – Janvier 2025",
    pages: 10,
    pdfUrl: "/documents/bulletin-inspir-senegal-n3-2025.pdf",
    coverImage: r2MediaUrl("/bulletins/b3/p2_12.jpg"),
    description:
      "Mission stratégique de WSM au Sénégal (M. Ilère Ngongang et M. Valère Pihoun Koffi), réunion du Comité technique au GRAIM, remobilisation des 14 CVC (projet OSCAR), visite d'échange genre au ROP à Kaolack, étude nationale sur l'employabilité des jeunes, rencontre Ministre de la Famille – Parlementaires, et structuration des 5 groupes thématiques à la CNTS.",
    highlights: [
      "Mission d'appui stratégique WSM Afrique de l'Ouest & Continental (juillet 2024)",
      "Remobilisation des 14 Cellules de Veille Communautaire (CVC) dans les 14 régions",
      "Étude nationale sur les mécanismes d'employabilité des jeunes (Thiès, oct. & déc. 2024)",
      "Définition des rôles et missions des 5 groupes thématiques d'INSP!R-Sénégal à la CNTS",
    ],
  },
];
