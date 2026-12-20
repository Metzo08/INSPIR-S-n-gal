"use client";

import { useState, useMemo } from "react";
import {
  ORGANIZATIONS,
  INSPIR_SENEGAL_HUB,
  CATEGORY_LABELS,
  type Organization,
  type OrgCategory,
} from "@/lib/organizations";
import OrganizationDrawer from "@/components/OrganizationDrawer";

export default function EcosystemMap() {
  const [filter, setFilter] = useState<"ALL" | OrgCategory>("ALL");
  const [search, setSearch] = useState("");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);

  // Exclure INSP!R International des orbites : seul INSP!R Sénégal figure au centre de la carte
  const mapOrganizations = useMemo(
    () => ORGANIZATIONS.filter((o) => o.slug !== "inspir-int"),
    []
  );

  const filteredOrgs = useMemo(() => {
    return mapOrganizations.filter((o) => {
      if (filter !== "ALL" && o.category !== filter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          o.name.toLowerCase().includes(q) ||
          o.displayName.toLowerCase().includes(q) ||
          (o.shortName && o.shortName.toLowerCase().includes(q)) ||
          o.thematic.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [mapOrganizations, filter, search]);

  // Calcul des coordonnées sur 3 orbites concentriques autour du centre (500, 360)
  const nodes = useMemo(() => {
    const cx = 500;
    const cy = 360;

    const ring1 = mapOrganizations.filter((o) => o.category === "MEMBRE_ACTIF");
    const ring2 = mapOrganizations.filter((o) => o.category === "PARTENAIRE");
    const ring3 = mapOrganizations.filter(
      (o) => o.category === "ALLIE" || o.category === "INSTITUTIONNEL"
    );

    const placeRing = (
      items: Organization[],
      rx: number,
      ry: number,
      offsetDeg: number
    ) =>
      items.map((org, idx) => {
        const angle =
          ((idx / items.length) * 360 + offsetDeg) * (Math.PI / 180);
        return {
          org,
          x: Math.round(cx + rx * Math.cos(angle)),
          y: Math.round(cy + ry * Math.sin(angle)),
        };
      });

    return [
      ...placeRing(ring1, 155, 118, -90),
      ...placeRing(ring2, 275, 198, -30),
      ...placeRing(ring3, 415, 285, -75),
    ];
  }, [mapOrganizations]);

  const nodeMap = useMemo(() => {
    const m = new Map<string, { org: Organization; x: number; y: number }>();
    nodes.forEach((n) => m.set(n.org.slug, n));
    return m;
  }, [nodes]);

  const hoveredOrg = hoveredSlug ? nodeMap.get(hoveredSlug)?.org : null;

  const isHighlighted = (slug: string) => {
    if (!hoveredSlug) return true;
    if (hoveredSlug === slug) return true;
    const h = nodeMap.get(hoveredSlug)?.org;
    return h ? h.relatedSlugs.includes(slug) : false;
  };

  const handleNodeClick = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    // Sur mobile/tactile : si l'organisme est déjà sélectionné (2ème toucher), ouvrir sa fiche
    if (hoveredSlug === org.slug) {
      setSelectedOrg(org);
    } else {
      // 1er toucher : illuminer d'abord les interconnexions
      setHoveredSlug(org.slug);
    }
  };

  const handleBackgroundClick = () => {
    setHoveredSlug(null);
  };

  return (
    <div
      className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-8 shadow-xs w-full min-w-0 max-w-full overflow-hidden"
      suppressHydrationWarning
    >
      {/* En-tête et filtres */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-block text-xs font-bold text-[#006837] dark:text-emerald-400 mb-1">
            Écosystème interactif
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Carte animée du réseau INSP!R Sénégal
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Touchez un logo ou un cercle pour afficher ses interconnexions, puis touchez à nouveau pour ouvrir sa fiche détaillée.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(
            [
              { id: "ALL", label: `Tous (${mapOrganizations.length})` },
              { id: "MEMBRE_ACTIF", label: `Membres actifs (${mapOrganizations.filter((o) => o.category === "MEMBRE_ACTIF").length})` },
              { id: "ALLIE", label: `Alliés (${mapOrganizations.filter((o) => o.category === "ALLIE").length})` },
              { id: "PARTENAIRE", label: `Partenaires (${mapOrganizations.filter((o) => o.category === "PARTENAIRE").length})` },
              { id: "INSTITUTIONNEL", label: `Institutionnels (${mapOrganizations.filter((o) => o.category === "INSTITUTIONNEL").length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filter === tab.id
                  ? "keep-white-text bg-[#006837] text-white shadow-2xs"
                  : "bg-[#f4f7f9] dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 border border-slate-200/80 dark:border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Barre de recherche et légende des 3 orbites */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 text-xs">
        <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#006837] inline-block" />
            Orbite interne : <strong>Membres actifs</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#2b99d6] inline-block" />
            Orbite médiane : <strong>Partenaires</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-teal-500 inline-block" />
            Orbite externe : <strong>Alliés et institutionnels</strong>
          </span>
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher un organisme (ex. GRAIM, ANHMS, WSM, Enda…)"
          className="w-full sm:w-72 rounded-full bg-[#f4f7f9] dark:bg-[#132946] border border-slate-200 dark:border-white/25 px-4 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#006837]"
        />
      </div>

      {/* Graphe SVG interactif - 100% responsive et fluide sur mobile */}
      <div className="keep-white-text relative w-full overflow-hidden rounded-2xl bg-[#071426] border border-slate-200 dark:border-white/10">
        <svg
          viewBox="0 0 1000 720"
          className="w-full h-auto block select-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Carte interactive des interconnexions du réseau INSP!R Sénégal"
          onClick={handleBackgroundClick}
        >
          <defs>
            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#006837" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#071426" stopOpacity="0" />
            </radialGradient>
            <clipPath id="clip-hub-inspir">
              <circle cx="0" cy="0" r="41" />
            </clipPath>
            {nodes.map(({ org }) => {
              const r =
                org.category === "MEMBRE_ACTIF"
                  ? 32
                  : org.category === "PARTENAIRE"
                  ? 29
                  : 26;
              return (
                <clipPath key={`clip-${org.slug}`} id={`clip-org-${org.slug}`}>
                  <circle cx="0" cy="0" r={r - 3} />
                </clipPath>
              );
            })}
          </defs>

          {/* Halo central */}
          <circle cx="500" cy="360" r="220" fill="url(#hubGlow)" />

          {/* 3 anneaux d'orbites */}
          <ellipse
            cx="500"
            cy="360"
            rx="155"
            ry="118"
            fill="none"
            stroke="#10b981"
            strokeOpacity="0.3"
            strokeDasharray="5 5"
          />
          <ellipse
            cx="500"
            cy="360"
            rx="275"
            ry="198"
            fill="none"
            stroke="#2b99d6"
            strokeOpacity="0.28"
            strokeDasharray="6 6"
          />
          <ellipse
            cx="500"
            cy="360"
            rx="415"
            ry="285"
            fill="none"
            stroke="#2dd4bf"
            strokeOpacity="0.22"
            strokeDasharray="4 8"
          />

          {/* Lignes d'interconnexion entre organismes liés */}
          {nodes.map(({ org, x, y }) =>
            org.relatedSlugs.map((targetSlug) => {
              const target = nodeMap.get(targetSlug);
              if (!target) return null;
              const activePair =
                hoveredSlug === org.slug || hoveredSlug === targetSlug;
              return (
                <line
                  key={`${org.slug}-${targetSlug}`}
                  x1={x}
                  y1={y}
                  x2={target.x}
                  y2={target.y}
                  stroke={activePair ? "#2b99d6" : "#334155"}
                  strokeWidth={activePair ? 2 : 0.7}
                  strokeOpacity={activePair ? 0.85 : 0.22}
                />
              );
            })
          )}

          {/* Lignes lumineuses entre le nœud central INSP!R Sénégal et chaque organisme */}
          {nodes.map(({ org, x, y }) => {
            const visible = filteredOrgs.some((o) => o.slug === org.slug);
            if (!visible) return null;
            const highlighted = isHighlighted(org.slug);
            const strokeColor =
              org.category === "MEMBRE_ACTIF"
                ? "#10b981"
                : org.category === "PARTENAIRE"
                ? "#2b99d6"
                : "#2dd4bf";

            return (
              <g key={`link-${org.slug}`}>
                <line
                  x1={500}
                  y1={360}
                  x2={x}
                  y2={y}
                  stroke={strokeColor}
                  strokeWidth={hoveredSlug === org.slug ? 2.8 : 1.3}
                  strokeOpacity={highlighted ? 0.75 : 0.15}
                  className="animate-pulse-glow"
                />
              </g>
            );
          })}

          {/* Nœud central unique : INSP!R Sénégal — ouvre la fiche et le formulaire dédiés */}
          <g
            transform="translate(500, 360)"
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedOrg(INSPIR_SENEGAL_HUB);
            }}
          >
            <circle
              r="52"
              fill="#006837"
              stroke="#2b99d6"
              strokeWidth="3"
            />
            <circle r="43" fill="#ffffff" />
            <g clipPath="url(#clip-hub-inspir)">
              <image
                href="/logos/inspir.png"
                x="-30"
                y="-20"
                width="60"
                height="40"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
            <text
              y="68"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontWeight="900"
            >
              INSP!R Sénégal
            </text>
          </g>

          {/* Nœuds des 21 organisations */}
          {nodes.map(({ org, x, y }) => {
            const visible = filteredOrgs.some((o) => o.slug === org.slug);
            const highlighted = isHighlighted(org.slug);
            const ringColor =
              org.category === "MEMBRE_ACTIF"
                ? "#10b981"
                : org.category === "PARTENAIRE"
                ? "#2b99d6"
                : "#2dd4bf";
            const radius =
              org.category === "MEMBRE_ACTIF"
                ? 32
                : org.category === "PARTENAIRE"
                ? 29
                : 26;
            const logoHalf = Math.round(radius * 0.66);

            return (
              <g
                key={org.slug}
                transform={`translate(${x}, ${y})`}
                style={{
                  opacity: !visible ? 0.12 : highlighted ? 1 : 0.3,
                  transition: "opacity 200ms ease",
                }}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredSlug(org.slug)}
                onMouseLeave={() => {
                  if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
                    setHoveredSlug(null);
                  }
                }}
                onClick={(e) => handleNodeClick(e, org)}
              >
                <circle
                  r={hoveredSlug === org.slug ? radius + 4 : radius}
                  fill={org.logoUrl ? "#ffffff" : "#122b46"}
                  stroke={ringColor}
                  strokeWidth={hoveredSlug === org.slug ? 3.5 : 2.5}
                />
                {org.logoUrl ? (
                  <g clipPath={`url(#clip-org-${org.slug})`}>
                    <circle r={radius - 3} fill="#ffffff" />
                    <image
                      href={org.logoUrl}
                      x={-logoHalf}
                      y={-logoHalf}
                      width={logoHalf * 2}
                      height={logoHalf * 2}
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                ) : (
                  <text
                    y="4"
                    textAnchor="middle"
                    fill="#38bdf8"
                    fontSize="11.5"
                    fontWeight="900"
                  >
                    {org.initials}
                  </text>
                )}
                <text
                  y={radius + 15}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {org.shortName || org.displayName.slice(0, 18)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Infobulle dynamique en bas de la carte (données réelles d'interconnexion) */}
        {hoveredOrg ? (
          <div className="bg-[#10243e]/95 border-t border-white/15 px-4 sm:px-5 py-3 sm:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full font-bold text-[11px]"
                  style={{ backgroundColor: "#006837", color: "#ffffff" }}
                >
                  {CATEGORY_LABELS[hoveredOrg.category]}
                </span>
                <strong className="text-white text-sm truncate">{hoveredOrg.name}</strong>
                <span className="text-slate-300 text-xs">
                  - {hoveredOrg.thematic} ({hoveredOrg.region})
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                <strong className="text-emerald-300">
                  Synergies réelles (Bulletins n°3 &amp; n°4) :
                </strong>{" "}
                {hoveredOrg.thematicGroup
                  ? `Groupe thématique « ${hoveredOrg.thematicGroup} », `
                  : "Coopération internationale & appui institutionnel, "}
                Connecté à{" "}
                <span className="text-white font-semibold">
                  {hoveredOrg.relatedSlugs
                    .map(
                      (s) =>
                        ORGANIZATIONS.find((o) => o.slug === s)?.shortName ||
                        s.toUpperCase()
                    )
                    .join(", ")}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0 pt-1 md:pt-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedOrg(hoveredOrg);
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Voir la fiche de l'organisation</span>
                <span>→</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredSlug(null);
                }}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Désélectionner"
              >
                ✕
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#0b1b30]/90 border-t border-white/10 px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
            <span>
              <strong className="text-emerald-400">Sources des interconnexions :</strong>{" "}
              Les liens entre organisations reflètent les 5 groupes thématiques officiels d&apos;INSP!R Sénégal, les conventions WSM / DGD / MC (2022-2026) et les cadres de concertation avec la DGPSN et le Ministère (Bulletins n°3 et n°4).
            </span>
            <span className="text-sky-300 font-semibold">
              Touchez ou survolez un organisme pour révéler ses synergies
            </span>
          </div>
        )}
      </div>

      {/* Panneau latéral déroulant au clic (§7.3) */}
      <OrganizationDrawer
        org={selectedOrg}
        onClose={() => setSelectedOrg(null)}
        onSelectOrg={(nextOrg) => setSelectedOrg(nextOrg)}
      />
    </div>
  );
}
