"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";
import {
  ORGANIZATIONS,
  ALLIES,
  MEMBRES_ACTIFS,
  PARTENAIRES,
  INSTITUTIONNELS,
  CATEGORY_LABELS,
  type Organization,
  type OrgCategory,
} from "@/lib/organizations";
import PartnerCard from "@/components/PartnerCard";
import OrganizationDrawer from "@/components/OrganizationDrawer";

const PARTNER_HERO_THEMES: Record<
  "ALL" | OrgCategory,
  {
    badge: string;
    title: string;
    subtitle: string;
    bgImage: string;
    gallery: { src: string; label: string }[];
  }
> = {
  ALL: {
    badge: "Réseau national multi-acteurs • 25 membres (13 actifs & 12 alliés) et partenaires",
    title: "Membres actifs, alliés et partenaires d'INSP!R Sénégal",
    subtitle:
      "Découvrez les membres actifs, les alliés, les partenaires (Union européenne, WSM, MC, DGD) et les institutions publiques (SEN-CSU, DGPSN, MFS) qui composent la coalition INSP!R Sénégal. Cliquez sur une fiche pour consulter ses actions et sources officielles.",
    bgImage: "/bulletins/b12_47.jpg",
    gallery: [
      {
        src: "/bulletins/b12_47.jpg",
        label: "Coalition nationale INSP!R Sénégal • Thiès 2026",
      },
      {
        src: "/bulletins/b3/p2_12.jpg",
        label: "Mission stratégique avec WSM & partenaires",
      },
      {
        src: "/bulletins/b3/p7_26.jpg",
        label: "Dialogue institutionnel avec le Ministère et les élus",
      },
    ],
  },
  ALLIE: {
    badge: "12 organisations alliées • Syndicats, mutuelles, artisans & associations",
    title: "Les 12 alliés du réseau INSP!R Sénégal",
    subtitle:
      "Organisations syndicales (UDTS), faîtières mutualistes (FNMS), associations du handicap (ANHMS, FNPVH), des aînés (CNAS), des Badiènes Gox (FAFS), de l'emploi des jeunes (ANPEJ), de l'environnement (Enda) et de l'économie sociale (MIFTAH, FVT, PBT).",
    bgImage: "/bulletins/b3/p6_22.jpg",
    gallery: [
      {
        src: "/bulletins/b3/p6_22.jpg",
        label: "Artisans, jeunes et alliés • Chambre des Métiers",
      },
      {
        src: "/bulletins/b5_22.jpg",
        label: "Formation Transition Juste avec Enda et les syndicats",
      },
      {
        src: "/bulletins/b3/p8_29.jpg",
        label: "Atelier multi-alliés • ANPEJ, UDTS, MIFTAH, PBT",
      },
    ],
  },
  MEMBRE_ACTIF: {
    badge: "13 membres actifs • Gouvernance et animation du réseau (25 membres au total)",
    title: "Les 13 membres actifs d'INSP!R Sénégal",
    subtitle:
      "INSP!R Sénégal rassemble 25 membres (13 membres actifs et 12 alliés) et interagit avec l'ensemble des acteurs concernés autour de 5 groupes de plaidoyer sur tout le territoire.",
    bgImage: "/bulletins/b10_44.png",
    gallery: [
      {
        src: "/bulletins/b10_44.png",
        label: "Rencontre stratégique au siège de l'AJE à Daral Peulh",
      },
      {
        src: "/bulletins/b3/p9_31.jpg",
        label: "Atelier des 5 groupes thématiques à la CNTS (Dakar)",
      },
      {
        src: "/bulletins/b3/p5_20.jpg",
        label: "Visite d'apprentissage auprès du ROP à Kaolack",
      },
    ],
  },
  PARTENAIRE: {
    badge: "Partenaires techniques & coopération (WSM, Mutualité Chrétienne, DGD, Union européenne)",
    title: "Partenaires techniques et financiers d'INSP!R Sénégal",
    subtitle:
      "L'Union européenne, We Social Movements (WSM), la Mutualité Chrétienne de Belgique (MC) et la DGD accompagnent les programmes du réseau (liste des partenaires financiers consolidée avec la Coordonnatrice).",
    bgImage: "/bulletins/b3/p2_12.jpg",
    gallery: [
      {
        src: "/bulletins/b3/p2_12.jpg",
        label: "Mission conjointe WSM Afrique de l'Ouest & Continental",
      },
      {
        src: "/bulletins/b3_14.jpg",
        label: "Auto-évaluation mi-parcours des programmes DGD",
      },
      {
        src: "/bulletins/b6_26.jpg",
        label: "Concertation intercontinentale WSM / INSP!R",
      },
    ],
  },
  INSTITUTIONNEL: {
    badge: "3 partenaires institutionnels & réseau mondial • DGPSN, Ministère (MFS), INSP!R Global",
    title: "Relations institutionnelles et réseaux internationaux",
    subtitle:
      "La DGPSN, le Ministère de la Famille, de l'Action sociale et des Solidarités (MFS) et le réseau mondial INSP!R International (www.inspir.global/fr) dialoguent avec la coalition autour des réformes de protection sociale.",
    bgImage: "/bulletins/b3/p7_26.jpg",
    gallery: [
      {
        src: "/bulletins/b3/p7_26.jpg",
        label: "Audience au Ministère de la Famille et des Solidarités",
      },
      {
        src: "/bulletins/b14_53.jpg",
        label: "Relecture de la Loi d'Orientation avec la DGPSN",
      },
      {
        src: "/bulletins/b6_26.jpg",
        label: "Réseau international INSP!R • Afrique, Asie, Amérique latine",
      },
    ],
  },
};

export default function PartenairesPage() {
  const [activeTab, setActiveTab] = useState<"ALL" | OrgCategory>("ALL");
  const [search, setSearch] = useState("");
  const [showTable, setShowTable] = useState(false);
  const [dbOrgs, setDbOrgs] = useState<Organization[]>([]);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/organizations`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.organizations)) return;
        const knownNames = new Set(
          ORGANIZATIONS.map((o) => o.name.trim().toLowerCase())
        );
        const validCats: OrgCategory[] = [
          "ALLIE",
          "MEMBRE_ACTIF",
          "PARTENAIRE",
          "INSTITUTIONNEL",
        ];
        const extras: Organization[] = data.organizations
          .filter(
            (o: any) =>
              o?.name && !knownNames.has(String(o.name).trim().toLowerCase())
          )
          .map((o: any) => {
            const cat: OrgCategory = validCats.includes(o.category)
              ? o.category
              : "ALLIE";
            const slug = String(o.name)
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "");
            const label = String(o.name).trim();
            const acronym = label.split(",")[0].trim().slice(0, 14);
            const initials = acronym
              .split(/\s+/)
              .map((w: string) => w[0] || "")
              .join("")
              .slice(0, 4)
              .toUpperCase();
            return {
              slug: `db-${o.id}-${slug}`,
              name: label,
              displayName: label,
              shortName: acronym,
              initials: initials || "ORG",
              category: cat,
              logoUrl: o.logoUrl || "/logos/inspir.png",
              logoStatus: o.logoUrl ? "confirmed" : "to_confirm",
              sourceLabel: "Base de données officielle INSP!R Sénégal",
              region: "Sénégal",
              thematic: "Protection sociale",
              description:
                "Organisation enregistrée et synchronisée en temps réel depuis la base de données PostgreSQL d'INSP!R Sénégal.",
              mission: "Contribuer au plaidoyer pour le droit à la protection sociale universelle au Sénégal.",
              lat: 14.7167,
              lng: -17.4677,
              relatedSlugs: [],
            };
          });
        setDbOrgs(extras);
      })
      .catch(() => {
        // Fallback silencieux
      });
    return () => {
      active = false;
    };
  }, []);

  const allOrganizations = useMemo(
    () => [...dbOrgs, ...ORGANIZATIONS],
    [dbOrgs]
  );
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filterList = (list: Organization[]) => {
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.displayName.toLowerCase().includes(q) ||
        (o.shortName && o.shortName.toLowerCase().includes(q)) ||
        o.thematic.toLowerCase().includes(q) ||
        o.region.toLowerCase().includes(q)
    );
  };

  const filteredAll = useMemo(() => {
    const base =
      activeTab === "ALL"
        ? allOrganizations
        : allOrganizations.filter((o) => o.category === activeTab);
    return filterList(base);
  }, [allOrganizations, activeTab, search]);

  const currentHero = PARTNER_HERO_THEMES[activeTab];

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-10">
        {/* HERO DYNAMIQUE EN FONCTION DU TITRE / CATÉGORIE (EFFET WOW) */}
        <section className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[430px] flex flex-col justify-between">
          <div className="absolute inset-0">
            <img
              key={currentHero.bgImage}
              src={currentHero.bgImage}
              alt={currentHero.title}
              className="w-full h-full object-cover object-center scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#04101f]/95 via-[#071c35]/88 to-[#04101f]/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04101f] via-transparent to-[#04101f]/40" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide shadow-md"
                  style={{ backgroundColor: "#006837", color: "#ffffff" }}
                >
                  Écosystème & Annuaire officiel
                </span>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: "rgba(11, 37, 69, 0.85)",
                    color: "#7dd3fc",
                  }}
                >
                  {currentHero.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight text-white leading-[1.15]">
                {currentHero.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              {/* Onglets de filtrage par catégorie intégrés au Hero */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {(
                  [
                    { id: "ALL", label: `Tous (${allOrganizations.length})` },
                    {
                      id: "MEMBRE_ACTIF",
                      label: `Membres actifs (${MEMBRES_ACTIFS.length})`,
                    },
                    { id: "ALLIE", label: `Alliés (${allOrganizations.filter((o) => o.category === "ALLIE").length})` },
                    {
                      id: "PARTENAIRE",
                      label: `Partenaires (${PARTENAIRES.length})`,
                    },
                    {
                      id: "INSTITUTIONNEL",
                      label: `Institutionnels (${INSTITUTIONNELS.length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className="px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
                    style={
                      activeTab === tab.id
                        ? {
                            backgroundColor: "#006837",
                            color: "#ffffff",
                            boxShadow: "0 4px 14px rgba(0,104,55,0.45)",
                          }
                        : {
                            backgroundColor: "rgba(15, 23, 42, 0.72)",
                            color: "#f8fafc",
                            border: "1px solid rgba(255,255,255,0.22)",
                          }
                    }
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mosaïque visuelle interactive à droite du Hero */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: currentHero.gallery[0].src,
                    title: currentHero.title,
                    subtitle: currentHero.gallery[0].label,
                  })
                }
                className="col-span-2 group relative h-44 sm:h-48 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl cursor-pointer text-left"
              >
                <img
                  src={currentHero.gallery[0].src}
                  alt={currentHero.gallery[0].label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white font-bold">
                  <span>{currentHero.gallery[0].label}</span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px]"
                    style={{ backgroundColor: "#006837", color: "#ffffff" }}
                  >
                    Agrandir
                  </span>
                </div>
              </button>

              {currentHero.gallery.slice(1).map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: item.src,
                      title: currentHero.title,
                      subtitle: item.label,
                    })
                  }
                  className="group relative h-28 rounded-2xl overflow-hidden border border-white/20 shadow-lg cursor-pointer text-left"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-bold text-white leading-tight line-clamp-2">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Barre d'outils recherche + tableau des sources */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.inspir.global/fr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#10223a] border border-slate-200 dark:border-white/15 px-4 py-2 text-xs font-bold text-[#2b99d6] hover:underline"
            >
              Réseau mondial : www.inspir.global/fr ↗
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un organisme (ex. ANPEJ, Enda, DGPSN, MFS...)"
              className="rounded-full bg-white dark:bg-[#11243e] border border-slate-200 dark:border-white/25 px-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#006837] w-72"
            />
            <button
              type="button"
              onClick={() => setShowTable(!showTable)}
              className="rounded-full bg-white dark:bg-white/10 hover:bg-slate-100 dark:hover:bg-white/20 border border-slate-200 dark:border-white/25 px-4 py-2 text-xs font-semibold text-[#006837] dark:text-teal-200 transition-colors cursor-pointer"
            >
              {showTable
                ? "Masquer le répertoire des liens"
                : "Voir le tableau des sources et liens"}
            </button>
          </div>
        </div>

        {/* Tableau récapitulatif complet des sources et liens officiels (repliable) */}
        {showTable && (
          <div className="mb-12 rounded-2xl bg-white dark:bg-[#0c1d34] border border-slate-200/90 dark:border-white/20 p-6 overflow-x-auto shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Répertoire officiel des organismes, logos et sources disponibles
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-4">
              Conformément au cahier des charges, les logos officiels extraits des bulletins et sources institutionnelles sont affichés. Lorsqu&apos;un logo reste à confirmer par l&apos;organisme, ses initiales sont affichées dans un cercle sans inventer d&apos;identité visuelle.
            </p>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/15 text-[#006837] dark:text-teal-300 text-[11px] font-bold">
                  <th className="py-2.5 px-3">N°</th>
                  <th className="py-2.5 px-3">Organisme</th>
                  <th className="py-2.5 px-3">Catégorie</th>
                  <th className="py-2.5 px-3">Visuel ou initiales</th>
                  <th className="py-2.5 px-3">Source et lien officiel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {allOrganizations.map((org, i) => (
                  <tr
                    key={org.slug}
                    onClick={() => setSelectedOrg(org)}
                    className="hover:bg-[#f4f7f9] dark:hover:bg-white/5 cursor-pointer"
                  >
                    <td className="py-2.5 px-3 text-slate-400 font-mono">
                      {i + 1}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                      {org.name}
                      {org.needsValidation && (
                        <span className="ml-2 text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                          À confirmer
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#006837]/10 text-[#006837] dark:bg-[#0d5c46] dark:text-[#4ade80]">
                        {CATEGORY_LABELS[org.category]}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      {org.logoUrl ? (
                        <span className="text-[#006837] dark:text-emerald-300 font-semibold">
                          Logo officiel intégré
                        </span>
                      ) : (
                        <span className="text-[#2b99d6] dark:text-teal-300 font-mono">
                          Cercle initiales « {org.initials} »
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      {org.website ? (
                        <a
                          href={org.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#2b99d6] dark:text-teal-300 hover:underline font-medium"
                        >
                          {org.sourceLabel} ↗
                        </a>
                      ) : (
                        <span className="text-slate-500 dark:text-slate-400">
                          {org.sourceLabel}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Affichage en grille 3 colonnes */}
        {activeTab !== "ALL" ? (
          <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAll.map((org) => (
                <PartnerCard
                  key={org.slug}
                  org={org}
                  onSelect={(o) => setSelectedOrg(o)}
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="space-y-14">
            {/* 1. MEMBRES ACTIFS */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    1. Membres actifs
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    INSP!R Sénégal compte <strong>25 membres</strong> au total : <strong>13 membres actifs</strong> et <strong>12 alliés</strong> (fiches détaillées en cours de consolidation via l&apos;outil de collecte officiel).
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#006837]/10 text-[#006837] dark:bg-[#065f46] dark:text-[#6ee7b7]">
                  13 membres actifs ({filterList(MEMBRES_ACTIFS).length} fiches publiées)
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(MEMBRES_ACTIFS).map((org) => (
                  <PartnerCard
                    key={org.slug}
                    org={org}
                    onSelect={(o) => setSelectedOrg(o)}
                  />
                ))}
              </div>
            </section>

            {/* 2. ALLIÉS */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    2. Alliés du réseau
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Organisations syndicales, faîtières mutualistes, fédérations professionnelles et associations alliées du plaidoyer.
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#006837]/10 text-[#006837] dark:bg-[#0d5c46] dark:text-[#4ade80]">
                  12 alliés ({filterList(ALLIES).length} fiches publiées)
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(ALLIES).map((org) => (
                  <PartnerCard
                    key={org.slug}
                    org={org}
                    onSelect={(o) => setSelectedOrg(o)}
                  />
                ))}
              </div>
            </section>

            {/* 3. PARTENAIRES TECHNIQUES ET FINANCIERS */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    3. Partenaires techniques et financiers
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Partenaires techniques et coopération internationale (Union européenne, WSM, Mutualité Chrétienne, DGD). Liste des partenaires financiers consolidée avec la Coordonnatrice nationale.
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#2b99d6]/12 text-[#1d7fb8] dark:bg-[#0c4a6e] dark:text-[#7dd3fc]">
                  {filterList(PARTENAIRES).length} partenaires
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(PARTENAIRES).map((org) => (
                  <PartnerCard
                    key={org.slug}
                    org={org}
                    onSelect={(o) => setSelectedOrg(o)}
                  />
                ))}
              </div>
            </section>

            {/* 4. RELATIONS INSTITUTIONNELLES ET RÉSEAUX INTERNATIONAUX */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    4. Institutions publiques et réseaux internationaux
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    INSP!R Sénégal interagit avec l&apos;ensemble des acteurs institutionnels nationaux (SEN-CSU, DGPSN, Ministère de la Famille, de l&apos;Action sociale et des Solidarités, Assemblée nationale) et s&apos;inscrit dans des réseaux internationaux engagés pour la protection sociale universelle.
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-200/80 text-slate-700 dark:bg-[#1e3a5f] dark:text-[#93c5fd]">
                  {filterList(INSTITUTIONNELS).length} institutions &amp; réseaux
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(INSTITUTIONNELS).map((org) => (
                  <PartnerCard
                    key={org.slug}
                    org={org}
                    onSelect={(o) => setSelectedOrg(o)}
                  />
                ))}
              </div>

              {/* Encart dédié aux réseaux internationaux */}
              <div className="mt-6 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3">
                <h3 className="text-base font-extrabold text-[#006837] dark:text-emerald-400">
                  Réseaux internationaux auxquels INSP!R Sénégal est lié
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 dark:text-slate-200">
                  <div className="rounded-xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-3.5">
                    <p className="font-extrabold text-slate-900 dark:text-white">INSP!R International &amp; Afrique de l&apos;Ouest</p>
                    <p className="mt-1">17 réseaux nationaux et 4 réseaux continentaux mobilisés pour le droit humain à la protection sociale (inspir.global).</p>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-3.5">
                    <p className="font-extrabold text-slate-900 dark:text-white">We Social Movements (WSM)</p>
                    <p className="mt-1">Réseau international de mouvements sociaux soutenant le travail décent et la protection sociale en Afrique, Asie et Amérique latine.</p>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-3.5">
                    <p className="font-extrabold text-slate-900 dark:text-white">Coalition mondiale (OIT / Recommandation n°202)</p>
                    <p className="mt-1">Plaidoyer international pour les socles nationaux de protection sociale et la couverture sanitaire universelle.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Bandeau d'appel à adhésion / exploration carte */}
        <div className="keep-white-text mt-16 rounded-3xl bg-gradient-to-r from-[#006837] via-[#047842] to-[#2b99d6] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h3 className="text-2xl font-black text-white mb-2">
              Visualiser les interconnexions et l&apos;ancrage territorial du réseau
            </h3>
            <p className="text-sm text-white/90 max-w-2xl">
              Explorez la carte interactive des 14 régions du Sénégal, les cellules de veille citoyenne (CVC) et la carte animée de l&apos;écosystème INSP!R Sénégal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/carte"
              className="rounded-full bg-white text-[#006837] hover:bg-slate-100 font-bold px-6 py-3 text-sm transition-colors shadow-xs"
            >
              Ouvrir la carte interactive →
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-6 py-3 text-sm transition-colors"
            >
              Rejoindre le réseau
            </Link>
          </div>
        </div>
      </div>

      {/* Fiche déroulante détaillée */}
      <OrganizationDrawer
        org={selectedOrg}
        onClose={() => setSelectedOrg(null)}
        onSelectOrg={(nextOrg) => setSelectedOrg(nextOrg)}
      />

      {/* Lightbox plein écran */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[86dvh] bg-[#071526] border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/15 bg-[#040d1a]">
              <span className="text-xs font-bold text-emerald-400 truncate">
                {lightbox.subtitle || 'Partenaires • INSP!R Sénégal'}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="shrink-0 px-3 py-1 rounded-full text-xs font-bold cursor-pointer"
                style={{ backgroundColor: "#006837", color: "#ffffff" }}
              >
                Fermer ✕
              </button>
            </div>
            <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center p-2 sm:p-3 overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[52dvh] max-w-full w-auto h-auto object-contain rounded-lg"
              />
            </div>
            <div className="shrink-0 px-4 py-3 text-white border-t border-white/15 max-h-[20dvh] overflow-y-auto">
              <h3 className="text-xs sm:text-sm font-black leading-snug">{lightbox.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
