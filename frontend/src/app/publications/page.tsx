'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { BULLETINS_LIST, ACTIVITIES_ARTICLES } from '@/lib/bulletinsData';
import OfficialVideoCard from '@/components/OfficialVideoCard';
import { API_URL } from '@/lib/api';

const STUDIES_AND_REPORTS = [
  {
    id: 'rapport-cvc-saint-louis',
    title:
      "Rapport alternatif de la cellule de veille citoyenne de Saint-Louis sur l'accès aux soins et la couverture sanitaire",
    category: 'Rapport citoyen',
    date: 'Décembre 2024',
    author: 'Cellule de Saint-Louis, UNAMUSC et GRAIM',
    description:
      'Diagnostic participatif sur les retards de remboursement de la couverture maladie, la gouvernance des comités de santé et les recommandations citoyennes portées sur Sud-FM Saint-Louis.',
    pdfUrl: '/documents/bulletin-inspir-senegal-n3-2025.pdf',
    image: '/bulletins/b9_42.png',
    badgeColor: 'text-[#006837] bg-[#006837]/10',
  },
  {
    id: 'etude-employabilite-jeunes',
    title:
      "Étude sur l'employabilité, le travail décent et la protection sociale des jeunes au Sénégal",
    category: 'Étude thématique',
    date: 'Octobre 2024',
    author: 'Action Jeunesse et Environnement (AJE) et INSP!R Sénégal',
    description:
      "Analyse des obstacles à l'insertion professionnelle des jeunes en apprentissage et dans l'économie informelle, avec propositions de mécanismes adaptés de couverture sociale.",
    pdfUrl: '/documents/bulletin-inspir-senegal-n3-2025.pdf',
    image: '/bulletins/b3/p6_22.jpg',
    badgeColor: 'text-[#2b99d6] bg-[#2b99d6]/12',
  },
  {
    id: 'memorandum-lops',
    title:
      "Mémorandum de plaidoyer sur l'avant-projet de loi d'orientation relative à la protection sociale",
    category: 'Note de plaidoyer législatif',
    date: 'Décembre 2025',
    author: 'Comité de pilotage INSP!R Sénégal',
    description:
      'Contribution consolidée du réseau soumise aux parlementaires et au ministère de la Famille et des Solidarités pour aligner la réforme sur le référentiel Sénégal 2050.',
    pdfUrl: '/documents/bulletin-inspir-senegal-n4-2025-2026.pdf',
    image: '/bulletins/b14_53.jpg',
    badgeColor: 'text-[#006837] bg-[#006837]/10',
  },
  {
    id: 'rapport-cour-des-comptes-cmu',
    title:
      "Rapport définitif d'audit de la couverture maladie et des mutuelles de santé (Cour des comptes du Sénégal)",
    category: 'Source officielle externe',
    date: 'Avril 2024',
    author: 'Cour des comptes du Sénégal (source FNMS)',
    description:
      'Document de référence officiel cité dans le cahier des charges pour documenter la situation de la Fédération nationale des mutuelles de santé (FNMS).',
    pdfUrl:
      'https://www.courdescomptes.sn/wp-content/uploads/2024/04/Rapport-de%CC%81finitif_Audit-CMU_Mutuelles-de-sante%CC%81-VF-2.pdf',
    image: '/bulletins/b6_26.jpg',
    isExternal: true,
    badgeColor: 'text-[#2b99d6] bg-[#2b99d6]/12',
  },
  {
    id: 'presentation-anhms',
    title:
      "Présentation officielle de l'Association nationale des handicapés moteurs du Sénégal (ANHMS)",
    category: 'Fiche allié officielle',
    date: 'Document de référence',
    author: 'ANHMS Sénégal',
    description:
      "Document de présentation des missions, centres régionaux et actions d'inclusion socio-économique des personnes vivant avec un handicap moteur au Sénégal.",
    pdfUrl:
      'https://www.au-senegal.com/IMG/article_PDF/ANHMS-Association-nationale-des.pdf',
    image: '/bulletins/b3/p5_20.jpg',
    isExternal: true,
    badgeColor: 'text-[#006837] bg-[#006837]/10',
  },
  {
    id: 'charte-wsm',
    title:
      "Guide d'identité visuelle officielle de WSM (We Social Movements)",
    category: 'Charte partenaire',
    date: 'Charte officielle WSM',
    author: 'We Social Movements (Belgique)',
    description:
      "Document officiel de référence définissant l'identité graphique et les normes d'utilisation du logo du partenaire stratégique WSM.",
    pdfUrl:
      'https://www.wsm.be/files/files/divers/WSM_GUIDELINES_190419-FR.pdf',
    image: '/bulletins/b3/p2_12.jpg',
    isExternal: true,
    badgeColor: 'text-[#2b99d6] bg-[#2b99d6]/12',
  },
];

const HERO_THEMES = {
  bulletins: {
    badge: 'Éditions officielles INSP!R Sénégal • Bulletins n°3 & n°4',
    title: "Bulletins d'information officiels et archives du réseau",
    subtitle:
      "Consultez et téléchargez en intégralité le bulletin d'information n°4 (2025-2026) et le bulletin n°3 (2024-2025) retraçant les ateliers nationaux, les tables rondes multi-acteurs et les tournées des cellules de veille citoyenne.",
    bgImage: '/bulletins/b12_47.jpg',
    gallery: [
      {
        src: '/bulletins/b3_12.png',
        label: 'Couverture officielle • Bulletin n°4 (2025-2026)',
      },
      {
        src: '/bulletins/b3/p2_12.jpg',
        label: 'Couverture officielle • Bulletin n°3 (2024-2025)',
      },
      {
        src: '/bulletins/b12_47.jpg',
        label: 'Atelier national de bilan 2022-2026 & cap 2027-2031',
      },
    ],
  },
  rapports: {
    badge: 'Production scientifique et plaidoyer • 6 études et sources',
    title: 'Études thématiques, rapports alternatifs et sources de référence',
    subtitle:
      "Accédez aux rapports alternatifs des cellules de veille citoyenne (Saint-Louis), à l'étude sur l'employabilité des jeunes (AJE), au mémorandum sur la loi d'orientation et aux sources institutionnelles.",
    bgImage: '/bulletins/b14_53.jpg',
    gallery: [
      {
        src: '/bulletins/b9_42.png',
        label: 'Rapport alternatif CVC Saint-Louis',
      },
      {
        src: '/bulletins/b3/p6_22.jpg',
        label: 'Étude employabilité des jeunes (AJE)',
      },
      {
        src: '/bulletins/b14_53.jpg',
        label: 'Mémorandum Loi d’orientation',
      },
    ],
  },
  medias: {
    badge: 'Médiathèque de terrain • Radios partenaires & Photothèque',
    title: 'Émissions radiophoniques et photothèque des activités',
    subtitle:
      'Retrouvez les émissions citoyennes diffusées sur Sud-FM Saint-Louis et Coorkat FM 90.2 à Matam ainsi que la photothèque complète des mobilisations 2024-2026.',
    bgImage: '/bulletins/b8_36.png',
    gallery: [
      {
        src: '/bulletins/b8_37.png',
        label: 'Plateau radio • Sud-FM Saint-Louis',
      },
      {
        src: '/bulletins/b8_36.png',
        label: 'Émission interactive • Coorkat FM 90.2 Matam',
      },
      {
        src: '/bulletins/b8_38.jpg',
        label: 'Mobilisation communautaire • Décembre 2025',
      },
    ],
  },
} as const;

export default function PublicationsPage() {
  const [activeSection, setActiveSection] = useState<
    'bulletins' | 'rapports' | 'medias'
  >('bulletins');
  const [dbDocuments, setDbDocuments] = useState<typeof STUDIES_AND_REPORTS>([]);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/documents`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.documents)) return;
        const mapped = data.documents.map((d: any) => ({
          id: `db-doc-${d.id}`,
          title: d.title,
          category: d.category || 'Document officiel',
          date: new Date(d.createdAt).toLocaleDateString('fr-FR', {
            month: 'long',
            year: 'numeric',
          }),
          author: 'INSP!R Sénégal (Base de données)',
          description: `Document officiel publié sur la plateforme INSP!R Sénégal (${d.category || 'Ressource'}).`,
          pdfUrl: d.fileUrl,
          image: '/bulletins/b12_47.jpg',
          isExternal: String(d.fileUrl || '').startsWith('http'),
          badgeColor: 'text-[#006837] bg-[#006837]/10',
        }));
        setDbDocuments(mapped);
      })
      .catch(() => {
        // Fallback silencieux
      });
    return () => {
      active = false;
    };
  }, []);

  const allStudiesAndReports = useMemo(() => {
    const knownUrls = new Set([
      ...BULLETINS_LIST.map((b) => b.pdfUrl),
      ...STUDIES_AND_REPORTS.map((s) => s.pdfUrl),
    ]);
    const extraDb = dbDocuments.filter((d) => !knownUrls.has(d.pdfUrl));
    return [...extraDb, ...STUDIES_AND_REPORTS];
  }, [dbDocuments]);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);
  const [archivedIds, setArchivedIds] = useState<string[]>([]);
  const [bulletinView, setBulletinView] = useState<'all' | 'active' | 'archived'>('all');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('inspir_archived_bulletins');
      if (saved) setArchivedIds(JSON.parse(saved) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleArchiveBulletin = (id: string) => {
    setArchivedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('inspir_archived_bulletins', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const visibleBulletins = BULLETINS_LIST.filter((b) => {
    if (bulletinView === 'archived') return archivedIds.includes(b.id);
    if (bulletinView === 'active') return !archivedIds.includes(b.id);
    return true;
  });

  const currentHero = HERO_THEMES[activeSection];

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* HERO DYNAMIQUE EN FONCTION DU TITRE / ONGLET (EFFET WOW) */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-8 pt-10">
        <div className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[430px] flex flex-col justify-between">
          {/* Fond immersif dynamique selon le titre actif */}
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
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  Centre de ressources et publications officielles
                </span>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(11, 37, 69, 0.85)',
                    color: '#7dd3fc',
                  }}
                >
                  {currentHero.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white leading-[1.15]">
                {currentHero.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              {/* Onglets de navigation qui pilotent le titre et l'illustration du Hero */}
              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveSection('bulletins')}
                  className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  style={
                    activeSection === 'bulletins'
                      ? {
                          backgroundColor: '#006837',
                          color: '#ffffff',
                          boxShadow: '0 6px 18px rgba(0,104,55,0.45)',
                        }
                      : {
                          backgroundColor: 'rgba(15, 23, 42, 0.72)',
                          color: '#f8fafc',
                          border: '1px solid rgba(255,255,255,0.22)',
                        }
                  }
                >
                  Bulletins d&apos;information (n°4 et n°3)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('rapports')}
                  className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  style={
                    activeSection === 'rapports'
                      ? {
                          backgroundColor: '#006837',
                          color: '#ffffff',
                          boxShadow: '0 6px 18px rgba(0,104,55,0.45)',
                        }
                      : {
                          backgroundColor: 'rgba(15, 23, 42, 0.72)',
                          color: '#f8fafc',
                          border: '1px solid rgba(255,255,255,0.22)',
                        }
                  }
                >
                  Études, rapports et sources ({allStudiesAndReports.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('medias')}
                  className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  style={
                    activeSection === 'medias'
                      ? {
                          backgroundColor: '#006837',
                          color: '#ffffff',
                          boxShadow: '0 6px 18px rgba(0,104,55,0.45)',
                        }
                      : {
                          backgroundColor: 'rgba(15, 23, 42, 0.72)',
                          color: '#f8fafc',
                          border: '1px solid rgba(255,255,255,0.22)',
                        }
                  }
                >
                  Émissions radios et photothèque
                </button>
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
                    style={{ backgroundColor: '#006837', color: '#ffffff' }}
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
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          {activeSection === 'bulletins' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] px-5 py-3.5">
                <div className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  Gestion et archives des bulletins d&apos;information ({BULLETINS_LIST.length} éditions • {archivedIds.length} archivé{archivedIds.length > 1 ? 's' : ''})
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['all', `Tous (${BULLETINS_LIST.length})`],
                      ['active', `Récents (${BULLETINS_LIST.length - archivedIds.length})`],
                      ['archived', `Archives (${archivedIds.length})`],
                    ] as ['all' | 'active' | 'archived', string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setBulletinView(id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                        bulletinView === id
                          ? 'bg-[#006837] text-white'
                          : 'bg-slate-100 dark:bg-[#10223b] text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {visibleBulletins.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] p-10 text-center text-sm text-slate-500">
                  Aucun bulletin dans cette catégorie. Utilisez le bouton « Archiver » sur un bulletin pour le classer dans les archives.
                </div>
              ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {visibleBulletins.map((b) => {
                const isArchived = archivedIds.includes(b.id);
                return (
                <div
                  key={b.id}
                  className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: b.coverImage,
                          title: b.title,
                          subtitle: `${b.number} • ${b.period}`,
                        })
                      }
                      className="group relative w-full sm:w-44 h-60 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#29476e] shrink-0 shadow-sm cursor-pointer"
                    >
                      <img
                        src={b.coverImage}
                        alt={b.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span
                        className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      >
                        Zoom
                      </span>
                    </button>
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full text-xs font-semibold px-3 py-0.5"
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        >
                          {b.number}
                        </span>
                        <span className="rounded-full bg-[#f4f7f9] dark:bg-[#10223b] text-[#2b99d6] text-xs font-semibold px-3 py-0.5 border border-slate-200 dark:border-[#233e63]">
                          {b.period} • {b.pages} pages
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                        {b.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {b.description}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#071222] border border-slate-200/70 dark:border-[#192e4b] p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400">
                      Au sommaire de cette édition :
                    </div>
                    <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-700 dark:text-slate-200">
                      {b.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={b.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full font-semibold px-6 py-3 text-xs sm:text-sm transition-colors"
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                    >
                      Ouvrir ou télécharger le document ({b.pages} pages) →
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleArchiveBulletin(b.id)}
                      className="inline-flex items-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#10223b] hover:bg-slate-100 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2.5 text-xs cursor-pointer transition-colors"
                    >
                      {isArchived ? 'Retirer des archives' : 'Archiver ce bulletin'}
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
              )}
            </div>
          )}

          {activeSection === 'rapports' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allStudiesAndReports.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] overflow-hidden flex flex-col justify-between hover:border-[#006837]/50 transition-all shadow-2xs"
                >
                  <div>
                    <div
                      className="relative h-40 w-full overflow-hidden cursor-pointer group"
                      onClick={() =>
                        setLightbox({
                          src: doc.image,
                          title: doc.title,
                          subtitle: `${doc.category} • ${doc.date}`,
                        })
                      }
                    >
                      <img
                        src={doc.image}
                        alt={doc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-0.5 text-[11px] font-bold"
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        >
                          {doc.category}
                        </span>
                        <span className="text-xs font-bold text-white">
                          {doc.date}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {doc.title}
                      </h3>
                      <div className="text-xs font-semibold text-[#2b99d6]">
                        {doc.author}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center rounded-full bg-[#f4f7f9] dark:bg-[#10223b] hover:bg-[#006837] hover:text-white border border-slate-200 dark:border-[#244169] text-slate-800 dark:text-white font-semibold py-2.5 px-4 text-xs transition-colors"
                    >
                      {doc.isExternal
                        ? 'Consulter la source officielle →'
                        : 'Télécharger le document →'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'medias' && (
            <div className="space-y-12">
              {/* Vidéothèque officielle : Entretien exclusif avec la Coordination */}
              <OfficialVideoCard />

              {/* Radio Broadcasts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 flex flex-col sm:flex-row gap-5 items-center shadow-2xs">
                  <img
                    src="/bulletins/b8_37.png"
                    alt="Émission radio sur Sud-FM Saint-Louis"
                    onClick={() =>
                      setLightbox({
                        src: '/bulletins/b8_37.png',
                        title: 'Émissions publiques sur Sud-FM Saint-Louis',
                        subtitle: 'Radio partenaire • Saint-Louis',
                      })
                    }
                    className="w-full sm:w-44 h-40 object-cover rounded-xl border border-slate-200 dark:border-[#243f66] cursor-pointer"
                  />
                  <div className="space-y-2">
                    <span className="rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-300 text-[11px] font-semibold px-3 py-0.5">
                      Radio partenaire • Saint-Louis
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Émissions publiques sur Sud-FM Saint-Louis
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Diffusion des conclusions du rapport alternatif de la cellule de Saint-Louis sur l&apos;accès aux soins de santé et le financement des mutuelles communautaires.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 flex flex-col sm:flex-row gap-5 items-center shadow-2xs">
                  <img
                    src="/bulletins/b8_36.png"
                    alt="Émission radio Coorkat FM 90.2 à Matam"
                    onClick={() =>
                      setLightbox({
                        src: '/bulletins/b8_36.png',
                        title: 'Sensibilisation sur Coorkat FM 90.2 à Matam',
                        subtitle: 'Radio communautaire • Matam (90.2 FM)',
                      })
                    }
                    className="w-full sm:w-44 h-40 object-cover rounded-xl border border-slate-200 dark:border-[#243f66] cursor-pointer"
                  />
                  <div className="space-y-2">
                    <span className="rounded-full bg-[#2b99d6]/15 text-[#2b99d6] text-[11px] font-semibold px-3 py-0.5">
                      Radio communautaire • Matam (90.2 FM)
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Sensibilisation sur Coorkat FM 90.2 à Matam
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Émissions interactives en langues nationales animées par la cellule de Matam sur l&apos;adhésion aux mutuelles de santé et la protection sociale des pasteurs et agriculteurs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Photo Gallery */}
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-4">
                  Photothèque officielle des activités (bulletins n°3 et n°4), cliquez sur une photo pour l&apos;agrandir
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {ACTIVITIES_ARTICLES.map((art) => (
                    <button
                      type="button"
                      key={art.id}
                      onClick={() =>
                        setLightbox({
                          src: art.image,
                          title: art.title,
                          subtitle: `${art.dateLabel} • ${art.location}`,
                        })
                      }
                      className="keep-white-text group relative h-40 rounded-xl overflow-hidden border border-slate-200 dark:border-[#1d3354] bg-slate-900 text-left cursor-pointer"
                    >
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="text-[10px] font-semibold text-[#5eead4]">
                          {art.dateLabel}
                        </div>
                        <div className="text-[11px] font-semibold text-white line-clamp-2 leading-tight">
                          {art.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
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
                {lightbox.subtitle || 'Publications • INSP!R Sénégal'}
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
