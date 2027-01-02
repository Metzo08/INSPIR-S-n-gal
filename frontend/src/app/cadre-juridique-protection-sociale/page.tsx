"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Scale,
  BookOpen,
  Search,
  ShieldCheck,
  Globe,
  Landmark,
  FileText,
  Users,
  ArrowRight,
  CheckCircle2,
  Gavel,
} from "lucide-react";

type LegalCategory =
  | "ALL"
  | "NATIONAL"
  | "SECURITE_SOCIALE"
  | "REGIONAL"
  | "INTERNATIONAL";

interface LegalTextItem {
  id: string;
  reference: string;
  year: string;
  title: string;
  category: Exclude<LegalCategory, "ALL">;
  categoryLabel: string;
  scope: string;
  summary: string;
  beneficiaries: string;
  advocacyNote: string;
}

const LEGAL_TEXTS: LegalTextItem[] = [
  {
    id: "constitution-senegal",
    reference: "Constitution du Sénégal (Articles 8, 17 et 25)",
    year: "2001 (révisée)",
    title: "Fondement constitutionnel du droit à la santé, au travail et à la solidarité",
    category: "NATIONAL",
    categoryLabel: "Socle constitutionnel et lois nationales",
    scope: "République du Sénégal",
    summary:
      "Garantit à tous les citoyens les droits économiques et sociaux fondamentaux, dont le droit à la santé, à l'éducation, au travail décent et à la protection des familles, des personnes âgées et des personnes vivant avec un handicap.",
    beneficiaries: "Ensemble des citoyens et résidents du Sénégal",
    advocacyNote:
      "INSP!R Sénégal plaide pour la traduction effective de ces garanties constitutionnelles dans une loi-cadre contraignante sur la protection sociale.",
  },
  {
    id: "avant-projet-loi-ps",
    reference: "Avant-projet de Loi sur la Protection Sociale",
    year: "2024-2026",
    title: "Vers une loi nationale unifiée sur la protection sociale au Sénégal",
    category: "NATIONAL",
    categoryLabel: "Socle constitutionnel et lois nationales",
    scope: "Réforme législative nationale",
    summary:
      "Texte stratégique destiné à unifier la gouvernance, les mécanismes de financement et la couverture des risques sociaux (maladie, vieillesse, maternité, chômage, accidents du travail, chocs climatiques) sur tout le territoire.",
    beneficiaries: "Secteur formel, économie informelle, monde rural et ménages vulnérables",
    advocacyNote:
      "INSP!R Sénégal et le Réseau des Parlementaires (RPPS) ont conduit une relecture critique pour y inscrire la gouvernance participative et la reconnaissance du rôle des mutuelles communautaires.",
  },
  {
    id: "loi-orientation-sociale-2010",
    reference: "Loi d'Orientation Sociale n° 2010-15",
    year: "2010",
    title: "Promotion et protection des droits des personnes handicapées",
    category: "NATIONAL",
    categoryLabel: "Socle constitutionnel et lois nationales",
    scope: "Inclusion et accès aux soins",
    summary:
      "Institue la Carte d'Égalité des Chances (CEC) donnant accès à la gratuité ou à la prise en charge renforcée des soins de santé, à la réadaptation, à l'éducation inclusive et aux mesures d'insertion professionnelle.",
    beneficiaries: "Personnes vivant avec un handicap et leurs familles",
    advocacyNote:
      "Les organisations membres et alliées (ANHM, FNPH) suivent l'effectivité des décrets d'application et la disponibilité budgétaire de la Carte d'Égalité des Chances.",
  },
  {
    id: "code-travail-senegal",
    reference: "Loi n° 97-17 portant Code du Travail",
    year: "1997 (modifiée)",
    title: "Droits des travailleurs, santé au travail et congé de maternité",
    category: "NATIONAL",
    categoryLabel: "Socle constitutionnel et lois nationales",
    scope: "Relations de travail et protection salariée",
    summary:
      "Encadre les contrats de travail, la durée légale, la sécurité et la santé au travail, les congés de maternité (14 semaines), la médecine du travail et les obligations sociales des employeurs.",
    beneficiaries: "Travailleurs salariés et employeurs du secteur privé",
    advocacyNote:
      "Plaidoyer d'INSP!R et des centrales syndicales (CNTS, UDTS) pour l'extension progressive des garanties de travail décent aux travailleurs de l'économie informelle et des plateformes.",
  },
  {
    id: "code-securite-sociale",
    reference: "Loi n° 73-37 portant Code de la Sécurité Sociale",
    year: "1973 (révisée)",
    title: "Prestations familiales, maternité et risques professionnels (CSS)",
    category: "SECURITE_SOCIALE",
    categoryLabel: "Sécurité sociale et mutuelles",
    scope: "Caisse de Sécurité Sociale (CSS)",
    summary:
      "Organise la gestion des allocations familiales, des indemnités journalières de congé de maternité et la prévention ainsi que la réparation des accidents du travail et maladies professionnelles.",
    beneficiaries: "Travailleurs déclarés du secteur privé et leurs ayants droit",
    advocacyNote:
      "Enjeu majeur de modernisation des prestations, de digitalisation des déclarations et de contrôle de l'immatriculation effective des salariés.",
  },
  {
    id: "loi-ipres-retraite",
    reference: "Loi n° 75-50 relative aux institutions de prévoyance sociale",
    year: "1975",
    title: "Régime de retraite (IPRES) et Institutions de Prévoyance Maladie (IPM)",
    category: "SECURITE_SOCIALE",
    categoryLabel: "Sécurité sociale et mutuelles",
    scope: "IPRES et IPM d'entreprises",
    summary:
      "Fonde le régime général et complémentaire cadres de retraite géré par l'IPRES ainsi que l'obligation pour les entreprises d'affilier leurs salariés à une Institution de Prévoyance Maladie (IPM) couvrant 50 % à 80 % des frais médicaux.",
    beneficiaries: "Salariés du secteur privé, retraités et leurs familles",
    advocacyNote:
      "Plaidoyer pour la revalorisation régulière des pensions, l'extension de la retraite aux artisans et indépendants, et la meilleure coordination entre IPM et CSU.",
  },
  {
    id: "decret-sen-csu",
    reference: "Décret portant création de l'Agence SEN-CSU (ex-ANACMU)",
    year: "2015 / réforme 2023",
    title: "Couverture Sanitaire Universelle (CSU) et gratuités ciblées",
    category: "SECURITE_SOCIALE",
    categoryLabel: "Sécurité sociale et mutuelles",
    scope: "Couverture maladie universelle",
    summary:
      "Pilote l'extension de la couverture sanitaire via les mutuelles de santé communautaires et départementales (subvention de l'État sur les cotisations), ainsi que les initiatives de gratuité (enfants 0-5 ans, plan Sésame 60 ans et plus, césarienne, dialyse).",
    beneficiaries: "Populations du secteur informel, monde rural, enfants, femmes enceintes et aînés",
    advocacyNote:
      "INSP!R Sénégal et les faîtières mutualistes (UNAMUSC, FNMS, GRAIM) défendent le remboursement rapide des factures aux structures sanitaires et la professionnalisation des mutuelles.",
  },
  {
    id: "decret-dgpsn-snps",
    reference: "Décret portant création de la DGPSN et Stratégie Nationale (SNPS)",
    year: "2012 / révision SNPS",
    title: "Filets sociaux, Registre National Unique (RNU) et Bourses de Sécurité Familiale",
    category: "SECURITE_SOCIALE",
    categoryLabel: "Sécurité sociale et mutuelles",
    scope: "Assistance sociale et solidarité nationale",
    summary:
      "Encadre le Programme National de Bourses de Sécurité Familiale (PNBSF), le Registre National Unique (RNU) et les transferts monétaires adaptatifs face aux chocs économiques ou climatiques.",
    beneficiaries: "Ménages en situation de vulnérabilité socio-économique",
    advocacyNote:
      "Veille citoyenne portée par les CVC d'INSP!R pour garantir la transparence du ciblage RNU et la continuité des transferts sociaux.",
  },
  {
    id: "reglement-uemoa-mutuelles",
    reference: "Règlement n° 07/2009/CM/UEMOA",
    year: "2009",
    title: "Réglementation de la mutualité sociale dans l'espace UEMOA",
    category: "REGIONAL",
    categoryLabel: "Cadre régional (UEMOA et Union africaine)",
    scope: "8 États membres de l'UEMOA",
    summary:
      "Fixe le statut juridique harmonisé, les règles d'agrément, de gouvernance démocratique, de contrôle prudentiel et de gestion financière des mutuelles sociales, unions et fédérations mutualistes.",
    beneficiaries: "Mutuelles de santé communautaires, unions départementales et fédérations",
    advocacyNote:
      "Référence juridique directe pour sécuriser l'agrément, la viabilité financière et l'autonomie des mutuelles soutenues par le réseau INSP!R.",
  },
  {
    id: "protocole-ua-protection-sociale",
    reference: "Protocole à la Charte africaine sur les droits des citoyens à la protection sociale",
    year: "2022",
    title: "Engagement continental de l'Union africaine pour la sécurité sociale",
    category: "REGIONAL",
    categoryLabel: "Cadre régional (UEMOA et Union africaine)",
    scope: "Union africaine",
    summary:
      "Reconnaît la protection sociale et la sécurité sociale comme des droits humains fondamentaux en Afrique, incluant les travailleurs de l'économie informelle, rurale et les personnes vulnérables.",
    beneficiaries: "États africains et populations de l'Union africaine",
    advocacyNote:
      "INSP!R Sénégal et INSP!R Afrique de l'Ouest plaident activement pour la ratification rapide et la mise en œuvre nationale de ce protocole par le Sénégal.",
  },
  {
    id: "oit-recommandation-202",
    reference: "Recommandation n° 202 de l'OIT",
    year: "2012",
    title: "Socles nationaux de protection sociale",
    category: "INTERNATIONAL",
    categoryLabel: "Normes internationales (OIT et ONU)",
    scope: "Organisation Internationale du Travail",
    summary:
      "Établit quatre garanties élémentaires universelles tout au long du cycle de vie : accès aux soins de santé essentiels, sécurité élémentaire de revenu pour les enfants, pour les personnes en âge actif (maladie, chômage, maternité, invalidité) et pour les personnes âgées.",
    beneficiaries: "Toute personne résidant sur le territoire national, sans discrimination",
    advocacyNote:
      "Pilier de référence du réseau mondial INSP!R et de WSM (We Social Movements) pour évaluer les politiques publiques de protection sociale.",
  },
  {
    id: "oit-convention-102",
    reference: "Convention n° 102 de l'OIT (ratifiée par le Sénégal)",
    year: "1952 (ratifiée en 1962)",
    title: "Norme minimum de la sécurité sociale",
    category: "INTERNATIONAL",
    categoryLabel: "Normes internationales (OIT et ONU)",
    scope: "Traité international contraignant",
    summary:
      "Définit les neuf branches classiques de la sécurité sociale (soins médicaux, indemnités de maladie, chômage, vieillesse, accidents du travail, prestations familiales, maternité, invalidité, survivants) et les niveaux minimaux de prestations.",
    beneficiaries: "Travailleurs et résidents couverts par les régimes nationaux",
    advocacyNote:
      "Le Sénégal a ratifié plusieurs branches de la Convention 102 ; INSP!R plaide pour l'élargissement progressif vers la couverture de nouvelles branches dont la maladie et le chômage.",
  },
  {
    id: "oit-recommandation-204",
    reference: "Recommandation n° 204 de l'OIT",
    year: "2015",
    title: "Transition de l'économie informelle vers l'économie formelle",
    category: "INTERNATIONAL",
    categoryLabel: "Normes internationales (OIT et ONU)",
    scope: "Organisation Internationale du Travail",
    summary:
      "Fournit un cadre juridique et politique pour faciliter la formalisation des unités économiques informelles tout en préservant les moyens de subsistance et en étendant la protection sociale aux travailleurs indépendants.",
    beneficiaries: "Artisans, commerçants, agriculteurs, pêcheurs, travailleuses domestiques et GIE",
    advocacyNote:
      "Guide directement les travaux des groupes thématiques 2 et 3 d'INSP!R Sénégal (économie informelle, formalisation et syndicalisation).",
  },
  {
    id: "pidesc-onu",
    reference: "DUDH (Art. 22 et 25) et PIDESC (Art. 9)",
    year: "1948 / 1966",
    title: "Reconnaissance universelle du droit à la sécurité sociale",
    category: "INTERNATIONAL",
    categoryLabel: "Normes internationales (OIT et ONU)",
    scope: "Nations Unies (ratifié par le Sénégal)",
    summary:
      "Consacre le droit de toute personne à la sécurité sociale, aux assurances sociales et à un niveau de vie suffisant pour assurer sa santé et son bien-être, en lien direct avec les ODD 1.3 et 3.8.",
    beneficiaries: "Tous les êtres humains sans distinction",
    advocacyNote:
      "Fondement direct du slogan et de la mission d'INSP!R Sénégal : « La protection sociale n'est pas un privilège, c'est un droit humain ! ».",
  },
];

interface ProfileGuide {
  id: string;
  label: string;
  rights: string[];
  institutions: string[];
  laws: string;
  inspirSupport: string;
}

const CITIZEN_PROFILES: ProfileGuide[] = [
  {
    id: "informel",
    label: "Travailleur de l'économie informelle",
    rights: [
      "Adhésion à une mutuelle de santé communautaire ou départementale avec prise en charge jusqu'à 80 % des soins et médicaments génériques",
      "Accès aux mécanismes d'épargne retraite volontaire et de prévoyance pour indépendants",
      "Accompagnement à la formalisation (GIE, coopérative, statut de l'entreprenant) sans perte d'activité",
    ],
    institutions: ["SEN-CSU", "Mutuelles de santé (UNAMUSC / FNMS)", "Chambres de métiers", "DGPSN"],
    laws: "Règlement UEMOA 07/2009, Décret SEN-CSU, Recommandations OIT 202 et 204",
    inspirSupport:
      "Rapprochez-vous d'une Cellule de Veille Citoyenne (CVC) ou d'une organisation membre d'INSP!R (GRAIM, UNAMUSC, CNTS, UDTS) pour être orienté vers une mutuelle active.",
  },
  {
    id: "salarie",
    label: "Salarié du secteur privé",
    rights: [
      "Affiliation obligatoire à une Institution de Prévoyance Maladie (IPM) dès 100 salariés ou via une IPM inter-entreprises",
      "Couverture des accidents du travail, maladies professionnelles et allocations familiales par la CSS",
      "Cotisation retraite obligatoire (régime général et complémentaire cadres) auprès de l'IPRES",
    ],
    institutions: ["CSS (Caisse de Sécurité Sociale)", "IPRES", "IPM d'entreprise ou inter-entreprises", "Inspection du Travail"],
    laws: "Code du Travail (Loi 97-17), Code de la Sécurité Sociale (Loi 73-37), Loi 75-50 (IPRES/IPM)",
    inspirSupport:
      "Les syndicats membres d'INSP!R (CNTS, UDTS) accompagnent les travailleurs en cas de non-déclaration ou de litige lié aux cotisations sociales.",
  },
  {
    id: "handicap",
    label: "Personne vivant avec un handicap",
    rights: [
      "Obtention de la Carte d'Égalité des Chances (CEC) ouvrant droit à la gratuité des soins dans les structures publiques",
      "Priorité d'accès aux bourses familiales, à la réadaptation fonctionnelle et aux dispositifs d'insertion",
      "Protection contre toute discrimination dans l'accès à l'emploi, à l'éducation et aux services publics",
    ],
    institutions: ["Ministère de la Famille, de l'Action sociale et des Solidarités", "DGPSN", "Services départementaux de l'Action sociale"],
    laws: "Loi d'Orientation Sociale n° 2010-15, Constitution du Sénégal, Convention ONU relative aux droits des personnes handicapées",
    inspirSupport:
      "Les alliés d'INSP!R (ANHM, FNPH) assurent le plaidoyer et l'orientation pratique pour la délivrance et le renouvellement de la Carte d'Égalité des Chances.",
  },
  {
    id: "maternite-enfant",
    label: "Femme enceinte et enfant (0 à 5 ans)",
    rights: [
      "Gratuité des soins pour les enfants de 0 à 5 ans dans les postes, centres de santé et hôpitaux publics (initiative CSU)",
      "Gratuité de la césarienne dans les établissements publics agréés",
      "Congé de maternité de 14 semaines avec indemnités journalières CSS pour les femmes salariées",
    ],
    institutions: ["SEN-CSU", "Structures sanitaires publiques", "CSS", "Association des Badiénou Gox (FAFS)"],
    laws: "Décret SEN-CSU, Code du Travail (Loi 97-17), Code de la Sécurité Sociale",
    inspirSupport:
      "La FAFS (Badiénou Gox) et les CVC d'INSP!R veillent au respect effectif des gratuités sur le terrain et remontent les ruptures de médicaments.",
  },
  {
    id: "aines",
    label: "Personne âgée (60 ans et plus)",
    rights: [
      "Prise en charge médicale gratuite au titre du Plan Sésame dans les structures de santé publiques",
      "Perception de la pension de retraite (IPRES ou FNR) et pension de réversion pour les ayants droit",
      "Accès prioritaire aux filets de solidarité et aux mutuelles communautaires pour les non-pensionnés",
    ],
    institutions: ["SEN-CSU (Plan Sésame)", "IPRES", "Fonds National de Retraite (FNR)", "Conseil National des Aînés (CNAS)"],
    laws: "Plan Sésame / SEN-CSU, Loi 75-50 (IPRES), Recommandation OIT 202",
    inspirSupport:
      "Le Conseil National des Aînés du Sénégal (CNAS), allié d'INSP!R, défend la revalorisation des pensions et la continuité du Plan Sésame.",
  },
];

const ADVOCACY_PRIORITIES = [
  {
    num: "01",
    title: "Adoption d'une loi-cadre sur la protection sociale",
    desc: "Inscrire juridiquement la protection sociale comme droit humain opposable, au-delà des simples programmes conjoncturels.",
  },
  {
    num: "02",
    title: "Financement domestique pérenne et équitable",
    desc: "Sécuriser des lignes budgétaires nationales dédiées aux subventions CSU, aux bourses familiales et à la Carte d'Égalité des Chances.",
  },
  {
    num: "03",
    title: "Extension effective à l'économie informelle et rurale",
    desc: "Adapter les cotisations et prestations aux réalités des travailleurs indépendants, artisans, agriculteurs, pêcheurs et femmes transformatrices.",
  },
  {
    num: "04",
    title: "Gouvernance inclusive et redevabilité citoyenne",
    desc: "Associer formellement les syndicats, les mutuelles communautaires et les Cellules de Veille Citoyenne (CVC) au suivi des politiques publiques.",
  },
  {
    num: "05",
    title: "Ratification du Protocole de l'Union africaine",
    desc: "Harmoniser le droit sénégalais avec les standards continentaux et la Recommandation 202 de l'OIT sur les socles de protection sociale.",
  },
];

export default function CadreJuridiqueProtectionSocialePage() {
  const [categoryFilter, setCategoryFilter] = useState<LegalCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProfileId, setActiveProfileId] = useState<string>(CITIZEN_PROFILES[0].id);

  const filteredTexts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEGAL_TEXTS.filter((item) => {
      if (categoryFilter !== "ALL" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.reference.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.beneficiaries.toLowerCase().includes(q) ||
        item.advocacyNote.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const activeProfile = useMemo(
    () => CITIZEN_PROFILES.find((p) => p.id === activeProfileId) || CITIZEN_PROFILES[0],
    [activeProfileId]
  );

  return (
    <div className="min-h-screen bg-[#f6f9fb] dark:bg-[#050d1a] text-slate-800 dark:text-slate-100 pb-20">
      {/* En-tête institutionnel */}
      <section className="bg-gradient-to-br from-[#005a30] via-[#067a44] to-[#1e6d99] text-white py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wide mb-5">
            <Scale className="w-4 h-4" />
            <span>Pôle Juridique et Plaidoyer · Droit à la protection sociale</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Cadre juridique de la protection sociale
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Retrouvez l&apos;ensemble des textes constitutionnels, lois nationales, décrets de sécurité sociale, règlements <strong>UEMOA</strong> et normes internationales (<strong>OIT</strong>, <strong>ONU</strong>, <strong>Union africaine</strong>) qui garantissent le droit universel à la protection sociale au Sénégal.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/plaidoyers"
                className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#006837] font-bold text-sm shadow-sm hover:bg-slate-100 transition-colors"
              >
                <span>Voir nos plaidoyers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/synergies"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-colors"
              >
                <span>Rejoindre une synergie</span>
              </Link>
            </div>
          </div>

          {/* 4 repères juridiques clés */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
              <div className="text-xs font-semibold text-white/80 uppercase tracking-wide">Niveau constitutionnel</div>
              <div className="text-xl font-black mt-1">Articles 8, 17 et 25</div>
              <p className="text-xs text-white/85 mt-1">Garantie des droits économiques, sociaux et sanitaires au Sénégal</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
              <div className="text-xs font-semibold text-white/80 uppercase tracking-wide">Réforme prioritaire</div>
              <div className="text-xl font-black mt-1">Avant-projet de Loi PS</div>
              <p className="text-xs text-white/85 mt-1">Relecture critique menée par INSP!R Sénégal et le RPPS</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
              <div className="text-xs font-semibold text-white/80 uppercase tracking-wide">Cadre communautaire</div>
              <div className="text-xl font-black mt-1">Règlement UEMOA 2009</div>
              <p className="text-xs text-white/85 mt-1">Statut juridique et prudentiel des mutuelles sociales dans 8 pays</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4">
              <div className="text-xs font-semibold text-white/80 uppercase tracking-wide">Standard international</div>
              <div className="text-xl font-black mt-1">OIT R.202 et C.102</div>
              <p className="text-xs text-white/85 mt-1">Socles nationaux de protection sociale et norme minimum</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-12">
        {/* Outil interactif 1 : Guide rapide des droits par profil citoyen */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006837] dark:text-emerald-400">
                <Users className="w-4 h-4" />
                <span>Orientation pratique citoyenne</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                Connaître vos droits selon votre situation
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Sélectionnez un profil pour visualiser immédiatement les garanties légales, les organismes compétents et les relais d&apos;accompagnement INSP!R Sénégal.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-6">
            {CITIZEN_PROFILES.map((profile) => {
              const active = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setActiveProfileId(profile.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "keep-white-text bg-[#006837] text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-[#006837]/10 hover:text-[#006837]"
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
            <div className="lg:col-span-7 rounded-2xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#006837] dark:text-emerald-400" />
                <span>Garanties et droits applicables ({activeProfile.label})</span>
              </h3>
              <ul className="mt-4 space-y-3">
                {activeProfile.rights.map((right) => (
                  <li key={right} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#006837] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{right}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-white">Textes de référence :</strong> {activeProfile.laws}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200/80 dark:border-slate-800 p-5">
                <h4 className="text-sm font-extrabold text-[#2b99d6] flex items-center gap-2">
                  <Landmark className="w-4 h-4" />
                  <span>Institutions et organismes compétents</span>
                </h4>
                <div className="flex flex-wrap gap-2 mt-3">
                  {activeProfile.institutions.map((inst) => (
                    <span
                      key={inst}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0f223d] border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      {inst}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#006837]/8 dark:bg-emerald-500/10 border border-[#006837]/20 dark:border-emerald-500/25 p-5 flex-1">
                <h4 className="text-sm font-extrabold text-[#006837] dark:text-emerald-300 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>Appui du réseau INSP!R Sénégal</span>
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 mt-2 leading-relaxed">
                  {activeProfile.inspirSupport}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Répertoire interactif des 14 textes juridiques */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2b99d6]">
                <FileText className="w-4 h-4" />
                <span>Répertoire juridique de référence</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                Textes nationaux, régionaux et internationaux ({filteredTexts.length})
              </h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une loi, CSS, IPRES, CSU, OIT, UEMOA..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#006837]"
              />
            </div>
          </div>

          {/* Filtres par niveau */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "ALL", label: "Tous les textes (14)" },
              { id: "NATIONAL", label: "Constitution et lois nationales" },
              { id: "SECURITE_SOCIALE", label: "Sécurité sociale et mutuelles" },
              { id: "REGIONAL", label: "UEMOA et Union africaine" },
              { id: "INTERNATIONAL", label: "OIT et Nations Unies" },
            ].map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id as LegalCategory)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "keep-white-text bg-[#006837] text-white shadow-2xs"
                      : "bg-white dark:bg-[#0b192c] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#006837] hover:text-[#006837]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {filteredTexts.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-500 dark:text-slate-400">
              Aucun texte ne correspond à votre recherche. Essayez un autre mot-clé (ex. CSU, IPRES, OIT, handicap).
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredTexts.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 shadow-2xs hover:border-[#006837]/50 transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          item.category === "NATIONAL"
                            ? "bg-[#006837]/12 text-[#006837] dark:text-emerald-300"
                            : item.category === "SECURITE_SOCIALE"
                              ? "bg-[#2b99d6]/15 text-[#2b99d6]"
                              : item.category === "REGIONAL"
                                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                : "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                        }`}
                      >
                        {item.categoryLabel}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {item.year}
                      </span>
                    </div>

                    <div className="text-xs font-extrabold uppercase tracking-wide text-[#006837] dark:text-emerald-400">
                      {item.reference}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Public concerné :</strong> {item.beneficiaries}
                    </div>
                    <div className="rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border-l-3 border-[#2b99d6] px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300">
                      <strong className="text-[#2b99d6]">Position INSP!R :</strong> {item.advocacyNote}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Priorités de plaidoyer législatif d'INSP!R Sénégal */}
        <section className="rounded-3xl bg-gradient-to-br from-[#081b2e] to-[#0c3526] text-white p-6 sm:p-10 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38b6ff]">
                <Gavel className="w-4 h-4" />
                <span>Plaidoyer législatif 2027-2031</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mt-2">
                Les 5 chantiers juridiques portés par INSP!R Sénégal
              </h2>
              <p className="text-sm text-white/80 mt-2">
                En collaboration avec le Réseau des Parlementaires pour la Protection Sociale (RPPS), les centrales syndicales, les mutuelles de santé et les partenaires techniques.
              </p>
            </div>
            <Link
              href="/publications"
              className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#006837] hover:bg-[#058247] text-white font-bold text-sm transition-colors self-start lg:self-auto"
            >
              <span>Consulter nos notes et bulletins</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ADVOCACY_PRIORITIES.map((p) => (
              <div
                key={p.num}
                className="rounded-2xl bg-white/8 border border-white/15 p-5 flex flex-col gap-2"
              >
                <span className="text-xs font-black text-[#38b6ff]">{p.num}</span>
                <h3 className="text-sm font-extrabold text-white leading-snug">{p.title}</h3>
                <p className="text-xs text-white/80 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Passerelles vers les autres pôles */}
        <section className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#2b99d6]/15 text-[#2b99d6] flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Besoin d&apos;un appui juridique ou d&apos;une contribution au plaidoyer ?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                Contactez la Coordination nationale d&apos;INSP!R Sénégal ou initiez une coalition multi-acteurs sur le pôle Synergie Inter-Organisations.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="keep-white-text px-4 py-2.5 rounded-xl bg-[#006837] hover:bg-[#058247] text-white text-sm font-bold transition-colors"
            >
              Contacter la Coordination
            </Link>
            <Link
              href="/carte"
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Carte des CVC
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
