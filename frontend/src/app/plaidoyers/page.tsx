'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { THEMATIC_GROUPS, FOUR_STRATEGIC_MISSIONS } from '@/lib/bulletinsData';
import PublishedMemberContributions from '@/components/PublishedMemberContributions';

const TARGET_GROUPS = [
  {
    title: "1. Travailleurs de l'économie informelle, artisans et transporteurs",
    orgs: 'CNTS, UDTS, Professionnels du bois de Thiès, Fédération des vélo-taxis, MIFTAH',
    desc: 'Extension de la sécurité sociale (maladie, maternité, accidents du travail, retraite) aux actifs évoluant hors du salariat formel classique.',
    image: '/bulletins/b3/p9_31.jpg',
  },
  {
    title: "2. Jeunes en apprentissage et chercheurs d'emploi",
    orgs: 'AJE (Action Jeunesse et Environnement), ANPEJ',
    desc: "Sécurisation des parcours d'apprentissage, reconnaissance des compétences, entrepreneuriat social et accès à une couverture médicale dès la formation.",
    image: '/bulletins/b3/p6_22.jpg',
  },
  {
    title: '3. Femmes, mères et relais communautaires de santé',
    orgs: 'FAFS (Association des Badiènes Gox), UNAMUSC, ROP',
    desc: 'Protection de la maternité, autonomisation économique des groupements féminins et reconnaissance institutionnelle du rôle des relais communautaires.',
    image: '/bulletins/b3/p5_20.jpg',
  },
  {
    title: '4. Personnes vivant avec un handicap',
    orgs: 'ANHMS, Fédération nationale des personnes vivant avec un handicap',
    desc: "Effectivité de la carte d'égalité des chances, gratuité des soins de réadaptation, appareillage orthopédique et quotas d'emploi décent.",
    image: '/bulletins/b8_38.jpg',
  },
  {
    title: '5. Personnes âgées et retraités vulnérables',
    orgs: 'Conseil national des aînés du Sénégal, CNTS',
    desc: "Pérennisation de la prise en charge médicale gériatrique (plan Sésame réformé) et instauration d'un socle minimum de pension vieillesse.",
    image: '/bulletins/b9_42.png',
  },
  {
    title: '6. Adhérents des mutuelles de santé communautaires',
    orgs: 'UNAMUSC, FNMS, Réseau Oyofal Paj (ROP), SenMutuelles',
    desc: "Apurement de la dette de l'État envers les mutuelles et les structures sanitaires, digitalisation et portabilité des droits sur tout le territoire grâce à des solutions comme SenMutuelles (carte de santé numérique QR/NFC, cotisations Wave et Orange Money, télémédecine et bons de pharmacie).",
    image: '/bulletins/b8_40.png',
  },
  {
    title: '7. Communautés côtières, rurales et impactées par le climat',
    orgs: 'Enda, GRAIM, cellules des 14 régions',
    desc: "Mise en place de filets sociaux adaptatifs et d'assurances indicielles climatiques dans le cadre d'une transition juste.",
    image: '/bulletins/b5_22.jpg',
  },
];

const GROUP_VISUALS: Record<
  number,
  {
    bgImage: string;
    badge: string;
    gallery: { src: string; label: string }[];
  }
> = {
  0: {
    bgImage: '/bulletins/b6_26.jpg',
    badge: 'Vue globale • 5 groupes thématiques & 7 cibles prioritaires',
    gallery: [
      {
        src: '/bulletins/b6_26.jpg',
        label: 'Dialogue parlementaire • Loi d’orientation',
      },
      {
        src: '/bulletins/b3/p7_26.jpg',
        label: 'Audience au Ministère de la Famille et des Solidarités',
      },
      {
        src: '/bulletins/b12_47.jpg',
        label: 'Comité de pilotage & stratégie 2027-2031',
      },
    ],
  },
  1: {
    bgImage: '/bulletins/b6_26.jpg',
    badge: 'Groupe thématique n°1 • UNAMUSC, FNMS, GRAIM, ROP',
    gallery: [
      {
        src: '/bulletins/b6_26.jpg',
        label: 'Table ronde sur le financement de la CSU',
      },
      {
        src: '/bulletins/b8_37.png',
        label: 'Suivi citoyen des mutuelles de santé (Saint-Louis)',
      },
      {
        src: '/bulletins/b8_40.png',
        label: 'Mobilisation communautaire à Kaolack',
      },
    ],
  },
  2: {
    bgImage: '/bulletins/b3/p6_22.jpg',
    badge: 'Groupe thématique n°2 • AJE, ANPEJ, Artisans de Thiès',
    gallery: [
      {
        src: '/bulletins/b3/p6_22.jpg',
        label: 'Atelier sur l’employabilité des jeunes (AJE)',
      },
      {
        src: '/bulletins/b10_44.png',
        label: 'Rencontre stratégique à Daral Peulh (AJE)',
      },
      {
        src: '/bulletins/b3/p8_29.jpg',
        label: 'Validation de l’étude avec les jeunes et artisans',
      },
    ],
  },
  3: {
    bgImage: '/bulletins/b3/p9_31.jpg',
    badge: 'Groupe thématique n°3 • CNTS, UDTS, WSM',
    gallery: [
      {
        src: '/bulletins/b3/p9_31.jpg',
        label: 'Atelier syndical sur la formalisation (CNTS)',
      },
      {
        src: '/bulletins/b3/p9_32.jpg',
        label: 'Structuration des groupes thématiques à Dakar',
      },
      {
        src: '/bulletins/b7_32.jpg',
        label: 'Renforcement des capacités syndicales',
      },
    ],
  },
  4: {
    bgImage: '/bulletins/b14_53.jpg',
    badge: 'Groupe thématique n°4 • DGPSN, Parlementaires, GRAIM',
    gallery: [
      {
        src: '/bulletins/b14_53.jpg',
        label: 'Relecture de la Loi d’orientation (Déc. 2025)',
      },
      {
        src: '/bulletins/b6_26.jpg',
        label: 'Concertation avec le réseau des parlementaires',
      },
      {
        src: '/bulletins/b3/p7_26.jpg',
        label: 'Audience ministérielle officielle',
      },
    ],
  },
  5: {
    bgImage: '/bulletins/b5_22.jpg',
    badge: 'Groupe thématique n°5 • ROP, ANHMS, FAFS, Enda',
    gallery: [
      {
        src: '/bulletins/b5_22.jpg',
        label: 'Transition juste, inclusion sociale et climat',
      },
      {
        src: '/bulletins/b3/p5_20.jpg',
        label: 'Leadership féminin et santé rurale (ROP)',
      },
      {
        src: '/bulletins/b5_23.jpg',
        label: 'Résilience communautaire et protection sociale',
      },
    ],
  },
};

export default function PlaidoyersPage() {
  const [selectedGroupNum, setSelectedGroupNum] = useState<number>(0);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const activeGroupObj =
    selectedGroupNum === 0
      ? null
      : THEMATIC_GROUPS.find((g) => g.number === selectedGroupNum) || null;

  const currentVisual = GROUP_VISUALS[selectedGroupNum] || GROUP_VISUALS[0];

  const heroTitle = activeGroupObj
    ? `Groupe n°${activeGroupObj.number} : ${activeGroupObj.title}`
    : 'Nos axes de plaidoyer pour une protection sociale universelle';

  const heroDescription = activeGroupObj
    ? activeGroupObj.description
    : "À travers ses 5 groupes thématiques et ses 14 cellules de veille citoyenne, INSP!R Sénégal porte la voix des travailleurs, des mutuelles et des groupes vulnérables auprès de l'Assemblée nationale, du ministère de la Famille et des Solidarités et de la DGPSN.";

  const displayedGroups =
    selectedGroupNum === 0
      ? THEMATIC_GROUPS
      : THEMATIC_GROUPS.filter((g) => g.number === selectedGroupNum);

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* HERO DYNAMIQUE EN FONCTION DU TITRE / GROUPE THÉMATIQUE (EFFET WOW) */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-8 pt-10">
        <div className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[450px] flex flex-col justify-between">
          {/* Image de fond dynamique selon le groupe thématique choisi */}
          <div className="absolute inset-0">
            <img
              key={currentVisual.bgImage}
              src={currentVisual.bgImage}
              alt={heroTitle}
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
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  Plaidoyer politique et législatif • Horizon 2027-2031
                </span>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(11, 37, 69, 0.85)',
                    color: '#7dd3fc',
                  }}
                >
                  {currentVisual.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight text-white leading-[1.15]">
                {heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {heroDescription}
              </p>

              {/* Sélecteur des 5 axes thématiques qui met à jour le Hero et son illustration */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedGroupNum(0)}
                  className="rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                  style={
                    selectedGroupNum === 0
                      ? {
                          backgroundColor: '#006837',
                          color: '#ffffff',
                          boxShadow: '0 4px 14px rgba(0,104,55,0.45)',
                        }
                      : {
                          backgroundColor: 'rgba(15, 23, 42, 0.72)',
                          color: '#f8fafc',
                          border: '1px solid rgba(255,255,255,0.22)',
                        }
                  }
                >
                  Les 5 groupes de plaidoyer
                </button>
                {THEMATIC_GROUPS.map((g) => (
                  <button
                    key={g.number}
                    type="button"
                    onClick={() => setSelectedGroupNum(g.number)}
                    className="rounded-full px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
                    style={
                      selectedGroupNum === g.number
                        ? {
                            backgroundColor: '#006837',
                            color: '#ffffff',
                            boxShadow: '0 4px 14px rgba(0,104,55,0.45)',
                          }
                        : {
                            backgroundColor: 'rgba(15, 23, 42, 0.72)',
                            color: '#f8fafc',
                            border: '1px solid rgba(255,255,255,0.22)',
                          }
                    }
                  >
                    Groupe {g.number} • {g.shortTitle}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/mobilisation"
                  className="inline-flex items-center rounded-full font-bold px-6 py-3 text-xs sm:text-sm transition-colors shadow-lg"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  Signer nos pétitions citoyennes →
                </Link>
              </div>
            </div>

            {/* Mosaïque visuelle interactive à droite du Hero */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: currentVisual.gallery[0].src,
                    title: heroTitle,
                    subtitle: currentVisual.gallery[0].label,
                  })
                }
                className="col-span-2 group relative h-44 sm:h-48 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl cursor-pointer text-left"
              >
                <img
                  src={currentVisual.gallery[0].src}
                  alt={currentVisual.gallery[0].label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white font-bold">
                  <span>{currentVisual.gallery[0].label}</span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px]"
                    style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  >
                    Agrandir
                  </span>
                </div>
              </button>

              {currentVisual.gallery.slice(1).map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setLightbox({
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
        </div>
      </section>

      {/* Nos 4 missions stratégiques et leurs objectifs */}
      <section className="py-12 border-b border-slate-200/80 dark:border-[#162a45] bg-white dark:bg-[#081528]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-6">
          <div>
            <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
              Orientations stratégiques d&apos;INSP!R Sénégal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Nos 4 missions et objectifs correspondants
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              Chaque axe stratégique d&apos;INSP!R Sénégal se décline en une mission claire et des objectifs opérationnels mesurables portés par nos 25 membres (13 membres actifs et 12 alliés).
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FOUR_STRATEGIC_MISSIONS.map((m) => (
              <div
                key={m.number}
                className="rounded-3xl bg-[#f8fafc] dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] p-6 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#006837] text-white text-xs font-extrabold">
                    Mission {m.number}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {m.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {m.mission}
                </p>
                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <p className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                    Objectifs correspondants :
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                    {m.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#006837] dark:text-emerald-400 font-bold">✓</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les 5 Groupes de plaidoyer */}
      <section className="py-14 border-b border-slate-200/80 dark:border-[#162a45]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
                Architecture opérationnelle du réseau
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                Les 5 groupes de plaidoyer et organisations pilotes
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                Chaque groupe de plaidoyer réunit membres actifs, alliés et Cellules de veille citoyenne autour de propositions concrètes de politiques publiques.
              </p>
            </div>
            {selectedGroupNum !== 0 && (
              <button
                type="button"
                onClick={() => setSelectedGroupNum(0)}
                className="px-4 py-2 rounded-full text-xs font-bold cursor-pointer self-start"
                style={{ backgroundColor: '#006837', color: '#ffffff' }}
              >
                Afficher tous les 5 groupes de plaidoyer
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayedGroups.map((group) => {
              const gVisual = GROUP_VISUALS[group.number] || GROUP_VISUALS[0];
              return (
                <div
                  key={group.number}
                  className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] overflow-hidden flex flex-col justify-between hover:border-[#006837]/50 transition-all shadow-2xs"
                >
                  {/* Bandeau visuel illustré selon le titre du groupe */}
                  <div
                    className="keep-white-text relative h-48 w-full overflow-hidden cursor-pointer group"
                    onClick={() =>
                      setLightbox({
                        src: gVisual.bgImage,
                        title: `Groupe thématique n°${group.number}, ${group.title}`,
                        subtitle: gVisual.badge,
                      })
                    }
                  >
                    <img
                      src={gVisual.bgImage}
                      alt={group.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071526] via-[#071526]/40 to-transparent" />
                    <div className="absolute top-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span
                        className="rounded-full text-xs font-bold px-3.5 py-1 shadow"
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      >
                        Groupe thématique n°{group.number}
                      </span>
                      <span
                        className="rounded-full text-xs font-bold px-3.5 py-1 border border-white/25"
                        style={{
                          backgroundColor: 'rgba(11, 37, 69, 0.85)',
                          color: '#7dd3fc',
                        }}
                      >
                        {group.shortTitle}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-xl font-black text-white leading-snug">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {group.description}
                    </p>

                    <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#071222] border border-slate-200/70 dark:border-[#192e4b] p-4 space-y-2">
                      <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400">
                        Priorités et revendications clés :
                      </div>
                      <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-700 dark:text-slate-200">
                        {group.priorities.map((ach, i) => (
                          <li key={i}>{ach}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plaidoyers soumis par les organisations membres et validés par le Super Admin */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 pt-6">
        <PublishedMemberContributions mode="plaidoyers" />
      </div>

      {/* Mise en valeur SenMutuelles : Innovation numérique au service de la CSU */}
      <section className="py-12 bg-[#f4f7f9] dark:bg-[#06101e]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0b2545] via-[#0d335c] to-[#006837] p-6 sm:p-10 text-white shadow-xl border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-block rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-xs font-bold text-emerald-200">
                  Innovation numérique au service de la CSU au Sénégal
                </span>
                <h2 className="text-2xl sm:text-3xl font-black leading-tight">
                  SenMutuelles : la plateforme digitale des mutuelles de santé et de la CSU
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Pour accélérer l&apos;enrôlement des familles, des artisans et des travailleurs de l&apos;économie informelle dans la Couverture sanitaire universelle, la plateforme sénégalaise <strong>SenMutuelles</strong> (conçue par Sen-E-Carte) modernise le quotidien des assurés et des mutuelles communautaires.
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href="https://senmutuelles.cloud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#006837] hover:bg-emerald-50 font-extrabold px-6 py-3 text-xs sm:text-sm shadow-lg transition-colors"
                >
                  Découvrir SenMutuelles (senmutuelles.cloud) ↗
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
                <p className="text-sm font-extrabold text-white">Carte de santé numérique QR/NFC</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Identification instantanée et sécurisée de l&apos;assuré et de ses ayants droit dans les postes de santé, hôpitaux et pharmacies partenaires.
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
                <p className="text-sm font-extrabold text-white">Adhésion &amp; cotisations Mobile Money</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Paiement simple des cotisations par Wave et Orange Money avec reçu numérique immédiat et suivi transparent des droits ouverts.
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
                <p className="text-sm font-extrabold text-white">Télémédecine &amp; bons de pharmacie</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Accès simplifié aux consultations à distance, lettres de garantie, bons de pharmacie et suivi du parcours de soins jusqu&apos;à 80 % de prise en charge.
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
                <p className="text-sm font-extrabold text-white">Assistante IA Zahara (FR / Wolof)</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Accompagnement vocal et écrit en français et en wolof pour guider les ménages, plus un tableau de bord de gestion pour chaque mutuelle communautaire.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Les 7 Groupes Cibles Prioritaires */}
      <section className="py-16 bg-white dark:bg-[#071324]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="mb-10">
            <span className="text-xs sm:text-sm font-semibold text-[#2b99d6]">
              Inclusion et équité sociale
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Les 7 groupes cibles prioritaires du programme 2027-2031
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              Chaque catégorie sociale est représentée au sein d&apos;INSP!R Sénégal par des organisations membres ou alliées légitimes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TARGET_GROUPS.map((tg, i) => (
              <div
                key={i}
                className="rounded-2xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className="relative h-36 w-full overflow-hidden cursor-pointer group"
                    onClick={() =>
                      setLightbox({
                        src: tg.image,
                        title: tg.title,
                        subtitle: tg.orgs,
                      })
                    }
                  >
                    <img
                      src={tg.image}
                      alt={tg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                    <h3 className="
                      keep-white-text absolute bottom-3 left-4 right-4 text-sm font-extrabold text-white leading-snug
                    ">
                      {tg.title}
                    </h3>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tg.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 border-t border-slate-200/70 dark:border-[#162944]">
                  <span className="text-[11px] font-semibold text-[#006837] dark:text-emerald-400">
                    Organismes impliqués : {tg.orgs}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                {lightbox.subtitle || 'Plaidoyers • INSP!R Sénégal'}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="shrink-0 px-3 py-1 rounded-full text-xs font-bold cursor-pointer"
                style={{ backgroundColor: '#006837', color: '#ffffff' }}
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
