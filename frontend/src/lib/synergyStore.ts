"use client";

/**
 * Store intelligent pour les 3 nouveaux pôles stratégiques INSP!R Sénégal (2027-2031) :
 *  1. Synergies Inter-Organisations (membres INSP!R + organisations externes non membres)
 *  2. Employabilité & Insertion Professionnelle des Jeunes
 *  3. Économie Sociale et Solidaire (ESS)
 */

export const SYNERGY_DOMAINS = [
  "Protection sociale universelle",
  "Employabilité & insertion des jeunes",
  "Économie sociale et solidaire (ESS)",
  "Formalisation de l'économie informelle",
  "Égalité de genre & inclusion",
  "Santé communautaire & mutuelles",
  "Transition juste & climat",
  "Plaidoyer & veille citoyenne (CVC)",
] as const;

export type SynergyDomain = (typeof SYNERGY_DOMAINS)[number];

export const SENEGAL_REGIONS = [
  "National (Tout le Sénégal)",
  "Dakar",
  "Thiès",
  "Diourbel",
  "Saint-Louis",
  "Kaolack",
  "Fatick",
  "Louga",
  "Ziguinchor",
  "Kolda",
  "Tambacounda",
  "Matam",
  "Kaffrine",
  "Kédougou",
  "Sédhiou",
] as const;

export type PartnerOrgType =
  | "ONG / Association"
  | "Syndicat / Centrale"
  | "Mutuelle de santé"
  | "GIE / Coopérative"
  | "Collectivité territoriale"
  | "Entreprise / Startup"
  | "Institution / Bailleur";

export interface SynergyParticipant {
  id: string;
  name: string;
  shortName?: string;
  isInspirMember: boolean;
  orgSlug?: string;
  orgType: PartnerOrgType;
  role: string;
  contactEmail?: string;
}

export type SynergyStatus = "ACTIVE" | "APPEL_PARTENAIRES" | "EN_CONSTITUTION";

export interface InterOrgSynergy {
  id: string;
  title: string;
  summary: string;
  domains: SynergyDomain[];
  region: string;
  status: SynergyStatus;
  startDate: string;
  targetBeneficiaries: string;
  objectives: string[];
  neededSupport?: string;
  participants: SynergyParticipant[];
  createdAt: string;
}

export interface YouthOpportunity {
  id: string;
  title: string;
  organization: string;
  isInspirMember: boolean;
  type: "Formation qualifiante" | "Stage & Apprentissage" | "Mentorat & Entrepreneuriat" | "Insertion Emploi";
  sector: "Numérique & Tech" | "Agroécologie & Métiers verts" | "Artisanat & BTP" | "ESS & Mutuelles" | "Services & Gestion";
  region: string;
  duration: string;
  deadline: string;
  spots: number;
  description: string;
  benefits: string[];
  contact: string;
}

export interface EssInitiative {
  id: string;
  name: string;
  organization: string;
  isInspirMember: boolean;
  pillar:
    | "Mutuelles & Protection sociale"
    | "Coopératives & GIE"
    | "Formalisation économie informelle"
    | "Finance solidaire & Tontines"
    | "Économie verte & circulaire";
  region: string;
  membersCount: string;
  impact: string;
  description: string;
  needs?: string;
  contact: string;
}

const SYNERGIES_KEY = "inspir_sn_interorg_synergies_v1";
const YOUTH_KEY = "inspir_sn_youth_opportunities_v1";
const ESS_KEY = "inspir_sn_ess_initiatives_v1";

export const INITIAL_SYNERGIES: InterOrgSynergy[] = [
  {
    id: "syn-01",
    title: "Passerelle Jeunes Artisans, Travail Décent & Couverture Santé",
    summary:
      "Coalition conjointe combinant formation aux métiers porteurs, formalisation administrative et affiliation automatique des jeunes apprentis aux mutuelles de santé départementales.",
    domains: [
      "Employabilité & insertion des jeunes",
      "Protection sociale universelle",
      "Formalisation de l'économie informelle",
    ],
    region: "Dakar",
    status: "ACTIVE",
    startDate: "2026-03",
    targetBeneficiaries: "1 200 jeunes apprentis et jeunes femmes (18 à 30 ans)",
    objectives: [
      "Former 600 jeunes aux compétences numériques, gestion de micro-entreprise et droits du travail",
      "Enrôler 100 % des bénéficiaires dans une mutuelle de santé de proximité (CSU)",
      "Accompagner la création de 40 GIE formalisés avec accès au micro-crédit solidaire",
    ],
    neededSupport: "Recherche d'entreprises d'accueil pour stages pratiques et d'un partenaire technique en formation professionnelle.",
    participants: [
      {
        id: "p-1",
        name: "Confédération Nationale des Travailleurs du Sénégal",
        shortName: "CNTS",
        isInspirMember: true,
        orgSlug: "cnts",
        orgType: "Syndicat / Centrale",
        role: "Chef de file : Droits du travail & dialogue social",
      },
      {
        id: "p-2",
        name: "Union Nationale des Mutuelles de Santé",
        shortName: "UNAMUS",
        isInspirMember: true,
        orgSlug: "unamus",
        orgType: "Mutuelle de santé",
        role: "Affiliation santé & couverture CSU des jeunes",
      },
      {
        id: "p-3",
        name: "Chambre des Métiers & Pôle Emploi Jeunes Dakar",
        shortName: "Pôle Jeunes Dakar",
        isInspirMember: false,
        orgType: "Institution / Bailleur",
        role: "Partenaire externe : Certification & placement en stage",
      },
    ],
    createdAt: "2026-02-15",
  },
  {
    id: "syn-02",
    title: "Alliance ESS Femmes Transformmatrices & Transition Juste dans les Niayes",
    summary:
      "Mutualisation des coopératives féminines de transformation agroalimentaire pour l'accès aux équipements solaires, aux marchés publics locaux et à une protection sociale durable.",
    domains: [
      "Économie sociale et solidaire (ESS)",
      "Égalité de genre & inclusion",
      "Transition juste & climat",
    ],
    region: "Thiès",
    status: "APPEL_PARTENAIRES",
    startDate: "2026-05",
    targetBeneficiaries: "35 GIE féminins (850 productrices et transformatrices)",
    objectives: [
      "Structurer une centrale d'achat et de commercialisation solidaire dans la région de Thiès",
      "Déployer des unités de séchage solaire et réduire les pertes post-récolte de 40 %",
      "Mettre en place un fonds de prévoyance santé et maternité adossé aux recettes coopératives",
    ],
    neededSupport: "Ouvert aux ONG environnementales, collectivités locales et coopératives non membres d'INSP!R.",
    participants: [
      {
        id: "p-4",
        name: "Association nationale des handicapés moteurs du Sénégal",
        shortName: "ANHMS",
        isInspirMember: true,
        orgSlug: "anhms",
        orgType: "ONG / Association",
        role: "Inclusion des femmes en situation de handicap dans les GIE",
      },
      {
        id: "p-5",
        name: "Réseau des Coopératives Agroécologiques de Thiès",
        shortName: "RECAT",
        isInspirMember: false,
        orgType: "GIE / Coopérative",
        role: "Partenaire externe : Structuration filière & séchage solaire",
      },
    ],
    createdAt: "2026-04-02",
  },
  {
    id: "syn-03",
    title: "Observatoire Citoyen Territorial (CVC) & Formalisation du Secteur Informel",
    summary:
      "Synergie multi-acteurs reliant les Cadres de Veille Citoyenne (CVC), les communes et les associations de commerçants pour documenter l'accès aux services sociaux de base.",
    domains: [
      "Plaidoyer & veille citoyenne (CVC)",
      "Formalisation de l'économie informelle",
      "Santé communautaire & mutuelles",
    ],
    region: "National (Tout le Sénégal)",
    status: "ACTIVE",
    startDate: "2026-01",
    targetBeneficiaries: "14 départements couverts par les CVC d'INSP!R Sénégal",
    objectives: [
      "Produire un baromètre annuel partagé de la protection sociale dans 14 départements",
      "Sensibiliser 5 000 travailleurs indépendants aux avantages de l'affiliation sociale",
      "Co-construire des conventions de partenariat avec les conseils départementaux",
    ],
    neededSupport: "Recherche de radios communautaires et chercheurs universitaires partenaires.",
    participants: [
      {
        id: "p-6",
        name: "Coordination Nationale INSP!R Sénégal",
        shortName: "INSP!R Sénégal",
        isInspirMember: true,
        orgType: "ONG / Association",
        role: "Animation des 14 CVC & plaidoyer national",
      },
      {
        id: "p-7",
        name: "Collectif des Radios Communautaires du Sénégal",
        shortName: "CRCS",
        isInspirMember: false,
        orgType: "ONG / Association",
        role: "Partenaire externe : Campagnes d'information en langues nationales",
      },
    ],
    createdAt: "2026-01-20",
  },
];

export const INITIAL_YOUTH_OPPORTUNITIES: YouthOpportunity[] = [
  {
    id: "y-01",
    title: "Parcours Métiers du Numérique, Bureautique & Gestion de Mutuelles",
    organization: "INSP!R Sénégal × Partenaires Tech & Mutuelles",
    isInspirMember: true,
    type: "Formation qualifiante",
    sector: "Numérique & Tech",
    region: "Dakar",
    duration: "8 semaines (pratique + stage)",
    deadline: "Inscriptions ouvertes : Cohorte 2026",
    spots: 60,
    description:
      "Formation intensive aux outils numériques de gestion, accueil digital des adhérents, collecte de données terrain et gestion administrative pour intégrer les mutuelles et organisations de la société civile.",
    benefits: ["Attestation professionnelle", "Stage garanti de 2 mois", "Couverture mutuelle incluse"],
    contact: "coordination@inspir.sn",
  },
  {
    id: "y-02",
    title: "Incubateur Jeunes en Agroécologie & Chaînes de Valeur Vertes",
    organization: "Coalition Transition Juste INSP!R : Niayes & Thiès",
    isInspirMember: true,
    type: "Mentorat & Entrepreneuriat",
    sector: "Agroécologie & Métiers verts",
    region: "Thiès",
    duration: "3 mois d'accompagnement",
    deadline: "Session trimestrielle",
    spots: 45,
    description:
      "Accompagnement de jeunes porteurs de projets en maraîchage durable, transformation locale, irrigation solaire et structuration en GIE ou coopérative.",
    benefits: ["Mentorat terrain", "Montage de business plan", "Mise en relation finance solidaire"],
    contact: "coordination@inspir.sn",
  },
  {
    id: "y-03",
    title: "Stages d'Immersion en Économie Sociale, Plaidoyer & Veille Citoyenne",
    organization: "Réseau des 25 Organisations Membres & Alliées INSP!R",
    isInspirMember: true,
    type: "Stage & Apprentissage",
    sector: "ESS & Mutuelles",
    region: "National (Tout le Sénégal)",
    duration: "3 à 6 mois",
    deadline: "Candidatures permanentes",
    spots: 30,
    description:
      "Immersion au sein des syndicats, mutuelles, associations et CVC départementaux pour les jeunes diplômés en sociologie, droit, économie, santé publique et communication.",
    benefits: ["Indemnité de transport", "Encadrement senior", "Réseau national & international"],
    contact: "coordination@inspir.sn",
  },
  {
    id: "y-04",
    title: "Insertion & Formalisation des Jeunes Artisans du BTP & Couture",
    organization: "Synergie Syndicats & Chambres des Métiers (Partenaire externe)",
    isInspirMember: false,
    type: "Insertion Emploi",
    sector: "Artisanat & BTP",
    region: "Kaolack",
    duration: "6 semaines + appui équipement",
    deadline: "Cohorte en cours",
    spots: 50,
    description:
      "Renforcement technique, sécurité au travail (HSE), comptabilité simplifiée et accès aux marchés locaux pour les jeunes artisans du secteur informel.",
    benefits: ["Formalisation NINEA/GIE", "Affiliation mutuelle de santé", "Accès marchés locaux"],
    contact: "coordination@inspir.sn",
  },
];

export const INITIAL_ESS_INITIATIVES: EssInitiative[] = [
  {
    id: "ess-01",
    name: "Mutuelles de Santé Communautaires & Départementales (CSU)",
    organization: "UNAMUS & Mutuelles Alliées INSP!R Sénégal",
    isInspirMember: true,
    pillar: "Mutuelles & Protection sociale",
    region: "National (Tout le Sénégal)",
    membersCount: "+120 000 bénéficiaires",
    impact: "Réduction jusqu'à 80 % du reste à charge médical pour les familles du secteur informel et rural.",
    description:
      "Modèle solidaire à but non lucratif fondé sur la mutualisation des cotisations, la gouvernance démocratique par les adhérents et le partenariat avec les postes de santé et hôpitaux publics.",
    needs: "Digitalisation des cartes d'adhérents et subventions d'enrôlement pour ménages vulnérables.",
    contact: "coordination@inspir.sn",
  },
  {
    id: "ess-02",
    name: "Coopératives Féminines de Transformation Céréalière & Halieutique",
    organization: "Fédérations de GIE Féminins : Thiès, Fatick & Ziguinchor",
    isInspirMember: true,
    pillar: "Coopératives & GIE",
    region: "Thiès",
    membersCount: "48 GIE · 1 400 femmes",
    impact: "Autonomisation économique, revenus stables et création de caisses internes de solidarité maternité.",
    description:
      "Regroupement de groupements d'intérêt économique transformant mil, maïs, mangues et produits halieutiques selon les normes d'hygiène, avec partage équitable des excédents.",
    needs: "Équipements solaires, emballages certifiés et accès aux circuits de distribution urbains.",
    contact: "coordination@inspir.sn",
  },
  {
    id: "ess-03",
    name: "Guichet Mobile de Formalisation de l'Économie Informelle",
    organization: "Syndicats Membres INSP!R & Partenaires Municipaux",
    isInspirMember: true,
    pillar: "Formalisation économie informelle",
    region: "Dakar",
    membersCount: "2 300 travailleurs accompagnés",
    impact: "Passage progressif vers le travail décent : immatriculation, mutuelle, retraite et protection juridique.",
    description:
      "Cliniques mobiles sur les marchés et garages pour expliquer sans jargon comment structurer un GIE, obtenir un NINEA et cotiser à la sécurité sociale.",
    needs: "Partenariat avec les communes et institutions de microfinance solidaire.",
    contact: "coordination@inspir.sn",
  },
  {
    id: "ess-04",
    name: "Fonds Rotatif Solidaire & Épargne Communautaire Digitale",
    organization: "Réseau Épargne Solidaire Sénégal (Partenaire externe)",
    isInspirMember: false,
    pillar: "Finance solidaire & Tontines",
    region: "Saint-Louis",
    membersCount: "65 groupements d'épargne",
    impact: "Micro-financement à taux solidaire pour les activités génératrices de revenus des jeunes et des femmes.",
    description:
      "Modernisation des tontines traditionnelles en caisses solidaires transparentes permettant de financer fonds de roulement et cotisations de protection sociale.",
    needs: "Formation des trésorières en gestion financière et connexion aux mutuelles locales.",
    contact: "coordination@inspir.sn",
  },
];

export function loadSynergies(): InterOrgSynergy[] {
  if (typeof window === "undefined") return INITIAL_SYNERGIES;
  try {
    const raw = localStorage.getItem(SYNERGIES_KEY);
    if (!raw) return INITIAL_SYNERGIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SYNERGIES;
  } catch {
    return INITIAL_SYNERGIES;
  }
}

export function saveSynergies(list: InterOrgSynergy[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SYNERGIES_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export function loadYouthOpportunities(): YouthOpportunity[] {
  if (typeof window === "undefined") return INITIAL_YOUTH_OPPORTUNITIES;
  try {
    const raw = localStorage.getItem(YOUTH_KEY);
    if (!raw) return INITIAL_YOUTH_OPPORTUNITIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_YOUTH_OPPORTUNITIES;
  } catch {
    return INITIAL_YOUTH_OPPORTUNITIES;
  }
}

export function saveYouthOpportunities(list: YouthOpportunity[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(YOUTH_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export function loadEssInitiatives(): EssInitiative[] {
  if (typeof window === "undefined") return INITIAL_ESS_INITIATIVES;
  try {
    const raw = localStorage.getItem(ESS_KEY);
    if (!raw) return INITIAL_ESS_INITIATIVES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ESS_INITIATIVES;
  } catch {
    return INITIAL_ESS_INITIATIVES;
  }
}

export function saveEssInitiatives(list: EssInitiative[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ESS_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}
