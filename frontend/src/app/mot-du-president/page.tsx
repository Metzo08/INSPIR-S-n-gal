'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PRESIDENT_DATA, TEAM_MEMBERS, THEMATIC_GROUPS } from '@/lib/bulletinsData';
import OfficialVideoCard from '@/components/OfficialVideoCard';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Quote,
  Award,
  ShieldCheck,
  Users,
  FileText,
  CheckCircle2,
  Download,
  ArrowRight,
} from 'lucide-react';

interface LightboxPhoto {
  src: string;
  title: string;
  subtitle: string;
  source: string;
}

const PRESIDENT_GALLERY: LightboxPhoto[] = [
  {
    src: PRESIDENT_DATA.portrait,
    title: 'M. Moustapha Mbengue, Président d’INSP!R Sénégal',
    subtitle:
      'Intervention lors de l’atelier de relecture critique de l’avant-projet de loi d’orientation relative à la protection sociale (décembre 2025).',
    source: 'Bulletin d’information n°4 (2025-2026) • Page 14',
  },
  {
    src: PRESIDENT_DATA.secondaryPortrait,
    title: 'M. Moustapha Mbengue en session plénière du réseau',
    subtitle:
      'Portrait officiel de la présidence d’INSP!R Sénégal lors des travaux de concertation nationale des organisations membres.',
    source: 'Bulletin d’information n°4 (2025-2026) • Galerie officielle page 15',
  },
  {
    src: PRESIDENT_DATA.groupPhoto,
    title: 'Mission d’appui stratégique WSM et comité de pilotage INSP!R Sénégal',
    subtitle:
      'Photo de famille réunissant M. Moustapha Mbengue, les points focaux nationaux (GRAIM, CNTS, AJE, UNAMUSC, ROP) et la coordination continentale WSM.',
    source: 'Bulletin d’information n°3 (2024-2025) • Page 2',
  },
  {
    src: '/bulletins/b3_14.jpg',
    title: 'Session d’auto-évaluation mi-parcours des programmes DGD',
    subtitle:
      'M. Moustapha Mbengue aux côtés de M. Ndiouga Wade (SGA CNTS) lors de la cérémonie de reconnaissance des acteurs du réseau.',
    source: 'Bulletin d’information n°4 (2025-2026) • Page 3',
  },
  {
    src: '/bulletins/b5_22.jpg',
    title: 'Atelier de formation sur la transition juste et la protection sociale à Thiès',
    subtitle:
      'Mobilisation des syndicats, mutuelles de santé et organisations de la société civile autour du président Moustapha Mbengue (26-27 juin 2025).',
    source: 'Bulletin d’information n°4 (2025-2026) • Page 5',
  },
];

const PRESIDENTIAL_PILLARS = [
  {
    number: '01',
    title: 'Gouvernance participative et veille citoyenne',
    description:
      'Consolider les 14 cellules de veille citoyenne (CVC) comme espaces permanents de redevabilité, de dialogue territorial et d’interpellation constructive des décideurs publics.',
    highlight: '14 régions couvertes',
  },
  {
    number: '02',
    title: 'Reconnaissance des mutuelles de santé dans la CSU',
    description:
      'Plaider pour l’apurement de la dette envers les mutuelles communautaires et leur rôle central dans l’architecture de la couverture sanitaire universelle.',
    highlight: 'UNAMUSC, FNMS et ROP',
  },
  {
    number: '03',
    title: 'Transition juste, emploi décent et économie informelle',
    description:
      'Articuler la justice climatique, les déterminants sociaux de la santé et l’extension de la sécurité sociale aux jeunes, femmes, artisans et travailleurs ruraux.',
    highlight: 'Cap quinquennal 2027-2031',
  },
  {
    number: '04',
    title: 'Loi d’orientation et souveraineté budgétaire',
    description:
      'Inscrire la réforme de la protection sociale dans le référentiel Sénégal 2050 et les normes de l’UEMOA avec un financement national accru et pérenne.',
    highlight: 'Plaidoyer législatif',
  },
];

export default function MotDuPresidentPage() {
  const [activeTab, setActiveTab] = useState<'editorial' | 'tribune1' | 'tribune2'>('editorial');
  const [teamFilter, setTeamFilter] = useState<'all' | 'coordination' | 'focaux'>('all');
  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhoto[]>(PRESIDENT_GALLERY);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPresidentPhoto = (index: number) => {
    setLightboxPhotos(PRESIDENT_GALLERY);
    setLightboxIndex(index);
  };

  const openSinglePhoto = (photo: LightboxPhoto) => {
    setLightboxPhotos([photo]);
    setLightboxIndex(0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % lightboxPhotos.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxPhotos.length]);

  const filteredTeam = TEAM_MEMBERS.filter((member) => {
    if (teamFilter === 'all') return true;
    const isCoord =
      member.role.includes('Président') ||
      member.role.includes('Coordonnatrice') ||
      member.role.includes('Coordinatrice') ||
      member.role.includes('SG') ||
      member.role.includes('RAF') ||
      member.role.includes('Chargée');
    return teamFilter === 'coordination' ? isCoord : !isCoord;
  });

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* ══════════════════════════════════════════════════════════════════════
          HERO PRÉSIDENTIEL AVEC PHOTO DU PRÉSIDENT EN IMAGE DE FOND
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-[#162a45] py-16 lg:py-24">
        {/* Image de fond du Président Moustapha Mbengue */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('${PRESIDENT_DATA.portrait}')`,
            backgroundPosition: 'center 22%',
          }}
        />
        {/* Voile dégradé institutionnel haute lisibilité laissant apparaître le Président en fond */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(4, 15, 29, 0.94) 0%, rgba(6, 24, 44, 0.88) 48%, rgba(0, 104, 55, 0.72) 100%)',
          }}
        />
        {/* Halo décoratif subtil */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2b99d6]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#006837]/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Colonne Gauche : Portrait officiel + les 2 vignettes cliquables en grand */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 shadow-2xl">
                {/* Photo principale cliquable */}
                <div
                  onClick={() => openPresidentPhoto(0)}
                  className="group relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-white/30 shadow-xl cursor-pointer bg-slate-900"
                >
                  <img
                    src={PRESIDENT_DATA.portrait}
                    alt={PRESIDENT_DATA.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-4 flex items-end justify-between">
                    <div>
                      <span
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        className="inline-block rounded-full px-3 py-0.5 text-[11px] font-bold mb-1 shadow-xs"
                      >
                        Présidence nationale
                      </span>
                      <div style={{ color: '#ffffff' }} className="text-base font-extrabold">
                        M. {PRESIDENT_DATA.name}
                      </div>
                      <div style={{ color: '#cbd5e1' }} className="text-xs">
                        Président d&apos;INSP!R Sénégal
                      </div>
                    </div>
                    <span
                      style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur-xs border border-white/30 group-hover:bg-[#006837] transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Agrandir
                    </span>
                  </div>
                </div>

                {/* Légende d'instruction */}
                <div className="mt-3.5 mb-2 flex items-center justify-between text-xs">
                  <span style={{ color: '#e2e8f0' }} className="font-semibold flex items-center gap-1.5">
                    
                    Cliquez sur les photos ci-dessous pour les voir en grand :
                  </span>
                </div>

                {/* Les 2 images en dessous de la photo de Moustapha Mbengue (cliquables pour apparaître en grand) */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => openPresidentPhoto(1)}
                    className="group relative h-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-white/25 hover:border-emerald-400 transition-all shadow-md text-left focus:outline-none"
                  >
                    <img
                      src={PRESIDENT_DATA.secondaryPortrait}
                      alt="M. Moustapha Mbengue en session plénière"
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-2.5">
                      <span
                        style={{ color: '#ffffff' }}
                        className="text-[11px] font-bold leading-tight line-clamp-1"
                      >
                        Portrait de session
                      </span>
                      <span
                        style={{ color: '#6ee7b7' }}
                        className="text-[10px] font-semibold flex items-center gap-1 mt-0.5"
                      >
                        <Maximize2 className="w-3 h-3" /> Voir en grand
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openPresidentPhoto(2)}
                    className="group relative h-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-white/25 hover:border-sky-400 transition-all shadow-md text-left focus:outline-none"
                  >
                    <img
                      src={PRESIDENT_DATA.groupPhoto}
                      alt="M. Moustapha Mbengue et le comité de pilotage"
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-2.5">
                      <span
                        style={{ color: '#ffffff' }}
                        className="text-[11px] font-bold leading-tight line-clamp-1"
                      >
                        Comité et mission WSM
                      </span>
                      <span
                        style={{ color: '#7dd3fc' }}
                        className="text-[10px] font-semibold flex items-center gap-1 mt-0.5"
                      >
                        <Maximize2 className="w-3 h-3" /> Voir en grand
                      </span>
                    </div>
                  </button>
                </div>

                {/* Bouton pour ouvrir toute la galerie présidentielle (5 photos) */}
                <button
                  type="button"
                  onClick={() => openPresidentPhoto(3)}
                  style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }}
                  className="mt-3 w-full rounded-xl py-2 px-3 text-xs font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-300" />
                  Parcourir les 5 photos officielles du président en plein écran
                </button>
              </div>
            </div>

            {/* Colonne Droite : Titre, Citation, Chiffres Clés & Sélecteur de Tribunes */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold shadow-sm border border-white/20"
                >
                  <Award className="w-3.5 h-3.5" />
                  Espace institutionnel de la présidence
                </span>
                <span
                  style={{ backgroundColor: 'rgba(43, 153, 214, 0.25)', color: '#e0f2fe' }}
                  className="inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold border border-sky-400/30"
                >
                  Mandature et cap stratégique 2027 – 2031
                </span>
              </div>

              <div className="space-y-2">
                <h1
                  style={{ color: '#ffffff' }}
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight"
                >
                  Le mot du président
                </h1>
                <p style={{ color: '#7dd3fc' }} className="text-base sm:text-xl font-bold">
                  M. {PRESIDENT_DATA.name}, {PRESIDENT_DATA.role}
                </p>
              </div>

              {/* Citation Présidentielle mise en valeur */}
              <div className="relative rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-7 shadow-xl">
                <Quote className="w-8 h-8 text-emerald-400/60 mb-2" />
                <blockquote
                  style={{ color: '#ffffff' }}
                  className="text-base sm:text-lg font-medium leading-relaxed italic"
                >
                  {PRESIDENT_DATA.quoteTransitionJuste}
                </blockquote>
                <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span style={{ color: '#6ee7b7' }} className="font-bold">
                    « {PRESIDENT_DATA.slogan} »
                  </span>
                  <span style={{ color: '#cbd5e1' }}>
                    Thiès et Dakar • Bulletins officiels n°3 et n°4
                  </span>
                </div>
              </div>

              {/* 4 Indicateurs clés de la présidence */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: '21', label: 'Organismes fédérés' },
                  { value: '14', label: 'Cellules régionales (CVC)' },
                  { value: '5', label: 'Groupes thématiques' },
                  { value: '2027-2031', label: 'Nouveau quinquennat' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-3.5 text-center"
                  >
                    <div style={{ color: '#ffffff' }} className="text-xl sm:text-2xl font-extrabold">
                      {stat.value}
                    </div>
                    <div style={{ color: '#cbd5e1' }} className="text-[11px] font-medium mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Boutons de sélection des 3 textes présidentiels */}
              <div className="pt-1 space-y-2">
                <div style={{ color: '#cbd5e1' }} className="text-xs font-semibold">
                  Sélectionnez une prise de parole officielle :
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('editorial')}
                    style={
                      activeTab === 'editorial'
                        ? { backgroundColor: '#006837', color: '#ffffff', borderColor: '#34d399' }
                        : { backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }
                    }
                    className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold border border-white/25 transition-all shadow-sm hover:bg-[#006837]"
                  >
                    1. Éditorial officiel (Bulletin n°4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tribune1')}
                    style={
                      activeTab === 'tribune1'
                        ? { backgroundColor: '#006837', color: '#ffffff', borderColor: '#34d399' }
                        : { backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }
                    }
                    className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold border border-white/25 transition-all shadow-sm hover:bg-[#006837]"
                  >
                    2. Tribune : Transition juste et couverture sanitaire
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tribune2')}
                    style={
                      activeTab === 'tribune2'
                        ? { backgroundColor: '#006837', color: '#ffffff', borderColor: '#34d399' }
                        : { backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }
                    }
                    className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold border border-white/25 transition-all shadow-sm hover:bg-[#006837]"
                  >
                    3. Tribune : Loi d&apos;orientation et Sénégal 2050
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          LES 4 PILIERS STRATÉGIQUES DE LA PRÉSIDENCE (EFFET WOOOW)
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-14 bg-white dark:bg-[#081528] border-b border-slate-200/80 dark:border-[#162a45]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                Feuille de route présidentielle
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                Les 4 orientations majeures portées par la présidence
              </h2>
            </div>
            <Link
              href="/plaidoyers"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#006837] dark:text-emerald-400 hover:underline"
            >
              Découvrir nos 5 groupes thématiques <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRESIDENTIAL_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group relative rounded-3xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 flex flex-col justify-between hover:border-[#006837] transition-all duration-300 hover:-translate-y-1 shadow-2xs hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-extrabold shadow-xs"
                    >
                      {pillar.number}
                    </span>
                    <span className="rounded-full bg-[#2b99d6]/12 text-[#075985] dark:text-sky-300 text-[11px] font-bold px-3 py-1">
                      {pillar.highlight}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-[#182d49] flex items-center gap-1.5 text-xs font-bold text-[#006837] dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> Engagement statutaire
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          LECTEUR INTÉGRAL DES ÉDITORIAUX ET TRIBUNES DU PRÉSIDENT
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 border-b border-slate-200/80 dark:border-[#162a45]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Zone de lecture principale */}
            <div className="lg:col-span-8">
              {activeTab === 'editorial' && (
                <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-10 space-y-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#182d49] pb-4">
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full text-xs font-bold px-4 py-1.5"
                    >
                      Éditorial officiel • Bulletin d&apos;information n°4 (2025-2026)
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Page 2 du bulletin n°4
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                    « La protection sociale n&apos;est pas un privilège, c&apos;est un droit humain ! »
                  </h2>

                  {/* Photo d'illustration cliquable */}
                  <div
                    onClick={() => openPresidentPhoto(3)}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-[#223b5e] cursor-pointer"
                  >
                    <img
                      src="/bulletins/b3_14.jpg"
                      alt="M. Moustapha Mbengue lors de la session d'auto-évaluation"
                      className="w-full h-64 sm:h-72 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4 flex items-center justify-between">
                      <span style={{ color: '#ffffff' }} className="text-xs font-semibold">
                        M. Moustapha Mbengue et M. Ndiouga Wade lors de l&apos;évaluation mi-parcours du programme DGD
                      </span>
                      <span
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        className="rounded-full px-3 py-1 text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Maximize2 className="w-3 h-3" /> Agrandir
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                    {PRESIDENT_DATA.editorialBulletin4.map((paragraph, index) => (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? 'font-bold text-slate-900 dark:text-white text-base sm:text-lg'
                            : ''
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#182d49] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={PRESIDENT_DATA.portrait}
                        alt={PRESIDENT_DATA.name}
                        onClick={() => openPresidentPhoto(0)}
                        className="w-14 h-14 rounded-2xl object-cover object-top border-2 border-[#006837] cursor-pointer"
                      />
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-white">
                          M. {PRESIDENT_DATA.name}
                        </div>
                        <div className="text-xs text-[#006837] dark:text-emerald-400 font-bold">
                          Président d&apos;INSP!R Sénégal
                        </div>
                      </div>
                    </div>
                    <a
                      href="/documents/bulletin-inspir-senegal-n4-2025-2026.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-xs hover:opacity-95 transition-opacity self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      Télécharger le bulletin n°4 (PDF)
                    </a>
                  </div>
                </article>
              )}

              {activeTab === 'tribune1' && (
                <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-10 space-y-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#182d49] pb-4">
                    <span
                      style={{ backgroundColor: '#075985', color: '#ffffff' }}
                      className="rounded-full text-xs font-bold px-4 py-1.5"
                    >
                      Tribune présidentielle • Atelier des 26 et 27 juin 2025 à Thiès
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Page 6 du bulletin n°4
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                    Articuler la transition juste avec la protection sociale et la couverture sanitaire universelle
                  </h2>

                  <div
                    onClick={() => openPresidentPhoto(4)}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-[#223b5e] cursor-pointer"
                  >
                    <img
                      src="/bulletins/b5_22.jpg"
                      alt="Atelier sur la transition juste à Thiès"
                      className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4 flex items-center justify-between">
                      <span style={{ color: '#ffffff' }} className="text-xs font-semibold">
                        Atelier de formation sur la transition juste à la résidence Khadija de Thiès (26-27 juin 2025)
                      </span>
                      <span
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        className="rounded-full px-3 py-1 text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Maximize2 className="w-3 h-3" /> Agrandir
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                    {PRESIDENT_DATA.tribuneTransitionJuste.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#182d49] flex items-center justify-between">
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        M. {PRESIDENT_DATA.name}
                      </div>
                      <div className="text-xs text-[#006837] dark:text-emerald-400 font-bold">
                        Président d&apos;INSP!R Sénégal
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">Résidence Khadija, Thiès</span>
                  </div>
                </article>
              )}

              {activeTab === 'tribune2' && (
                <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-10 space-y-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#182d49] pb-4">
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full text-xs font-bold px-4 py-1.5"
                    >
                      Plaidoyer législatif • Décembre 2025
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Page 14 du bulletin n°4
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                    INSP!R Sénégal au cœur des réflexions sur l&apos;avant-projet de loi d&apos;orientation relative à la protection sociale
                  </h2>

                  <div
                    onClick={() => openPresidentPhoto(0)}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-[#223b5e] cursor-pointer"
                  >
                    <img
                      src={PRESIDENT_DATA.portrait}
                      alt="M. Moustapha Mbengue, Atelier de relecture critique de la loi d'orientation"
                      className="w-full h-64 sm:h-80 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4 flex items-center justify-between">
                      <span style={{ color: '#ffffff' }} className="text-xs font-semibold">
                        M. Moustapha Mbengue lors de l&apos;atelier de relecture critique de l&apos;avant-projet de loi (décembre 2025)
                      </span>
                      <span
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        className="rounded-full px-3 py-1 text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Maximize2 className="w-3 h-3" /> Agrandir
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                    {PRESIDENT_DATA.tribuneLoiOrientation.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-200 dark:border-[#182d49] flex items-center justify-between">
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-white">
                        M. {PRESIDENT_DATA.name}
                      </div>
                      <div className="text-xs text-[#006837] dark:text-emerald-400 font-bold">
                        Président d&apos;INSP!R Sénégal
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">Référentiel Sénégal 2050 • UEMOA</span>
                  </div>
                </article>
              )}
            </div>

            {/* Barre latérale : Galerie rapide & Groupes Thématiques */}
            <div className="lg:col-span-4 space-y-6">
              {/* Carte Galerie Présidentielle */}
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Albums photos de la présidence
                  </h3>
                  <span className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                    5 photos
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Cliquez sur n&apos;importe quelle photo pour l&apos;afficher en grand format avec sa légende officielle.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PRESIDENT_GALLERY.slice(0, 4).map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => openPresidentPhoto(idx)}
                      className="group relative h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-[#1e3557]"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                          className="rounded-full p-1.5 shadow-md"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Carte des 5 groupes thématiques */}
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-xs">
                <div className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                  Architecture opérationnelle
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Les 5 groupes thématiques sous coordination présidentielle
                </h3>
                <div className="space-y-3 pt-1">
                  {THEMATIC_GROUPS.map((g) => (
                    <div
                      key={g.number}
                      className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#182d49] p-3.5 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                          className="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center"
                        >
                          {g.number}
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {g.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 pl-7">
                        Chef de file : {g.leadOrgs.slice(0, 3).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          LES VISAGES DE L'ÉQUIPE ET POINTS FOCAUX D'INSP!R SÉNÉGAL
          (14 portraits 100 % vérifiés sur les Bulletins n°3 page 10 et n°4 page 15)
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-white dark:bg-[#081528]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-300 px-3.5 py-1 text-xs font-bold mb-2">
                <Users className="w-3.5 h-3.5" />
                Gouvernance et coordination nationale • Bulletins n°3 et n°4
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Les visages de l&apos;équipe et points focaux d&apos;INSP!R Sénégal
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                Retrouvez les 14 responsables, secrétaires généraux, coordonnateurs et points focaux des organisations membres tels qu&apos;identifiés dans la galerie officielle des bulletins d&apos;information. Cliquez sur un portrait pour l&apos;afficher en grand.
              </p>
            </div>

            {/* Filtres de l'équipe */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `Toute l'équipe (${TEAM_MEMBERS.length})` },
                { id: 'coordination', label: 'Présidence et coordination' },
                { id: 'focaux', label: 'Points focaux des membres' },
              ].map((tab) => {
                const active = teamFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTeamFilter(tab.id as 'all' | 'coordination' | 'focaux')}
                    style={
                      active
                        ? { backgroundColor: '#006837', color: '#ffffff', borderColor: '#006837' }
                        : undefined
                    }
                    className={`rounded-full px-4 py-2 text-xs font-bold border transition-all ${
                      active
                        ? 'bg-[#006837] text-white border-[#006837] shadow-xs'
                        : 'bg-[#f4f7f9] dark:bg-[#0b192c] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-[#1d3354] hover:border-[#006837]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vidéo officielle de la Coordination nationale */}
          <OfficialVideoCard className="mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredTeam.map((member) => {
              const initials = member.name
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              return (
              <div
                key={member.name}
                onClick={() => {
                  if (!member.photo) return;
                  openSinglePhoto({
                    src: member.photo,
                    title: member.name,
                    subtitle: `${member.role}, ${member.organization}`,
                    source: 'Galerie officielle INSP!R Sénégal (Bulletins n°3 et n°4)',
                  });
                }}
                className={`group rounded-3xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] overflow-hidden flex flex-col hover:border-[#006837] transition-all duration-300 hover:-translate-y-1 shadow-2xs hover:shadow-lg ${member.photo ? 'cursor-pointer' : ''}`}
              >
                <div className="relative h-60 bg-slate-200 dark:bg-slate-800 overflow-hidden flex items-center justify-center">
                  {member.photo ? (
                    <>
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-md"
                        >
                          <Maximize2 className="w-3 h-3" /> Agrandir
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#006837] to-[#0b2545] text-white flex items-center justify-center text-2xl font-black shadow-md">
                      {initials}
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between bg-white dark:bg-[#0b192c]">
                  <div>
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="inline-block rounded-full text-[10px] font-bold px-2.5 py-0.5 mb-2"
                    >
                      {member.organization}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {member.name}
                    </h3>
                  </div>
                  <p className="text-xs font-semibold text-[#075985] dark:text-sky-300 mt-1.5 leading-snug">
                    {member.role}
                  </p>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          MODALE LIGHTBOX PLEIN ÉCRAN (AFFICHAGE EN GRAND DES IMAGES)
         ══════════════════════════════════════════════════════════════════════ */}
      {lightboxIndex !== null && lightboxPhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[86dvh] bg-[#071426] border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barre supérieure Lightbox */}
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/15 bg-[#040d1a] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold truncate"
                >
                  {lightboxPhotos[lightboxIndex].source}
                </span>
                {lightboxPhotos.length > 1 && (
                  <span style={{ color: '#94a3b8' }} className="text-xs font-semibold shrink-0">
                    {lightboxIndex + 1} / {lightboxPhotos.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold hover:bg-rose-600 transition-colors shrink-0 cursor-pointer"
              >
                Fermer <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Image en grand, contenue dans le viewport */}
            <div className="relative flex-1 min-h-0 bg-black/75 flex items-center justify-center p-2 sm:p-3 overflow-hidden">
              <img
                src={lightboxPhotos[lightboxIndex].src}
                alt={lightboxPhotos[lightboxIndex].title}
                className="max-h-[52dvh] max-w-full w-auto h-auto object-contain mx-auto rounded-lg"
              />

              {lightboxPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Photo précédente"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length
                      )
                    }
                    style={{ backgroundColor: 'rgba(0, 104, 55, 0.9)', color: '#ffffff' }}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/30"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Photo suivante"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length)}
                    style={{ backgroundColor: 'rgba(0, 104, 55, 0.9)', color: '#ffffff' }}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-white/30"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Légende détaillée & Vignettes */}
            <div className="p-5 sm:p-6 bg-[#071426] border-t border-white/15 space-y-4">
              <div>
                <h3 style={{ color: '#ffffff' }} className="text-lg sm:text-xl font-extrabold">
                  {lightboxPhotos[lightboxIndex].title}
                </h3>
                <p style={{ color: '#cbd5e1' }} className="text-xs sm:text-sm mt-1">
                  {lightboxPhotos[lightboxIndex].subtitle}
                </p>
              </div>

              {lightboxPhotos.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {lightboxPhotos.map((thumb, idx) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative h-14 w-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                        idx === lightboxIndex
                          ? 'border-emerald-400 scale-105 shadow-md'
                          : 'border-white/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
