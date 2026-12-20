"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ORGANIZATIONS,
  CATEGORY_LABELS,
  type Organization,
} from "@/lib/organizations";
import { CVC_REGIONS, type CVCRegion } from "@/lib/bulletinsData";
import EcosystemMap from "@/components/EcosystemMap";
import OrganizationDrawer from "@/components/OrganizationDrawer";

/**
 * Coordonnées exactes calibrées sur la vraie carte du Sénégal (/maps/senegal-map-real.png, 1024x532)
 * et données officielles des 14 régions (GalsenAPI / ANSD RGPH-5)
 */
interface GalsenRegionPin {
  pcode: string;
  isoCode: string;
  region: string;
  capital: string;
  departements: string[];
  superficieKm2: string;
  populationRGPH5: string;
  dotX: number;
  dotY: number;
  btnX: number;
  btnY: number;
  fillColor: string;
  zone: string;
}

const GALSEN_14_REGIONS: GalsenRegionPin[] = [
  {
    pcode: "SN08",
    isoCode: "SN-SL",
    region: "Saint-Louis",
    capital: "Saint-Louis",
    departements: ["Saint-Louis", "Dagana", "Podor"],
    superficieKm2: "19 241 km²",
    populationRGPH5: "1 202 442 hab.",
    dotX: 369,
    dotY: 152,
    btnX: 312,
    btnY: 132,
    fillColor: "#2563eb",
    zone: "Zone Nord • Vallée du Fleuve Sénégal",
  },
  {
    pcode: "SN07",
    isoCode: "SN-LG",
    region: "Louga",
    capital: "Louga",
    departements: ["Louga", "Kébémer", "Linguère"],
    superficieKm2: "24 889 km²",
    populationRGPH5: "1 125 908 hab.",
    dotX: 389,
    dotY: 183,
    btnX: 438,
    btnY: 178,
    fillColor: "#d97706",
    zone: "Zone Sylvopastorale & Ndiambour",
  },
  {
    pcode: "SN09",
    isoCode: "SN-MT",
    region: "Matam",
    capital: "Matam",
    departements: ["Matam", "Kanel", "Ranérou-Ferlo"],
    superficieKm2: "29 445 km²",
    populationRGPH5: "831 629 hab.",
    dotX: 605,
    dotY: 180,
    btnX: 595,
    btnY: 156,
    fillColor: "#ea580c",
    zone: "Zone Nord-Est • Ferlo & Dandé Mayo",
  },
  {
    pcode: "SN01",
    isoCode: "SN-DK",
    region: "Dakar",
    capital: "Dakar",
    departements: ["Dakar", "Pikine", "Guédiawaye", "Rufisque", "Keur Massar"],
    superficieKm2: "547 km²",
    populationRGPH5: "4 004 427 hab.",
    dotX: 301,
    dotY: 250,
    btnX: 245,
    btnY: 248,
    fillColor: "#e11d48",
    zone: "Presqu'île du Cap-Vert • Capitale nationale",
  },
  {
    pcode: "SN02",
    isoCode: "SN-TH",
    region: "Thiès",
    capital: "Thiès",
    departements: ["Thiès", "Mbour", "Tivaouane"],
    superficieKm2: "6 670 km²",
    populationRGPH5: "2 463 678 hab.",
    dotX: 338,
    dotY: 243,
    btnX: 342,
    btnY: 218,
    fillColor: "#0284c7",
    zone: "Zone Ouest • Siège de coordination INSP!R Sénégal",
  },
  {
    pcode: "SN03",
    isoCode: "SN-DB",
    region: "Diourbel",
    capital: "Diourbel",
    departements: ["Diourbel", "Bambey", "Mbacké"],
    superficieKm2: "4 824 km²",
    populationRGPH5: "2 080 335 hab.",
    dotX: 392,
    dotY: 252,
    btnX: 432,
    btnY: 238,
    fillColor: "#9333ea",
    zone: "Bassin arachidier • Baol",
  },
  {
    pcode: "SN04",
    isoCode: "SN-FK",
    region: "Fatick",
    capital: "Fatick",
    departements: ["Fatick", "Foundiougne", "Gossas"],
    superficieKm2: "6 849 km²",
    populationRGPH5: "906 918 hab.",
    dotX: 375,
    dotY: 276,
    btnX: 312,
    btnY: 280,
    fillColor: "#0d9488",
    zone: "Delta du Sine-Saloum • Centre-Ouest",
  },
  {
    pcode: "SN05",
    isoCode: "SN-KL",
    region: "Kaolack",
    capital: "Kaolack",
    departements: ["Kaolack", "Guinguinéo", "Nioro du Rip"],
    superficieKm2: "5 357 km²",
    populationRGPH5: "1 336 719 hab.",
    dotX: 400,
    dotY: 290,
    btnX: 402,
    btnY: 312,
    fillColor: "#059669",
    zone: "Bassin arachidier • Pôle ROP / APROFES",
  },
  {
    pcode: "SN06",
    isoCode: "SN-KA",
    region: "Kaffrine",
    capital: "Kaffrine",
    departements: ["Kaffrine", "Birkelane", "Koungheul", "Malem-Hodar"],
    superficieKm2: "11 262 km²",
    populationRGPH5: "820 405 hab.",
    dotX: 442,
    dotY: 292,
    btnX: 482,
    btnY: 284,
    fillColor: "#db2777",
    zone: "Centre • Ndoucoumane",
  },
  {
    pcode: "SN10",
    isoCode: "SN-TC",
    region: "Tambacounda",
    capital: "Tambacounda",
    departements: ["Tambacounda", "Bakel", "Goudiry", "Koumpentoum"],
    superficieKm2: "42 364 km²",
    populationRGPH5: "987 151 hab.",
    dotX: 574,
    dotY: 318,
    btnX: 608,
    btnY: 295,
    fillColor: "#16a34a",
    zone: "Sénégal Oriental",
  },
  {
    pcode: "SN11",
    isoCode: "SN-KE",
    region: "Kédougou",
    capital: "Kédougou",
    departements: ["Kédougou", "Salémata", "Saraya"],
    superficieKm2: "16 800 km²",
    populationRGPH5: "245 146 hab.",
    dotX: 678,
    dotY: 402,
    btnX: 662,
    btnY: 376,
    fillColor: "#7c3aed",
    zone: "Sud-Est • Badiar & Pays Bassari",
  },
  {
    pcode: "SN12",
    isoCode: "SN-KD",
    region: "Kolda",
    capital: "Kolda",
    departements: ["Kolda", "Médina Yoro Foulah", "Vélingara"],
    superficieKm2: "13 771 km²",
    populationRGPH5: "914 798 hab.",
    dotX: 488,
    dotY: 384,
    btnX: 515,
    btnY: 398,
    fillColor: "#0891b2",
    zone: "Haute-Casamance • Fouladou",
  },
  {
    pcode: "SN13",
    isoCode: "SN-SE",
    region: "Sédhiou",
    capital: "Sédhiou",
    departements: ["Sédhiou", "Bounkiling", "Goudomp"],
    superficieKm2: "7 341 km²",
    populationRGPH5: "589 266 hab.",
    dotX: 432,
    dotY: 392,
    btnX: 432,
    btnY: 368,
    fillColor: "#65a30d",
    zone: "Moyenne-Casamance • Pakao",
  },
  {
    pcode: "SN14",
    isoCode: "SN-ZG",
    region: "Ziguinchor",
    capital: "Ziguinchor",
    departements: ["Ziguinchor", "Bignona", "Oussouye"],
    superficieKm2: "7 352 km²",
    populationRGPH5: "617 568 hab.",
    dotX: 386,
    dotY: 406,
    btnX: 332,
    btnY: 408,
    fillColor: "#15803d",
    zone: "Basse-Casamance",
  },
];

export default function CartePage() {
  const [selectedRegion, setSelectedRegion] = useState<string>("ALL");
  const [selectedCVC, setSelectedCVC] = useState<CVCRegion>(CVC_REGIONS[0]);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const handleSelectRegion = (regionName: string) => {
    if (regionName === "ALL") {
      setSelectedRegion("ALL");
      setSelectedCVC(CVC_REGIONS[0]);
      return;
    }
    setSelectedRegion(regionName);
    const foundCVC = CVC_REGIONS.find((c) => c.region === regionName);
    if (foundCVC) {
      setSelectedCVC(foundCVC);
    }
  };

  const activeGalsenGeo =
    GALSEN_14_REGIONS.find(
      (g) =>
        g.region ===
        (selectedRegion === "ALL" ? selectedCVC.region : selectedRegion)
    ) || GALSEN_14_REGIONS[0];

  const filteredOrgsByRegion =
    selectedRegion === "ALL"
      ? ORGANIZATIONS
      : ORGANIZATIONS.filter(
          (o) =>
            o.region.toLowerCase().includes(selectedRegion.toLowerCase()) ||
            o.region === "National" ||
            o.address?.toLowerCase().includes("14 régions")
        );

  const heroTitle =
    selectedRegion === "ALL"
      ? "Carte interactive du réseau et des Cellules de veille citoyenne (CVC)"
      : `Région de ${selectedRegion} (${activeGalsenGeo.isoCode}), ${selectedCVC.name}`;

  const heroSubtitle =
    selectedRegion === "ALL"
      ? "Explorez la carte géographique réelle du Sénégal (référentiel GalsenAPI / ANSD), accédez à la page dédiée de chaque Cellule de veille citoyenne (CVC) et découvrez les 25 membres (13 membres actifs et 12 alliés) et partenaires du réseau."
      : `${selectedCVC.summary} Départements couverts : ${activeGalsenGeo.departements.join(", ")}.`;

  const heroBgImage =
    selectedRegion === "ALL" ? "/bulletins/cvc/cvc-matam.png" : selectedCVC.image;

  const isNationalCvcIllustration =
    selectedCVC.image.startsWith("/bulletins/b3/p4_");

  const heroGallery =
    selectedRegion === "ALL"
      ? [
          {
            src: "/bulletins/b9_42.png",
            label: "CVC Saint-Louis • Rapport alternatif",
          },
          {
            src: "/bulletins/cvc/cvc-matam.png",
            label: "CVC de Thiès • Émissions radio",
          },
          {
            src: "/bulletins/cvc/cvc-thies.png",
            label: "CVC de Kaolack • Dialogue citoyen",
          },
        ]
      : [
          {
            src: selectedCVC.image,
            label: isNationalCvcIllustration
              ? `${selectedCVC.name} • Dispositif national CVC`
              : `${selectedCVC.name} • Terrain (${selectedCVC.radioPartner || selectedCVC.region})`,
          },
          {
            src: "/bulletins/cvc/cvc-matam.png",
            label: "CVC de Thiès • Émissions radio (Bulletin n°4)",
          },
          {
            src: "/bulletins/b9_42.png",
            label: "Suivi citoyen des politiques publiques",
          },
        ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white" suppressHydrationWarning>
      <div className="max-w-[1360px] mx-auto px-3 sm:px-8 py-5 sm:py-10 space-y-6 sm:space-y-12 w-full min-w-0">
        {/* HERO DYNAMIQUE EFFET WOW SELON LA RÉGION / LE TITRE */}
        <section className="keep-white-text relative rounded-2xl sm:rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[320px] sm:min-h-[420px] flex flex-col justify-between w-full min-w-0">
          <div className="absolute inset-0">
            <img
              key={heroBgImage}
              src={heroBgImage}
              alt={heroTitle}
              className="w-full h-full object-cover object-center scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#04101f]/95 via-[#071c35]/85 to-[#04101f]/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04101f] via-transparent to-[#04101f]/40" />
          </div>

          <div className="relative z-10 p-4 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center min-w-0">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wide shadow-md"
                  style={{ backgroundColor: "#006837", color: "#ffffff" }}
                >
                  Cartographie territoriale • 14 régions & 46 départements
                </span>
                <span
                  className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: "rgba(11, 37, 69, 0.85)",
                    color: "#7dd3fc",
                  }}
                >
                  {selectedRegion === "ALL"
                    ? "Données GalsenAPI • 14 CVC actives"
                    : `${activeGalsenGeo.pcode} • ${activeGalsenGeo.populationRGPH5}`}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.55rem] font-black tracking-tight text-white leading-tight">
                {heroTitle}
              </h1>

              <p className="text-xs sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {heroSubtitle}
              </p>

              {/* Sélecteur rapide dans le Hero */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectRegion("ALL")}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                  style={
                    selectedRegion === "ALL"
                      ? {
                          backgroundColor: "#006837",
                          color: "#ffffff",
                          boxShadow: "0 4px 14px rgba(0,104,55,0.45)",
                        }
                      : {
                          backgroundColor: "rgba(255,255,255,0.12)",
                          color: "#ffffff",
                        }
                  }
                >
                  Toutes les 14 régions
                </button>
                {[
                  "Saint-Louis",
                  "Thiès",
                  "Dakar",
                  "Kaolack",
                  "Diourbel",
                  "Matam",
                  "Ziguinchor",
                ].map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => handleSelectRegion(reg)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border border-white/20"
                    style={
                      selectedRegion === reg
                        ? {
                            backgroundColor: "#2b99d6",
                            color: "#ffffff",
                          }
                        : {
                            backgroundColor: "rgba(15, 23, 42, 0.65)",
                            color: "#e2e8f0",
                          }
                    }
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            {/* Mosaïque visuelle dynamique à droite du Hero */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: heroGallery[0].src,
                    title: heroTitle,
                    subtitle: heroGallery[0].label,
                  })
                }
                className="col-span-2 group relative h-44 sm:h-48 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl cursor-pointer text-left"
              >
                <img
                  src={heroGallery[0].src}
                  alt={heroGallery[0].label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white font-bold">
                  <span>{heroGallery[0].label}</span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px]"
                    style={{ backgroundColor: "#006837", color: "#ffffff" }}
                  >
                    Agrandir
                  </span>
                </div>
              </button>

              {heroGallery.slice(1).map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: item.src,
                      title: heroTitle,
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

        {/* SECTION 1 : Vraie carte géographique du Sénégal et des 14 CVC */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start w-full min-w-0">
          {/* Colonne gauche : Vraie carte du Sénégal avec boutons cliquables géolocalisés */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0b1d35] border border-slate-200/90 dark:border-white/20 p-3.5 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#006837] dark:text-emerald-400 mb-0.5">
                  <span>Cartographie réelle du Sénégal • 14 régions (GalsenAPI / ANSD)</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white">
                  Les 14 cellules de veille citoyenne (CVC) au Sénégal
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  Cliquez sur une région directement sur la carte du Sénégal ou sur un bouton ci-dessous pour inspecter sa CVC, ses émissions radios et les organisations actives.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectRegion("ALL")}
                className="px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                style={
                  selectedRegion === "ALL"
                    ? { backgroundColor: "#006837", color: "#ffffff" }
                    : {
                        backgroundColor: "#e2e8f0",
                        color: "#0f172a",
                      }
                }
              >
                Toutes les 14 régions
              </button>
            </div>

            {/* Barre des 14 boutons régionaux synchronisés avec la carte (wrap propre sur mobile, zéro débordement) */}
            <div className="flex flex-wrap items-center gap-1.5 mb-4 pb-2.5 border-b border-slate-200/80 dark:border-white/10 w-full min-w-0">
              {GALSEN_14_REGIONS.map((r) => {
                const isActive =
                  selectedRegion === r.region ||
                  (selectedRegion === "ALL" &&
                    selectedCVC.region === r.region);
                return (
                  <button
                    key={r.region}
                    type="button"
                    onClick={() => handleSelectRegion(r.region)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                    style={
                      selectedRegion === r.region
                        ? {
                            backgroundColor: r.fillColor,
                            color: "#ffffff",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                          }
                        : isActive
                        ? {
                            backgroundColor: "#0f172a",
                            color: "#ffffff",
                          }
                        : {
                            backgroundColor: "#f1f5f9",
                            color: "#1e293b",
                          }
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{
                        backgroundColor:
                          selectedRegion === r.region ? "#ffffff" : r.fillColor,
                      }}
                    />
                    {r.region}
                  </button>
                );
              })}
            </div>

            {/* Vraie carte géographique du Sénégal (/maps/senegal-map-real.png) + marqueurs et boutons interactifs */}
            <div className="keep-white-text relative rounded-2xl bg-[#041122] border border-slate-200 dark:border-white/10 overflow-hidden shadow-inner w-full min-w-0 max-w-full">
              <svg
                viewBox="175 68 585 405"
                className="w-full h-auto select-none block"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Vraie carte géographique du Sénégal avec les 14 cellules de veille citoyenne (CVC)"
              >
                {/* Fond cartographique réel Google Maps du Sénégal (1024x532) */}
                <image
                  href="/maps/senegal-map-real.png"
                  x="0"
                  y="0"
                  width="1024"
                  height="532"
                  preserveAspectRatio="xMidYMid slice"
                />

                {/* Lignes de liaison entre les boutons et les chefs-lieux exacts + Marqueurs interactifs */}
                {GALSEN_14_REGIONS.map((geo) => {
                  const cvc = CVC_REGIONS.find(
                    (c) => c.region === geo.region
                  );
                  if (!cvc) return null;
                  const isSelected =
                    selectedRegion === geo.region ||
                    (selectedRegion === "ALL" &&
                      selectedCVC?.region === geo.region);
                  const isDimmed =
                    selectedRegion !== "ALL" && selectedRegion !== geo.region;
                  const isFeatured =
                    cvc.status === "Rapport alternatif publié" ||
                    cvc.status === "Pôle actif et émissions radio";
                  const btnWidth = Math.max(58, geo.region.length * 6.5 + 18);

                  return (
                    <g
                      key={`pin-${geo.region}`}
                      className="cursor-pointer transition-opacity duration-300"
                      style={{ opacity: isDimmed ? 0.55 : 1 }}
                      onClick={() => handleSelectRegion(geo.region)}
                    >
                      {/* Ligne fine reliant le point géographique exact au bouton pilule */}
                      <line
                        x1={geo.dotX}
                        y1={geo.dotY}
                        x2={geo.btnX}
                        y2={geo.btnY}
                        stroke={isSelected ? "#4ade80" : "#ffffff"}
                        strokeWidth={isSelected ? 1.8 : 1}
                        strokeOpacity={isSelected ? 0.95 : 0.55}
                        strokeDasharray={isSelected ? undefined : "2 2"}
                      />

                      {/* Halo radar sur le chef-lieu de région */}
                      {(isFeatured || isSelected) && (
                        <circle
                          cx={geo.dotX}
                          cy={geo.dotY}
                          r={isSelected ? 18 : 11}
                          fill={
                            cvc.status === "Rapport alternatif publié"
                              ? "#fbbf24"
                              : isSelected
                              ? "#22c55e"
                              : "#38bdf8"
                          }
                          fillOpacity={isSelected ? 0.45 : 0.25}
                          className="animate-pulse-glow"
                        />
                      )}

                      {/* Point géographique exact du chef-lieu */}
                      <circle
                        cx={geo.dotX}
                        cy={geo.dotY}
                        r={isSelected ? 6.5 : 4.5}
                        fill={
                          cvc.status === "Rapport alternatif publié"
                            ? "#fde047"
                            : isSelected
                            ? "#22c55e"
                            : geo.fillColor
                        }
                        stroke="#ffffff"
                        strokeWidth={isSelected ? 2.2 : 1.5}
                      />

                      {/* Bouton pilule cliquable sur la carte */}
                      <g transform={`translate(${geo.btnX}, ${geo.btnY})`}>
                        <rect
                          x={-btnWidth / 2}
                          y={-10.5}
                          width={btnWidth}
                          height={21}
                          rx={10.5}
                          fill={isSelected ? "#006837" : "#071526"}
                          fillOpacity={isSelected ? 0.98 : 0.88}
                          stroke={isSelected ? "#4ade80" : geo.fillColor}
                          strokeWidth={isSelected ? 2.2 : 1.4}
                        />
                        <circle
                          cx={-btnWidth / 2 + 8}
                          cy={0}
                          r={3}
                          fill={isSelected ? "#ffffff" : geo.fillColor}
                        />
                        <text
                          x={4}
                          y={3.2}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize={isSelected ? "10" : "9.2"}
                          fontWeight="800"
                        >
                          {geo.region}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>

              <div className="px-3.5 sm:px-4 py-3 bg-[#051326] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-slate-300 border-t border-white/10">
                <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300 shrink-0 inline-block" />
                    <span>CVC Saint-Louis (rapport alternatif)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 inline-block" />
                    <span>Pôles CVC accompagnés déc. 2025</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shrink-0 inline-block" />
                    <span>14 régions & 46 départements (GalsenAPI)</span>
                  </span>
                </div>
                <span className="text-emerald-300 font-bold shrink-0">
                  Région active : {selectedCVC.region} ({activeGalsenGeo.isoCode})
                </span>
              </div>
            </div>
          </div>

          {/* Colonne droite : Détail de la CVC sélectionnée + Données GalsenAPI + Organisations */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 w-full min-w-0">
            {selectedCVC && (
              <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#10233d] border border-slate-200/90 dark:border-white/25 overflow-hidden shadow-xs w-full min-w-0">
                <div
                  className="keep-white-text relative h-52 w-full cursor-pointer group"
                  onClick={() =>
                    setLightboxImage({
                      src: selectedCVC.image,
                      title: selectedCVC.name,
                      subtitle: `${selectedCVC.region} • ${selectedCVC.status}`,
                    })
                  }
                >
                  <img
                    src={selectedCVC.image}
                    alt={selectedCVC.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08172b] via-[#08172b]/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-bold shadow"
                      style={{
                        backgroundColor: "rgba(15, 23, 42, 0.8)",
                        color: "#ffffff",
                      }}
                    >
                      Cliquer pour agrandir
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                        style={{ backgroundColor: "#006837", color: "#ffffff" }}
                      >
                        {selectedCVC.status}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white mt-1 leading-tight">
                        {selectedCVC.name}
                      </h3>
                    </div>
                    {selectedCVC.radioPartner && (
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border border-sky-300/40 shrink-0"
                        style={{
                          backgroundColor: "rgba(11, 37, 69, 0.85)",
                          color: "#ffffff",
                        }}
                      >
                        {selectedCVC.radioPartner}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                  {/* Indicateurs territoriaux GalsenAPI de la région */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 rounded-2xl bg-[#f4f7f9] dark:bg-[#081528] border border-slate-200/80 dark:border-white/10 p-2.5 sm:p-3 text-center">
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate">
                        Code GalsenAPI
                      </div>
                      <div className="text-[11px] sm:text-xs font-black text-[#006837] dark:text-emerald-400 break-words">
                        {activeGalsenGeo.pcode} ({activeGalsenGeo.isoCode})
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate">
                        Population
                      </div>
                      <div className="text-[11px] sm:text-xs font-black text-slate-900 dark:text-white break-words">
                        {activeGalsenGeo.populationRGPH5}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate">
                        Superficie
                      </div>
                      <div className="text-[11px] sm:text-xs font-black text-[#2b99d6] break-words">
                        {activeGalsenGeo.superficieKm2}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      Départements ({activeGalsenGeo.departements.length}) :
                    </span>
                    {activeGalsenGeo.departements.map((dep) => (
                      <span
                        key={dep}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 font-semibold"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                    {selectedCVC.summary}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={`/carte/cvc/${selectedCVC.id}`}
                      className="keep-white-text inline-flex items-center gap-2 rounded-full bg-[#006837] hover:bg-[#00542c] text-white font-bold px-4 py-2 text-xs shadow-xs transition-colors"
                    >
                      Ouvrir la page dédiée de la {selectedCVC.name} →
                    </Link>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#006837] dark:text-teal-400 mb-2">
                      Actions clés et résultats de terrain ({selectedCVC.region})
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-200">
                      {selectedCVC.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#006837] dark:text-emerald-400 font-bold">
                            ✓
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Organisations présentes dans la région sélectionnée */}
            <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0d1e36] border border-slate-200/90 dark:border-white/15 p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white min-w-0">
                  Organismes intervenant à :{" "}
                  <span className="text-[#006837] dark:text-teal-300">
                    {selectedRegion === "ALL"
                      ? "Tout le Sénégal (14 régions)"
                      : selectedRegion}
                  </span>
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                  {filteredOrgsByRegion.length} organismes
                </span>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {filteredOrgsByRegion.map((org) => (
                  <button
                    key={org.slug}
                    type="button"
                    onClick={() => setSelectedOrg(org)}
                    className="w-full text-left rounded-xl bg-[#f4f7f9] dark:bg-[#142b4b] hover:bg-slate-200/70 dark:hover:bg-[#1b3860] border border-slate-200/80 dark:border-white/15 p-2.5 sm:p-3 flex items-center justify-between gap-2 sm:gap-3 transition-colors cursor-pointer min-w-0"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                      {org.logoUrl ? (
                        <img
                          src={org.logoUrl}
                          alt={org.name}
                          className="w-9 h-9 rounded-full bg-white p-1 object-contain shrink-0 border border-slate-200"
                        />
                      ) : (
                        <span className="w-9 h-9 rounded-full border border-[#006837]/30 bg-white dark:bg-[#122b46] text-[#006837] dark:text-[#2dd4bf] font-black text-xs flex items-center justify-center shrink-0">
                          {org.initials}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {org.displayName}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-300 truncate">
                          {org.thematic}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold bg-[#006837]/10 text-[#006837] dark:bg-[#0d5c46] dark:text-[#4ade80] shrink-0">
                      {CATEGORY_LABELS[org.category]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 : Carte d'écosystème animée des 21 organisations */}
        <section className="w-full min-w-0 max-w-full overflow-hidden">
          <EcosystemMap />
        </section>
      </div>

      <OrganizationDrawer
        org={selectedOrg}
        onClose={() => setSelectedOrg(null)}
        onSelectOrg={(nextOrg) => setSelectedOrg(nextOrg)}
      />

      {/* Lightbox plein écran */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[86dvh] bg-[#071526] border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/15 bg-[#040d1a]">
              <span className="text-xs font-bold text-emerald-400 truncate">
                {lightboxImage.subtitle || 'Cartographie • INSP!R Sénégal'}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="shrink-0 px-3 py-1 rounded-full text-xs font-bold cursor-pointer"
                style={{ backgroundColor: "#006837", color: "#ffffff" }}
              >
                Fermer ✕
              </button>
            </div>
            <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center p-2 sm:p-3 overflow-hidden">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[52dvh] max-w-full w-auto h-auto object-contain rounded-lg"
              />
            </div>
            <div className="shrink-0 px-4 py-3 text-white border-t border-white/15 max-h-[20dvh] overflow-y-auto">
              <h3 className="text-xs sm:text-sm font-black leading-snug">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
