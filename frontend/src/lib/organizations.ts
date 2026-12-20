// Réseau INSP!R Sénégal, organismes officiels (Cahier des charges v2.0 §9, §11.2 et liste validée)
// Données vérifiées issues des bulletins d'information n°3 & n°4 d'INSP!R Sénégal et des sources officielles.

export type OrgCategory = "ALLIE" | "MEMBRE_ACTIF" | "PARTENAIRE" | "INSTITUTIONNEL";

export interface Organization {
  slug: string;
  name: string;
  displayName: string;
  shortName?: string;
  initials: string;
  category: OrgCategory;
  logoUrl?: string;
  logoStatus: "confirmed" | "extracted_bulletin" | "to_confirm";
  sourceLabel: string;
  website?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  region: string;
  address?: string;
  phone?: string;
  email?: string;
  thematic: string;
  thematicGroup?: string;
  description: string;
  mission: string;
  president?: { name: string; role: string; photoUrl?: string };
  focalPoint?: { name: string; role: string; photoUrl?: string };
  joinedYear?: string;
  lat: number;
  lng: number;
  needsValidation?: boolean;
  relatedSlugs: string[];
}

export const CATEGORY_LABELS: Record<OrgCategory, string> = {
  ALLIE: "Allié",
  MEMBRE_ACTIF: "Membre actif",
  PARTENAIRE: "Partenaire",
  INSTITUTIONNEL: "Institutionnel",
};

export const ORGANIZATIONS: Organization[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // 1. ALLIÉS (11 organismes)
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "anhms",
    name: "Association nationale des handicapés moteurs du Sénégal",
    displayName: "Association nationale des handicapés moteurs du Sénégal",
    shortName: "ANHMS",
    initials: "AN",
    category: "ALLIE",
    logoUrl: "/logos/anhms.png",
    logoStatus: "confirmed",
    sourceLabel: "Logo officiel ANHMS (Association nationale des handicapés moteurs du Sénégal)",
    website: "https://www.au-senegal.com/IMG/article_PDF/ANHMS-Association-nationale-des.pdf",
    region: "Dakar",
    address: "Dakar, Sénégal (action nationale)",
    phone: "(+221) 33 824 12 18",
    thematic: "Handicap & inclusion sociale",
    thematicGroup: "Genre, inclusion sociale et environnement",
    description:
      "L'Association nationale des handicapés moteurs du Sénégal (ANHMS) défend les droits, l'autonomie, l'accessibilité et l'accès universel aux soins et à la protection sociale des personnes en situation de handicap moteur à travers le Sénégal.",
    mission:
      "Promouvoir l'inclusion socio-économique et garantir l'accès effectif aux dispositifs de couverture maladie et de solidarité nationale pour les personnes vivant avec un handicap moteur.",
    president: {
      name: "Boubacar KANE",
      role: "Président de l'ANHMS",
    },
    joinedYear: "2022",
    lat: 14.7167,
    lng: -17.4677,
    relatedSlugs: ["graim", "unamusc", "fnpvh", "dgpsn", "mfs"],
  },
  {
    slug: "cnas",
    name: "Conseil national des aînés du Sénégal",
    displayName: "Conseil national des aînés du Sénégal",
    shortName: "CNAS",
    initials: "CN",
    category: "ALLIE",
    logoUrl: "/logos/cnas.png",
    logoStatus: "confirmed",
    needsValidation: false,
    sourceLabel: "Logo officiel du Conseil national des aînés du Sénégal (CNAS, L'élan vital)",
    website: "https://cnasene.com/",
    region: "Dakar",
    address: "Dakar, Sénégal",
    phone: "(+221) 33 885 44 11",
    thematic: "Personnes âgées, retraites & gériatrie",
    thematicGroup: "Assurance santé et protection sociale",
    description:
      "Le Conseil national des aînés du Sénégal (CNAS) fédère les associations de personnes âgées et retraitées autour de la défense du droit à une pension digne, à la prise en charge gériatrique (Plan Sésame) et au vieillissement actif.",
    mission:
      "Défendre les droits sociaux et sanitaires des aînés du Sénégal et renforcer les mécanismes de solidarité intergénérationnelle.",
    president: {
      name: "Mame Birame FAYE",
      role: "Président du Conseil National des Aînés du Sénégal (CNAS)",
    },
    focalPoint: {
      name: "Arame Guèye NDIAYE",
      role: "Présidente du Comité National des Femmes du CNAS",
    },
    joinedYear: "2022",
    lat: 14.6937,
    lng: -17.4441,
    relatedSlugs: ["cnts", "unamusc", "dgpsn"],
  },
  {
    slug: "fafs",
    name: "FAFS, Association des Badienes Gox",
    displayName: "FAFS, Association des Badienes Gox",
    shortName: "FAFS",
    initials: "Fé",
    category: "ALLIE",
    logoUrl: "/logos/fafs.png",
    logoStatus: "confirmed",
    needsValidation: false,
    sourceLabel: "Logo officiel Fédération des Associations Féminines du Sénégal (FAFS)",
    region: "Dakar",
    address: "Sicap Ryland, Cité Bakary II, Villa Aline Sitoë Diatta, Sacré-Cœur 3 VDN, BP 5967 Dakar-Fann",
    phone: "(+221) 33 827 22 54",
    email: "fafsnationale@yahoo.fr",
    thematic: "Santé maternelle, femmes & relais communautaires",
    thematicGroup: "Genre, inclusion sociale et environnement",
    description:
      "Les Badienes Gox (marraines de quartier) et la Fédération des Associations Féminines du Sénégal constituent un pilier communautaire essentiel pour l'accompagnement des femmes, la santé maternelle et infantile, et l'orientation des ménages vers les mutuelles de santé et la CSU.",
    mission:
      "Sensibiliser, accompagner et mobiliser les familles dans les quartiers et villages pour l'adhésion aux mutuelles de santé et la protection maternelle et infantile.",
    president: {
      name: "Mme Abibatou NDIAYE",
      role: "Présidente de la FAFS / Coordination des Badienes Gox",
    },
    joinedYear: "2022",
    lat: 14.7319,
    lng: -17.4572,
    relatedSlugs: ["unamusc", "rop", "graim", "mfs"],
  },
  {
    slug: "fvt",
    name: "Fédération des vélo-taxis",
    displayName: "Fédération des vélo-taxis",
    shortName: "FVT",
    initials: "FD",
    category: "ALLIE",
    logoStatus: "to_confirm",
    needsValidation: true,
    sourceLabel: "En attente du logo officiel (cahier des charges §11.2)",
    region: "Thiès",
    address: "Thiès & Kaolack, Sénégal",
    thematic: "Transporteurs & travailleurs de l'économie informelle",
    thematicGroup: "Économie informelle, apprentissage et insertion professionnelle",
    description:
      "Organisation professionnelle regroupant les conducteurs et acteurs du transport de proximité (vélo-taxis, motos-taxis), engagée avec INSP!R Sénégal pour l'extension de la sécurité sociale et de l'assurance maladie aux travailleurs du secteur informel.",
    mission:
      "Organiser, formaliser et protéger socialement les travailleurs du transport de proximité face aux risques professionnels et sanitaires.",
    president: {
      name: "Ousmane BA",
      role: "Représentant des conducteurs de vélo-taxis",
    },
    joinedYear: "2023",
    lat: 14.791,
    lng: -16.9359,
    relatedSlugs: ["graim", "cnts", "udts", "aje"],
  },
  {
    slug: "fnpvh",
    name: "Fédération nationale des personnes vivant avec un handicap",
    displayName: "Fédération nationale des personnes vivant avec un handicap",
    shortName: "FNPVH",
    initials: "FN",
    category: "ALLIE",
    logoStatus: "to_confirm",
    needsValidation: true,
    sourceLabel: "En attente du logo officiel (cahier des charges §11.2)",
    region: "Dakar",
    address: "Dakar, Sénégal (couverture nationale)",
    thematic: "Droits des personnes handicapées & Carte d'égalité des chances",
    thematicGroup: "Genre, inclusion sociale et environnement",
    description:
      "Fédération nationale œuvrant pour l'application effective de la Loi d'orientation sociale et la généralisation de la Carte d'égalité des chances au profit des personnes vivant avec un handicap.",
    mission:
      "Plaider pour l'accès universel à la santé, à l'éducation, à l'emploi décent et aux filets sociaux pour toutes les personnes en situation de handicap au Sénégal.",
    president: {
      name: "Moussa THIARÉ",
      role: "Président de la Fédération faîtière des personnes handicapées",
    },
    joinedYear: "2022",
    lat: 14.705,
    lng: -17.455,
    relatedSlugs: ["anhms", "dgpsn", "mfs", "unamusc"],
  },
  {
    slug: "fnms",
    name: "FNMS, Fédération nationale des mutuelles de santé",
    displayName: "FNMS, Fédération nationale des mutuelles de santé",
    shortName: "FNMS",
    initials: "FN",
    category: "ALLIE",
    logoStatus: "to_confirm",
    needsValidation: true,
    sourceLabel: "En attente du logo officiel (cahier des charges §11.2)",
    region: "Dakar",
    address: "Dakar, Sénégal (réseau national de mutuelles)",
    thematic: "Mutualité de santé & Couverture Sanitaire Universelle (CSU)",
    thematicGroup: "Assurance santé et protection sociale",
    description:
      "La Fédération nationale des mutuelles de santé (FNMS) regroupe les unions et mutuelles de santé du Sénégal et porte le plaidoyer pour la pérennisation financière de la Couverture Sanitaire Universelle (CSU).",
    mission:
      "Renforcer la gouvernance, la viabilité technique et le remboursement diligent des prestations des mutuelles de santé au bénéfice des populations.",
    president: {
      name: "Aboubacry SARR",
      role: "Président de la Fédération Nationale des Mutuelles de Santé (FNMS)",
    },
    joinedYear: "2022",
    lat: 14.725,
    lng: -17.46,
    relatedSlugs: ["unamusc", "graim", "mcb", "rop"],
  },
  {
    slug: "miftah",
    name: "MIFTAH, Coopérative Fédérative Multifonctionnelle",
    displayName: "MIFTAH",
    shortName: "MIFTAH",
    initials: "M",
    category: "ALLIE",
    logoStatus: "to_confirm",
    needsValidation: true,
    sourceLabel: "En attente du logo officiel (cahier des charges §11.2)",
    website: "https://miftahcoop.org/",
    region: "Dakar",
    address: "Liberté 6 sur la VDN, Dakar, Sénégal",
    thematic: "Coopérative, finance solidaire & économie sociale",
    thematicGroup: "Économie informelle, apprentissage et insertion professionnelle",
    description:
      "MIFTAH est une coopérative fédérative multifonctionnelle d'économie sociale et solidaire accompagnant l'autonomisation économique, l'épargne solidaire et la protection sociale des acteurs économiques et des jeunes au Sénégal.",
    mission:
      "Développer des mécanismes coopératifs et solidaires facilitant l'inclusion financière et sociale des travailleurs et entrepreneurs.",
    president: {
      name: "Ibrahima DIONE",
      role: "Président Directeur Général de la Coopérative MIFTAH",
    },
    focalPoint: {
      name: "Awa Sow MARONE",
      role: "Vice-Présidente / Secrétaire Générale en charge du genre et de la protection sociale",
    },
    joinedYear: "2023",
    lat: 14.74,
    lng: -17.43,
    relatedSlugs: ["graim", "aje", "enda"],
  },
  {
    slug: "pbt",
    name: "Professionnels du bois de Thiès",
    displayName: "Professionnels du bois de Thiès",
    shortName: "PBT",
    initials: "PD",
    category: "ALLIE",
    logoStatus: "to_confirm",
    needsValidation: true,
    sourceLabel: "En attente du logo officiel (cahier des charges §11.2)",
    region: "Thiès",
    address: "Chambre des Métiers / Village artisanal de Thiès, Sénégal",
    thematic: "Artisanat, menuiserie & apprentissage des jeunes",
    thematicGroup: "Économie informelle, apprentissage et insertion professionnelle",
    description:
      "Regroupement des artisans et professionnels de la filière bois de Thiès, très impliqué dans les ateliers d'INSP!R Sénégal sur l'employabilité des jeunes, la sécurité au travail et la protection sociale des artisans et apprentis.",
    mission:
      "Améliorer les conditions de travail, la formation professionnelle des jeunes apprentis et l'accès à la couverture maladie et aux retraites des artisans du bois.",
    president: {
      name: "Assane DIOP",
      role: "Représentant de la filière bois au Village artisanal de Thiès",
    },
    joinedYear: "2023",
    lat: 14.7886,
    lng: -16.926,
    relatedSlugs: ["graim", "aje", "anpej", "cnts"],
  },
  {
    slug: "udts",
    name: "UDTS, Union démocratique des travailleurs du Sénégal",
    displayName: "UDTS, Union démocratique des travailleurs du Sénégal",
    shortName: "UDTS",
    initials: "UD",
    category: "ALLIE",
    logoUrl: "/logos/udts.png",
    logoStatus: "confirmed",
    needsValidation: false,
    sourceLabel: "Logo officiel Union Démocratique des Travailleurs du Sénégal (UDTS)",
    website: "https://www.senegel.org/fr/mouvements/union",
    region: "Dakar",
    address: "B.P. 7124, Médina / Pikine Tally Bou Bess, Dakar, Sénégal",
    phone: "(+221) 33 834 05 95",
    email: "udts@sentoo.sn",
    thematic: "Syndicalisme, travail décent & formalisation",
    thematicGroup: "Formalisation et syndicalisation",
    description:
      "Centrale syndicale sénégalaise engagée aux côtés d'INSP!R Sénégal (notamment dans les ateliers sur l'employabilité des jeunes et la réforme du cadre légal de la protection sociale) pour défendre le travail décent et la syndicalisation des travailleurs de l'informel.",
    mission:
      "Défendre les droits matériels et moraux des travailleurs des secteurs formel et informel et promouvoir le dialogue social tripartisme.",
    president: {
      name: "Marième Ba KONATÉ",
      role: "Secrétaire Générale de l'UDTS",
    },
    joinedYear: "2022",
    lat: 14.689,
    lng: -17.448,
    relatedSlugs: ["cnts", "aje", "graim", "wsm"],
  },
  {
    slug: "anpej",
    name: "ANPEJ, Agence nationale pour la promotion de l'emploi des jeunes",
    displayName: "ANPEJ, Agence nationale pour la promotion de l'emploi des jeunes",
    shortName: "ANPEJ",
    initials: "ANPEJ",
    category: "ALLIE",
    logoUrl: "/logos/anpej.png",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel de l'ANPEJ (anpej.sn)",
    website: "https://anpej.sn/",
    region: "Dakar",
    address: "Immeuble ANPEJ, Voie de Dégagement Nord (VDN), Dakar, Sénégal",
    phone: "(+221) 33 869 19 90",
    thematic: "Emploi des jeunes, auto-emploi & insertion professionnelle",
    thematicGroup: "Économie informelle, apprentissage et insertion professionnelle",
    description:
      "Structure nationale de référence pour la promotion de l'emploi et de l'auto-emploi des jeunes au Sénégal, associée aux travaux d'INSP!R Sénégal sur l'étude relative aux mécanismes d'employabilité des jeunes (Bulletin n°3).",
    mission:
      "Accompagner l'insertion professionnelle, l'entrepreneuriat et le renforcement des compétences des jeunes chercheurs d'emploi au Sénégal.",
    president: {
      name: "Direction Générale ANPEJ",
      role: "Direction générale de l'Agence",
    },
    joinedYear: "2024",
    lat: 14.712,
    lng: -17.471,
    relatedSlugs: ["aje", "graim", "pbt", "udts", "cnts"],
  },
  {
    slug: "enda",
    name: "Enda Graf Sahel",
    displayName: "Enda Graf Sahel",
    shortName: "Enda",
    initials: "ENDA",
    category: "ALLIE",
    logoUrl: "/logos/enda.png",
    logoStatus: "confirmed",
    sourceLabel: "Réseau international Enda Graf Sahel (enda.sn)",
    website: "https://www.enda.sn/",
    region: "Dakar",
    address: "Complexe Sicap Point E, Dakar, Sénégal",
    phone: "(+221) 33 825 40 40",
    thematic: "Développement durable, transition juste & protection sociale",
    thematicGroup: "Genre, inclusion sociale et environnement",
    description:
      "Organisation internationale basée à Dakar œuvrant pour le développement durable, l'économie populaire, la santé communautaire et l'articulation entre transition écologique juste et protection sociale.",
    mission:
      "Appuyer les dynamiques citoyennes et communautaires pour un développement endogène, inclusif et respectueux de l'environnement.",
    president: {
      name: "Emmanuel NDIONE",
      role: "Coordonnateur Général Enda Graf Sahel",
    },
    joinedYear: "2023",
    lat: 14.698,
    lng: -17.462,
    relatedSlugs: ["graim", "rop", "wsm", "aje"],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 2. MEMBRES ACTIFS (5 organisations clés du réseau INSP!R Sénégal)
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "aje",
    name: "AJE, Action Jeunesse et Environnement",
    displayName: "AJE, Action Jeunesse et Environnement",
    shortName: "AJE",
    initials: "AJE",
    category: "MEMBRE_ACTIF",
    logoUrl: "/logos/aje.png",
    logoStatus: "confirmed",
    sourceLabel: "Logo officiel extrait des bulletins d'information",
    region: "Thiès",
    address: "Siège AJE, Daral Peulh / Dakar & Thiès, Sénégal",
    phone: "(+221) 33 837 14 00 / (+221) 77 645 82 11",
    email: "ajesenegal@gmail.com",
    thematic: "Jeunesse, environnement, employabilité & insertion professionnelle",
    thematicGroup: "Économie informelle, apprentissage et insertion professionnelle",
    description:
      "Membre actif pilier d'INSP!R Sénégal, Action Jeunesse et Environnement (AJE) œuvre pour l'environnement, la formation, l'employabilité et l'insertion socio-professionnelle des jeunes. AJE a notamment accueilli à Daral Peulh la rencontre stratégique du réseau du 22 décembre 2025.",
    mission:
      "Promouvoir l'engagement des jeunes pour l'environnement, leur employabilité décente et leur accès à la protection sociale.",
    president: {
      name: "Judith MUKAMANA",
      role: "Coordonnatrice d'Action Jeunesse et Environnement (AJE)",
      photoUrl: "/bulletins/b15_60.jpg",
    },
    focalPoint: {
      name: "Pascaline Mylia DIATTA",
      role: "Point focal AJE au sein d'INSP!R Sénégal",
      photoUrl: "/bulletins/b15_57.jpg",
    },
    joinedYear: "2016",
    lat: 14.805,
    lng: -17.02,
    relatedSlugs: ["graim", "cnts", "unamusc", "rop", "wsm", "dgd", "anpej"],
  },
  {
    slug: "cnts",
    name: "CNTS, Confédération nationale des travailleurs du Sénégal",
    displayName: "CNTS, Confédération nationale des travailleurs du Sénégal",
    shortName: "CNTS",
    initials: "CNTS",
    category: "MEMBRE_ACTIF",
    logoUrl: "/logos/cnts.jpg",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel de la CNTS (cnts.sn)",
    website: "https://cnts.sn/",
    region: "Dakar",
    address: "7, Avenue Lamine Guèye, Dakar, Sénégal",
    phone: "(+221) 33 821 72 26",
    thematic: "Syndicat, droits des travailleurs & dialogue social",
    thematicGroup: "Formalisation et syndicalisation",
    description:
      "Première centrale syndicale du Sénégal et membre actif d'INSP!R Sénégal, la CNTS héberge régulièrement les sessions intercontinentales et les ateliers des groupes thématiques du réseau, portant le plaidoyer syndical pour l'extension de la protection sociale à l'économie informelle.",
    mission:
      "Défendre les droits des travailleurs formels et informels, promouvoir le travail décent et garantir des retraites et une couverture sociale universelles.",
    president: {
      name: "Mody GUIRO",
      role: "Secrétaire général de la CNTS",
    },
    focalPoint: {
      name: "Seynabou GUEYE",
      role: "Représentante & point focal CNTS au sein d'INSP!R Sénégal",
    },
    joinedYear: "2016",
    lat: 14.6728,
    lng: -17.438,
    relatedSlugs: ["graim", "aje", "unamusc", "rop", "udts", "wsm", "dgd"],
  },
  {
    slug: "graim",
    name: "GRAIM, Groupe de recherche et d'appui aux initiatives mutualistes",
    displayName: "GRAIM, Groupe de recherche et d'appui aux initiatives mutualistes",
    shortName: "GRAIM",
    initials: "GRAIM",
    category: "MEMBRE_ACTIF",
    logoUrl: "/logos/graim.png",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel du GRAIM (graim.sn)",
    website: "https://www.graim.sn/",
    region: "Thiès",
    address: "Quartier Carrière Thiès, avenue Abdou Aziz Sy Dabakh, rue 1, villa n°59, B.P. 3055, Thiès",
    phone: "(+221) 33 951 47 69 / (+221) 77 554 56 80",
    email: "graim@graim.sn",
    thematic: "Coordination nationale INSP!R, mutualité et gouvernance locale",
    thematicGroup: "Action politique et cadre légal",
    description:
      "Structure assurant le secrétariat technique et la coordination nationale d'INSP!R Sénégal à Thiès, le GRAIM accompagne depuis plus de 25 ans les mutuelles de santé, les collectivités territoriales et les Cellules de Veille Citoyenne (CVC) dans le suivi citoyen des politiques publiques de protection sociale.",
    mission:
      "Appuyer les initiatives mutualistes, la gouvernance locale participative et coordonner le plaidoyer national du réseau INSP!R Sénégal.",
    president: {
      name: "André Demba WADE",
      role: "Secrétaire Général du GRAIM & PCA de l'UNAMUSC",
      photoUrl: "/bulletins/b15_68.jpg",
    },
    focalPoint: {
      name: "Antoinette Khady MBAYE & Diao DIOP",
      role: "Point focal GRAIM & Point focal Genre",
      photoUrl: "/bulletins/b15_63.jpg",
    },
    joinedYear: "2016",
    lat: 14.7914,
    lng: -16.9256,
    relatedSlugs: ["aje", "cnts", "unamusc", "rop", "wsm", "mcb", "dgd", "fnms"],
  },
  {
    slug: "unamusc",
    name: "UNAMUSC, Union nationale des mutuelles de santé communautaires du Sénégal",
    displayName: "UNAMUSC, Union nationale des mutuelles de santé communautaires",
    shortName: "UNAMUSC",
    initials: "UNAMUSC",
    category: "MEMBRE_ACTIF",
    logoUrl: "/logos/unamusc.jpg",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel de l'UNAMUSC (unamusc.sn)",
    website: "https://www.unamusc.sn/",
    region: "Kaolack",
    address: "Quartier Ndorong (en face de l'ancienne pharmacie Taba Ngoye), Lot n° 986, Kaolack, Sénégal",
    phone: "(+221) 33 941 92 32",
    email: "unamusc@unamusc.sn",
    thematic: "Mutuelles de santé communautaires & CSU",
    thematicGroup: "Assurance santé et protection sociale",
    description:
      "Faîtière nationale des mutuelles de santé communautaires du Sénégal et membre actif d'INSP!R Sénégal, l'UNAMUSC a son siège national à Kaolack et mobilise les acteurs mutualistes sur l'ensemble des 14 régions pour rendre effective la Couverture Sanitaire Universelle (CSU).",
    mission:
      "Fédérer, professionnaliser et défendre les mutuelles de santé communautaires pour garantir l'accès financier aux soins de santé de toutes les populations.",
    president: {
      name: "André Demba WADE",
      role: "Président du Conseil d'Administration (PCA) de l'UNAMUSC / SG du GRAIM",
      photoUrl: "/bulletins/b15_68.jpg",
    },
    focalPoint: {
      name: "Aboulaye THIAW",
      role: "Point focal UNAMUSC au sein d'INSP!R Sénégal",
      photoUrl: "/bulletins/b15_55.jpg",
    },
    joinedYear: "2016",
    lat: 14.155,
    lng: -16.075,
    relatedSlugs: ["graim", "cnts", "aje", "rop", "fnms", "mcb", "wsm", "dgd"],
  },
  {
    slug: "rop",
    name: "ROP, Réseau Oyofal Paj",
    displayName: "ROP, Réseau Oyofal Paj",
    shortName: "ROP",
    initials: "ROP",
    category: "MEMBRE_ACTIF",
    logoUrl: "/logos/rop.jpg",
    logoStatus: "confirmed",
    sourceLabel: "Logo officiel extrait des bulletins d'information n° 3 et n° 4",
    region: "Kaolack",
    address: "Siège ROP / APROFES, Kaolack, Sénégal",
    phone: "(+221) 33 941 28 60",
    thematic: "Santé communautaire, genre & mutuelles rurales",
    thematicGroup: "Genre, inclusion sociale et environnement",
    description:
      "Basé à Kaolack et porté en étroite synergie avec l'APROFES, le Réseau Oyofal Paj (ROP) est un membre actif historique d'INSP!R Sénégal spécialisé dans la mutualité de santé rurale et l'intégration transversale du genre (hôte de la visite d'échange et d'apprentissage du 19 septembre 2024).",
    mission:
      "Faciliter l'accès aux soins de santé primaires et promouvoir l'égalité de genre et l'autonomisation des femmes dans le bassin arachidier.",
    president: {
      name: "Lobé CISSOKHO",
      role: "Coordinatrice du Réseau Oyofal Paj (ROP)",
      photoUrl: "/bulletins/b15_67.jpg",
    },
    focalPoint: {
      name: "Aminata",
      role: "Point focal ROP au sein d'INSP!R Sénégal",
      photoUrl: "/bulletins/b15_65.jpg",
    },
    joinedYear: "2018",
    lat: 14.152,
    lng: -16.0726,
    relatedSlugs: ["graim", "unamusc", "aje", "cnts", "fafs", "wsm"],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 3. PARTENAIRES (3 partenaires internationaux, coopération belge)
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "wsm",
    name: "WSM, We Social Movements",
    displayName: "WSM, We Social Movements",
    shortName: "WSM",
    initials: "WSM",
    category: "PARTENAIRE",
    logoUrl: "/logos/wsm.jpg",
    logoStatus: "confirmed",
    sourceLabel: "Identité visuelle officielle de WSM (wsm.be)",
    website: "https://www.wsm.be/",
    secondaryUrl: "https://www.wsm.be/files/files/divers/WSM_GUIDELINES_190419-FR.pdf",
    secondaryLabel: "Guide d'identité visuelle WSM",
    region: "International (Belgique)",
    address: "Chaussée de Haecht 579, 1031 Bruxelles, Belgique",
    thematic: "Coopération internationale, mouvements sociaux & travail décent",
    description:
      "Partenaire stratégique historique d'INSP!R Sénégal et d'INSP!R International, We Social Movements (WSM) accompagne techniquement et financièrement les organisations membres dans le cadre du programme quinquennal WSM/DGD 2022-2026 et de la préparation du cycle 2027-2031.",
    mission:
      "Renforcer les mouvements sociaux et réseaux multi-acteurs en Afrique, Asie et Amérique latine pour défendre le droit au travail décent et à la protection sociale universelle.",
    president: {
      name: "Valère PIHOUN KOFFI & Ilère NGONGANG",
      role: "Coordinateur continental & Gestionnaire de programmes Afrique de l'Ouest WSM",
    },
    joinedYear: "2008",
    lat: 50.8503,
    lng: 4.3517,
    relatedSlugs: ["graim", "cnts", "aje", "unamusc", "rop", "mcb", "dgd", "inspir-int"],
  },
  {
    slug: "mcb",
    name: "Mutualité Chrétienne de Belgique",
    displayName: "Mutualité Chrétienne de Belgique",
    shortName: "MC",
    initials: "MC",
    category: "PARTENAIRE",
    logoUrl: "/logos/mcb.jpg",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel de la Mutualité Chrétienne (mc.be)",
    website: "https://www.mc.be/",
    region: "International (Belgique)",
    address: "Bruxelles, Belgique",
    thematic: "Coopération mutualiste & assurance santé solidaire",
    description:
      "Première mutualité de santé de Belgique, la Mutualité Chrétienne soutient aux côtés de WSM le développement et la professionnalisation des mouvements mutualistes sénégalais (GRAIM, UNAMUSC, ROP, FNMS).",
    mission:
      "Promouvoir la solidarité sanitaire internationale et le partage d'expertise mutualiste pour une couverture santé universelle accessible à tous.",
    joinedYear: "2016",
    lat: 50.8466,
    lng: 4.3528,
    relatedSlugs: ["wsm", "dgd", "graim", "unamusc", "fnms"],
  },
  {
    slug: "dgd",
    name: "DGD, Direction générale de la coopération au développement et de l'aide humanitaire de Belgique",
    displayName: "Coopération belge au développement (DGD)",
    shortName: "DGD",
    initials: "DGD",
    category: "PARTENAIRE",
    logoUrl: "/logos/dgd-official.svg",
    logoStatus: "confirmed",
    sourceLabel: "Site officiel de la coopération belge au développement",
    website:
      "https://diplomatie.belgium.be/fr/politique/cooperation-au-developpement-et-aide-humanitaire/qui-sommes-nous/notre-organisation",
    region: "International (Belgique)",
    address: "SPF Affaires étrangères, Rue des Petits Carmes 15, 1000 Bruxelles, Belgique",
    thematic: "Financement public au développement (Programmes 2022-2026 & 2027-2031)",
    description:
      "Partenaire financier institutionnel du programme quinquennal DGD/WSM (2022-2026 et futur quinquennat 2027-2031), la DGD soutient les actions de plaidoyer, de renforcement de capacités et de veille citoyenne d'INSP!R Sénégal et de ses organisations partenaires.",
    mission:
      "Soutenir le développement humain durable, la défense des droits sociaux et la réduction des inégalités par la coopération internationale.",
    joinedYear: "2017",
    lat: 50.8388,
    lng: 4.3555,
    relatedSlugs: ["wsm", "mcb", "graim", "cnts", "aje", "unamusc"],
  },
  {
    slug: "ue",
    name: "Union européenne (Délégation de l'Union européenne au Sénégal)",
    displayName: "Union européenne",
    shortName: "UE",
    initials: "UE",
    category: "PARTENAIRE",
    logoUrl: "/logos/inspir.png",
    logoStatus: "to_confirm",
    sourceLabel: "Partenaire institutionnel et technique international",
    website: "https://www.eeas.europa.eu/delegations/senegal_fr",
    region: "International / Dakar",
    address: "Route des Almadies, Dakar, Sénégal",
    thematic: "Protection sociale, gouvernance citoyenne, droits humains & cohésion sociale",
    description:
      "Partenaire stratégique d'INSP!R Sénégal et de la société civile sénégalaise, l'Union européenne accompagne les dynamiques de renforcement de la protection sociale inclusive, de dialogue politique multi-acteurs et de veille citoyenne.",
    mission:
      "Soutenir le développement durable, l'inclusion sociale, les droits humains et la gouvernance démocratique en partenariat avec le Sénégal et ses organisations de la société civile.",
    joinedYear: "2020",
    lat: 14.745,
    lng: -17.514,
    relatedSlugs: ["graim", "cnts", "aje", "unamusc", "rop", "wsm", "dgd", "sen-csu"],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 4. PARTENAIRES INSTITUTIONNELS & RÉSEAUX INTERNATIONAUX
  // ══════════════════════════════════════════════════════════════════════════
  {
    slug: "sen-csu",
    name: "SEN-CSU, Agence nationale de la Couverture sanitaire universelle",
    displayName: "SEN-CSU (Couverture sanitaire universelle)",
    shortName: "SEN-CSU",
    initials: "CSU",
    category: "INSTITUTIONNEL",
    logoUrl: "/logos/dgpsn.png",
    logoStatus: "to_confirm",
    sourceLabel: "Institution nationale, Couverture sanitaire universelle au Sénégal",
    website: "https://www.agencemu.sn/",
    region: "Dakar",
    address: "Dakar, Sénégal",
    thematic: "Couverture sanitaire universelle (CSU), mutuelles de santé & gratuités de soins",
    thematicGroup: "Assurance santé et protection sociale",
    description:
      "Partenaire institutionnel clé d'INSP!R Sénégal pour la généralisation de la Couverture sanitaire universelle (CSU), la consolidation des mutuelles de santé communautaires et le suivi effectif des politiques de gratuité des soins.",
    mission:
      "Piloter la politique nationale de Couverture sanitaire universelle au Sénégal en articulation avec les mutuelles de santé, les collectivités territoriales et les structures sanitaires.",
    joinedYear: "2018",
    lat: 14.7167,
    lng: -17.4677,
    relatedSlugs: ["unamusc", "graim", "rop", "fnms", "dgpsn", "mfs", "ue"],
  },
  {
    slug: "rpps",
    name: "Réseau des Parlementaires pour la Protection Sociale (RPPS)",
    displayName: "Réseau des Parlementaires (Protection sociale)",
    shortName: "Parlementaires",
    initials: "RPPS",
    category: "INSTITUTIONNEL",
    logoUrl: "/logos/mfs.png",
    logoStatus: "to_confirm",
    sourceLabel: "Bulletin n°3 INSP!R-Sénégal (page 7)",
    website: "https://www.assemblee-nationale.sn/",
    region: "Dakar",
    address: "Assemblée nationale, Place Soweto, Dakar, Sénégal",
    thematic: "Plaidoyer législatif, Loi d'orientation & allocations budgétaires",
    thematicGroup: "Action politique et cadre légal",
    description:
      "Partenaire institutionnel législatif engagé aux côtés d'INSP!R Sénégal et du Ministère de la Famille et des Solidarités (audience du 12 août 2024, Bulletin n°3 p.7) pour renforcer le cadre légal et budgétaire de la protection sociale au Sénégal.",
    mission:
      "Porter à l'Assemblée nationale les lois et dotations budgétaires en faveur de la protection sociale universelle et des groupes vulnérables.",
    joinedYear: "2024",
    lat: 14.663,
    lng: -17.436,
    relatedSlugs: ["mfs", "dgpsn", "graim", "cnts", "unamusc"],
  },
  {
    slug: "oscar",
    name: "Programme OSCAR (Appui aux OSC et Veille Citoyenne)",
    displayName: "Programme OSCAR (Veille citoyenne CVC)",
    shortName: "OSCAR",
    initials: "OSCAR",
    category: "PARTENAIRE",
    logoUrl: "/logos/inspir.png",
    logoStatus: "to_confirm",
    sourceLabel: "Bulletin n°3 INSP!R-Sénégal (page 4)",
    website: "https://www.graim.sn/",
    region: "National",
    address: "Sénégal (dispositif national des Cellules de veille citoyenne)",
    thematic: "Veille communautaire, redevabilité citoyenne & suivi des politiques sociales",
    thematicGroup: "Action politique et cadre légal",
    description:
      "Programme partenaire ayant implanté et appuyé techniquement, avec son réceptacle INSP!R Sénégal, le dispositif indépendant et participatif des Cellules de veille citoyenne (CVC) dans les régions du Sénégal (Bulletin n°3, page 4).",
    mission:
      "Renforcer les capacités des organisations de la société civile et des communautés pour le suivi citoyen indépendant des politiques publiques.",
    joinedYear: "2023",
    lat: 14.791,
    lng: -16.9256,
    relatedSlugs: ["graim", "unamusc", "rop", "ue", "wsm"],
  },
  {
    slug: "dgpsn",
    name: "DGPSN, Délégation générale à la protection sociale et à la solidarité nationale",
    displayName: "DGPSN, Délégation générale à la protection sociale et à la solidarité nationale",
    shortName: "DGPSN",
    initials: "DGPSN",
    category: "INSTITUTIONNEL",
    logoUrl: "/logos/dgpsn.png",
    logoStatus: "confirmed",
    sourceLabel: "Institution nationale, Présidence / Gouvernement du Sénégal",
    website: "https://www.sec.gouv.sn/",
    region: "Dakar",
    address: "Immeuble DGPSN, Dakar, Sénégal",
    thematic: "Politiques publiques, Registre National Unique (RNU) & Loi d'orientation",
    thematicGroup: "Action politique et cadre légal",
    description:
      "Interlocuteur institutionnel majeur d'INSP!R Sénégal pour les tables rondes multi-acteurs et la relecture critique de l'avant-projet de Loi d'Orientation relative à la Protection sociale en cohérence avec le Référentiel Sénégal 2050.",
    mission:
      "Coordonner la Stratégie Nationale de Protection Sociale (SNPS), le Registre National Unique (RNU) et les filets sociaux au Sénégal.",
    president: {
      name: "Aminata SOW",
      role: "Déléguée Générale à la Protection Sociale et à la Solidarité Nationale",
    },
    joinedYear: "2018",
    lat: 14.6928,
    lng: -17.4467,
    relatedSlugs: ["graim", "unamusc", "cnts", "mfs", "anhms", "fnpvh", "cnas"],
  },
  {
    slug: "mfs",
    name: "Ministère de la Famille, de l'Action sociale et des Solidarités",
    displayName: "Ministère de la Famille, de l'Action sociale et des Solidarités",
    shortName: "MFS",
    initials: "MFS",
    category: "INSTITUTIONNEL",
    logoUrl: "/logos/mfs.png",
    logoStatus: "confirmed",
    sourceLabel: "Institution gouvernementale, République du Sénégal",
    website: "https://www.sec.gouv.sn/",
    region: "Dakar",
    address: "Building Administratif Mamadou Dia, Dakar, Sénégal",
    thematic: "Tutelle ministérielle, solidarité nationale & dialogue parlementaire",
    thematicGroup: "Action politique et cadre légal",
    description:
      "Ministère en charge de la protection sociale, de l'action sociale et des solidarités, engagé dans le dialogue avec le réseau des parlementaires et la coalition INSP!R Sénégal (audience ministérielle du 12 août 2024 rapportée dans le Bulletin n°3).",
    mission:
      "Concevoir et mettre en œuvre la politique nationale de promotion de la famille, de protection des groupes vulnérables et de solidarité nationale.",
    president: {
      name: "Ministre de la Famille et des Solidarités",
      role: "Tutelle ministérielle de la protection sociale",
    },
    joinedYear: "2018",
    lat: 14.668,
    lng: -17.432,
    relatedSlugs: ["dgpsn", "graim", "unamusc", "fafs", "anhms", "fnpvh"],
  },
  {
    slug: "inspir-int",
    name: "INSP!R International",
    displayName: "INSP!R International",
    shortName: "INSP!R",
    initials: "!R",
    category: "INSTITUTIONNEL",
    logoUrl: "/logos/inspir.png",
    logoStatus: "confirmed",
    sourceLabel: "Réseau international pour les droits de la protection sociale (inspir.global)",
    website: "https://www.inspir.global/fr",
    region: "International",
    address: "Réseau mondial, 17 réseaux nationaux & 4 réseaux continentaux (Afrique, Asie, Amérique latine, Europe)",
    thematic: "Plaidoyer international pour le droit humain à la protection sociale",
    description:
      "Créé en 2008, l'International Network for Social Protection Rights (INSP!R) fédère 178 organisations membres réparties dans 17 réseaux nationaux et 4 réseaux continentaux pour défendre la protection sociale universelle tout au long du cycle de vie.",
    mission:
      "Fédérer les coalitions nationales en Afrique, Asie, Amérique latine et Europe pour promouvoir l'OIT Recommandation n°202 et les socles nationaux de protection sociale.",
    president: {
      name: "Coordination Internationale INSP!R",
      role: "Secrétariat international (17 réseaux nationaux)",
    },
    joinedYear: "2008",
    lat: 14.75,
    lng: -17.5,
    relatedSlugs: ["graim", "cnts", "aje", "unamusc", "rop", "wsm", "mcb", "dgd"],
  },
];

export const INSPIR_SENEGAL_HUB: Organization = {
  slug: "inspir-senegal",
  name: "INSP!R Sénégal",
  displayName: "INSP!R Sénégal",
  shortName: "INSP!R Sénégal",
  initials: "INSP!R",
  category: "MEMBRE_ACTIF",
  logoUrl: "/logos/inspir.png",
  logoStatus: "confirmed",
  sourceLabel: "Chaîne YouTube officielle @INSPIR-Senegal",
  website: "https://www.youtube.com/@INSPIR-Senegal",
  region: "National (14 régions)",
  address: "Quartier Carrière Thiès, avenue Abdou Aziz Sy Dabakh, rue 1, villa n°59, B.P. 3055, Thiès",
  phone: "(+221) 77 554 56 80",
  email: "contact@inspir-senegal.org",
  thematic: "Réseau national multi-acteurs pour le droit à la protection sociale",
  thematicGroup: "5 groupes de plaidoyer & Cellules de veille citoyenne (CVC)",
  description:
    "INSP!R Sénégal est le réseau national multi-acteurs pour le droit à la protection sociale. Il compte 25 membres (13 membres actifs et 12 alliés), interagit avec l'ensemble des acteurs concernés (institutions publiques, syndicats, mutuelles, société civile, partenaires techniques et réseaux internationaux) et anime les Cellules de veille citoyenne (CVC).",
  mission:
    "Œuvrer pour une protection sociale inclusive des travailleurs ruraux, des travailleurs de l'économie informelle, des groupes vulnérables et des personnes indigentes au Sénégal.",
  president: {
    name: "Moustapha MBENGUE",
    role: "Président d'INSP!R-Sénégal",
    photoUrl: "/bulletins/b15_59.jpg",
  },
  focalPoint: {
    name: "Anna GUEYE",
    role: "Coordonnatrice INSP!R-Sénégal",
    photoUrl: "/bulletins/b15_56.jpg",
  },
  joinedYear: "2016",
  lat: 14.7914,
  lng: -16.9256,
  relatedSlugs: ["graim", "cnts", "aje", "unamusc", "rop", "wsm", "mcb", "dgd"],
};

export const ALL_ORGANIZATIONS = ORGANIZATIONS;
export const ALLIES = ORGANIZATIONS.filter((o) => o.category === "ALLIE");
export const MEMBRES_ACTIFS = ORGANIZATIONS.filter((o) => o.category === "MEMBRE_ACTIF");
export const PARTENAIRES = ORGANIZATIONS.filter((o) => o.category === "PARTENAIRE");
export const INSTITUTIONNELS = ORGANIZATIONS.filter((o) => o.category === "INSTITUTIONNEL");

export function getOrganizationBySlug(slug: string): Organization | undefined {
  if (slug === "inspir-senegal") return INSPIR_SENEGAL_HUB;
  return ORGANIZATIONS.find((o) => o.slug === slug);
}
