'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ACTIVITIES_ARTICLES, ActivityArticle } from '@/lib/bulletinsData';
import PublishedMemberContributions from '@/components/PublishedMemberContributions';
import { API_URL } from '@/lib/api';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Radio,
  Scale,
  Briefcase,
  Globe2,
  Leaf,
  Users,
  Compass,
  Award,
  MapPin,
  Calendar,
  ExternalLink,
  Search,
  Layers,
  Clock,
} from 'lucide-react';

const CATEGORIES = [
  'Toutes',
  'Gouvernance et stratégie',
  'Veille citoyenne',
  'Plaidoyer et législation',
  'Formation et renforcement',
  'Employabilité des jeunes',
  'Genre et inclusion',
] as const;

interface CategoryHeroMeta {
  headline: string;
  subheadline: string;
  tagline: string;
  bgImage: string;
  mosaicImages: { src: string; caption: string }[];
  accentColor: string;
  statLabel: string;
  statValue: string;
}

const CATEGORY_HERO_CONFIG: Record<string, CategoryHeroMeta> = {
  Toutes: {
    headline: 'Actualités et activités de terrain',
    subheadline:
      "Plongez au cœur des 17 grands reportages, ateliers nationaux, émissions radiophoniques citoyennes, plaidoyers parlementaires et missions internationales documentés dans les bulletins n°3 et n°4 d'INSP!R Sénégal.",
    tagline: 'Agenda national de la protection sociale • 2024 – 2026',
    bgImage: '/bulletins/b12_47.jpg',
    mosaicImages: [
      {
        src: '/bulletins/b12_47.jpg',
        caption: 'Atelier national de bilan 2022-2026 et planification 2027-2031 à Thiès',
      },
      {
        src: '/bulletins/b8_36.png',
        caption: 'Émissions radios interactives des cellules de veille citoyenne (CVC)',
      },
      {
        src: '/bulletins/b3/p6_22.jpg',
        caption: "Étude et concertation sur l'employabilité des jeunes à la Chambre des métiers",
      },
    ],
    accentColor: '#006837',
    statLabel: 'Activités documentées',
    statValue: '17 reportages',
  },
  'Gouvernance et stratégie': {
    headline: 'Gouvernance et stratégie du réseau',
    subheadline:
      'Concertations nationales, comités techniques au GRAIM, structuration des 5 groupes thématiques à la CNTS et préparation du quinquennat 2027-2031 avec WSM et la DGD.',
    tagline: 'Pilotage stratégique et coopération internationale',
    bgImage: '/bulletins/b10_44.png',
    mosaicImages: [
      {
        src: '/bulletins/b10_44.png',
        caption: "Rencontre stratégique au siège de l'AJE à Daral Peulh (décembre 2025)",
      },
      {
        src: '/bulletins/b6_26.jpg',
        caption: 'Atelier de concertation intercontinentale à la CNTS (juillet 2025)',
      },
      {
        src: '/bulletins/b3_14.jpg',
        caption: 'Auto-évaluation mi-parcours des programmes DGD à Thiès',
      },
    ],
    accentColor: '#006837',
    statLabel: 'Instances et bilans',
    statValue: '9 sessions',
  },
  'Veille citoyenne': {
    headline: 'Veille citoyenne et contrôle citoyen (14 CVC)',
    subheadline:
      "Des studios de Coorkat FM et Sud-FM Saint-Louis aux 14 régions du Sénégal : les cellules de veille citoyenne portent la voix des usagers et évaluent l'accès réel aux soins.",
    tagline: 'Redevabilité sociale et radios communautaires',
    bgImage: '/bulletins/b8_36.png',
    mosaicImages: [
      {
        src: '/bulletins/b8_36.png',
        caption: 'Plateau radio citoyen sur Coorkat FM 90.2 autour de la protection sociale',
      },
      {
        src: '/bulletins/b9_42.png',
        caption: 'Restitution du rapport alternatif de la CVC de Saint-Louis sur Sud-FM',
      },
      {
        src: '/bulletins/b3/p4_16.png',
        caption: 'Remobilisation nationale des 14 cellules régionales de veille citoyenne',
      },
    ],
    accentColor: '#075985',
    statLabel: 'Couverture territoriale',
    statValue: '14 régions',
  },
  'Plaidoyer et législation': {
    headline: 'Plaidoyer politique et réforme législative',
    subheadline:
      "De la relecture critique de l'avant-projet de loi d'orientation relative à la protection sociale au dialogue direct avec le ministère de la Famille et les parlementaires.",
    tagline: 'Loi d’orientation, UEMOA et référentiel Sénégal 2050',
    bgImage: '/bulletins/b14_53.jpg',
    mosaicImages: [
      {
        src: '/bulletins/b14_53.jpg',
        caption: "M. Moustapha Mbengue lors de l'atelier sur la loi d'orientation (décembre 2025)",
      },
      {
        src: '/bulletins/b3/p7_26.jpg',
        caption: 'Audience avec le ministre de la Famille et des Solidarités et les parlementaires',
      },
      {
        src: '/bulletins/b3/p9_31.jpg',
        caption: 'Plaidoyer des 5 groupes thématiques à la CNTS (Dakar)',
      },
    ],
    accentColor: '#006837',
    statLabel: 'Réformes portées',
    statValue: 'Loi et budget',
  },
  'Formation et renforcement': {
    headline: 'Formation et transition juste',
    subheadline:
      'Renforcement des capacités des syndicats, mutuelles de santé et organisations citoyennes sur l’articulation entre justice climatique, santé environnementale et CSU.',
    tagline: 'Résilience climatique et déterminants sociaux de la santé',
    bgImage: '/bulletins/b5_22.jpg',
    mosaicImages: [
      {
        src: '/bulletins/b5_22.jpg',
        caption: 'Atelier national sur la transition juste à la résidence Khadija de Thiès',
      },
      {
        src: '/bulletins/b5_23.jpg',
        caption: 'Travaux de groupes multi-acteurs sur la transition juste (juin 2025)',
      },
      {
        src: '/bulletins/b5_24.jpg',
        caption: 'Restitution plénière sur la couverture sanitaire universelle et le climat',
      },
    ],
    accentColor: '#006837',
    statLabel: 'Capacités renforcées',
    statValue: '21 structures',
  },
  'Employabilité des jeunes': {
    headline: 'Employabilité des jeunes et économie informelle',
    subheadline:
      "Étude nationale, concertations avec la Chambre des métiers, l'AJE, l'ANPEJ, les syndicats et les coopératives pour l'insertion décente et la protection sociale des jeunes.",
    tagline: 'Apprentissage, artisanat et travail décent des jeunes',
    bgImage: '/bulletins/b3/p6_22.jpg',
    mosaicImages: [
      {
        src: '/bulletins/b3/p6_22.jpg',
        caption: "Atelier d'approfondissement à la Chambre des métiers de Thiès",
      },
      {
        src: '/bulletins/b3/p8_29.jpg',
        caption: "Validation des résultats de l'étude sur l'employabilité des jeunes (Résidence JB)",
      },
      {
        src: '/bulletins/b3/p6_23.jpg',
        caption: "Mobilisation des jeunes et artisans autour de l'insertion professionnelle",
      },
    ],
    accentColor: '#006837',
    statLabel: 'Axe prioritaire',
    statValue: 'Groupe n°2',
  },
  'Genre et inclusion': {
    headline: 'Genre, leadership féminin et inclusion sociale',
    subheadline:
      "Échanges d'apprentissage auprès du Réseau Oyofal Paj (ROP) à Kaolack, autonomisation des femmes rurales et prise en compte du handicap et des personnes âgées.",
    tagline: 'Égalité de genre et mutuelles communautaires',
    bgImage: '/bulletins/b3/p5_20.jpg',
    mosaicImages: [
      {
        src: '/bulletins/b3/p5_20.jpg',
        caption: "Visite d'échange et d'apprentissage sur le genre au siège du ROP à Kaolack",
      },
      {
        src: '/bulletins/b15_58.jpg',
        caption: 'Point focal genre et leadership féminin au sein du réseau INSP!R Sénégal',
      },
      {
        src: '/bulletins/b15_67.jpg',
        caption: 'Coordination du Réseau Oyofal Paj (ROP) à Kaolack',
      },
    ],
    accentColor: '#075985',
    statLabel: 'Approche transversale',
    statValue: 'Genre et équité',
  },
};

/**
 * Génère une illustration thématique et un badge visuel sur-mesure en fonction du titre exact de l'article
 */
function getTitleIllustrationMeta(article: ActivityArticle) {
  const t = article.title.toLowerCase();

  if (t.includes('radio') || t.includes('veille') || t.includes('cvc') || t.includes('saint-louis')) {
    return {
      badgeTitle: 'Veille citoyenne & ondes radios',
      subtitle: 'Dialogue communautaire et redevabilité dans les 14 régions',
      accentBg: '#075985',
      icon: Radio,
      svgPattern: 'waves',
    };
  }
  if (t.includes('loi') || t.includes('parlementaire') || t.includes('ministre')) {
    return {
      badgeTitle: 'Plaidoyer législatif & État',
      subtitle: 'Référentiel Sénégal 2050, Assemblée nationale et UEMOA',
      accentBg: '#006837',
      icon: Scale,
      svgPattern: 'pillars',
    };
  }
  if (t.includes('employabilité') || t.includes('jeunes')) {
    return {
      badgeTitle: 'Emploi des jeunes & artisanat',
      subtitle: 'Insertion professionnelle, apprentissage et travail décent',
      accentBg: '#006837',
      icon: Briefcase,
      svgPattern: 'growth',
    };
  }
  if (t.includes('transition juste')) {
    return {
      badgeTitle: 'Transition juste & climat',
      subtitle: 'Protection sociale adaptative, santé et environnement',
      accentBg: '#006837',
      icon: Leaf,
      svgPattern: 'leaf',
    };
  }
  if (t.includes('genre') || t.includes('oyofal paj') || t.includes('rop')) {
    return {
      badgeTitle: 'Leadership féminin & genre',
      subtitle: 'Apprentissage mutuel et santé communautaire à Kaolack',
      accentBg: '#075985',
      icon: Users,
      svgPattern: 'circles',
    };
  }
  if (t.includes('intercontinental') || t.includes('mission') || t.includes('wsm')) {
    return {
      badgeTitle: 'Coopération internationale',
      subtitle: 'Synergie Afrique, Asie, Amérique latine et Belgique (WSM / DGD)',
      accentBg: '#0b2545',
      icon: Globe2,
      svgPattern: 'globe',
    };
  }
  if (t.includes('quinquennat') || t.includes('2027-2031') || t.includes('auto-évaluation')) {
    return {
      badgeTitle: 'Cap stratégique 2027-2031',
      subtitle: 'Planification quinquennale et évaluation des impacts',
      accentBg: '#006837',
      icon: Award,
      svgPattern: 'compass',
    };
  }
  return {
    badgeTitle: 'Gouvernance & comité technique',
    subtitle: 'Coordination nationale des 5 membres actifs et 11 alliés',
    accentBg: '#006837',
    icon: Compass,
    svgPattern: 'compass',
  };
}

export default function ActualitesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Toutes');
  const [selectedBulletin, setSelectedBulletin] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dbArticles, setDbArticles] = useState<ActivityArticle[]>([]);

  useEffect(() => {
    let active = true;
    const validCats: ActivityArticle['category'][] = [
      'Gouvernance et stratégie',
      'Veille citoyenne',
      'Plaidoyer et législation',
      'Formation et renforcement',
      'Employabilité des jeunes',
      'Genre et inclusion',
    ];
    fetch(`${API_URL}/api/posts`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.posts)) return;
        const mapped: ActivityArticle[] = data.posts.map((p: any) => {
          const matchedCat = validCats.find(
            (c) => c.toLowerCase() === String(p.category || '').toLowerCase()
          );
          const created = p.createdAt ? new Date(p.createdAt) : new Date();
          return {
            id: `db-post-${p.id}`,
            slug: p.slug || `db-post-${p.id}`,
            title: p.title,
            dateLabel: created.toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }),
            isoDate: created.toISOString().slice(0, 10),
            location: 'Sénégal · Réseau INSP!R',
            region: 'National',
            category: matchedCat || 'Gouvernance et stratégie',
            bulletinSource: 'Bulletin n°4 (2025-2026)',
            image: p.coverUrl || '/bulletins/b12_47.jpg',
            excerpt: p.excerpt || String(p.content || '').slice(0, 220),
            content: String(p.content || '')
              .split(/\n+/)
              .filter(Boolean),
            orgsInvolved: ['INSP!R Sénégal'],
            featured: true,
          };
        });
        setDbArticles(mapped);
      })
      .catch(() => {
        // Fallback silencieux sur les archives statiques
      });
    return () => {
      active = false;
    };
  }, []);
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [activeArticle, setActiveArticle] = useState<ActivityArticle | null>(null);

  // Lightbox plein écran pour agrandir n'importe quelle photo
  const [lightboxPhotos, setLightboxPhotos] = useState<{ src: string; caption: string }[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (photos: { src: string; caption: string }[], index = 0) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((p) => (p !== null ? (p + 1) % lightboxPhotos.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((p) =>
          p !== null ? (p - 1 + lightboxPhotos.length) % lightboxPhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, lightboxPhotos.length]);

  const allArticles = useMemo(() => {
    const existingTitles = new Set(ACTIVITIES_ARTICLES.map((a) => a.title.trim().toLowerCase()));
    const freshDb = dbArticles.filter((a) => !existingTitles.has(a.title.trim().toLowerCase()));
    return [...freshDb, ...ACTIVITIES_ARTICLES];
  }, [dbArticles]);

  const filteredArticles = useMemo(() => {
    return allArticles.filter((a) => {
      const matchesCat = selectedCategory === 'Toutes' || a.category === selectedCategory;
      const matchesBulletin =
        selectedBulletin === 'Tous' || a.bulletinSource.includes(selectedBulletin);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q);
      return matchesCat && matchesBulletin && matchesSearch;
    });
  }, [allArticles, selectedCategory, selectedBulletin, searchQuery]);

  const currentHero = CATEGORY_HERO_CONFIG[selectedCategory] || CATEGORY_HERO_CONFIG['Toutes'];
  const spotlightArticle = filteredArticles[0] || allArticles[0];
  const spotlightMeta = getTitleIllustrationMeta(spotlightArticle);
  const SpotlightIcon = spotlightMeta.icon;

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* ══════════════════════════════════════════════════════════════════════
          HERO DYNAMIQUE « WOOOW » AVEC ILLUSTRATION SELON LE TITRE & MOSAÏQUE
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-[#162a45] py-14 lg:py-20">
        {/* Image de fond dynamique selon le titre / catégorie active */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-all duration-700"
          style={{
            backgroundImage: `url('${currentHero.bgImage}')`,
          }}
        />
        {/* Voile dégradé profond assurant un contraste AAA */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(4, 15, 29, 0.95) 0%, rgba(7, 25, 48, 0.90) 52%, rgba(0, 104, 55, 0.78) 100%)',
          }}
        />
        {/* Halos lumineux décoratifs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#006837]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#2b99d6]/25 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Colonne Gauche : Titre dynamique, illustration vectorielle & statistiques */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold shadow-sm border border-white/20"
                >
                  {currentHero.tagline}
                </span>
                <span
                  style={{ backgroundColor: 'rgba(255,255,255,0.14)', color: '#e0f2fe' }}
                  className="rounded-full px-3.5 py-1.5 text-xs font-bold border border-white/20"
                >
                  {currentHero.statLabel} : {currentHero.statValue}
                </span>
              </div>

              <div className="space-y-3">
                <h1
                  style={{ color: '#ffffff' }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight"
                >
                  {currentHero.headline}
                </h1>
                <p
                  style={{ color: '#e2e8f0' }}
                  className="text-sm sm:text-base leading-relaxed max-w-2xl"
                >
                  {currentHero.subheadline}
                </p>
              </div>

              {/* Compteurs d'impact du terrain */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { value: `${filteredArticles.length}`, label: 'Reportages affichés' },
                  { value: '14', label: 'Régions & CVC' },
                  { value: '21', label: 'Organismes mobilisés' },
                  { value: 'N°3 & N°4', label: 'Bulletins officiels' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-3 text-center"
                  >
                    <div style={{ color: '#ffffff' }} className="text-xl font-extrabold">
                      {item.value}
                    </div>
                    <div style={{ color: '#cbd5e1' }} className="text-[11px] font-medium mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Colonne Droite : Illustration visuelle interactive en mosaïque (cliquable en grand) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between text-xs px-1">
                  <span style={{ color: '#ffffff' }} className="font-bold">
                    Illustration visuelle du thème • Cliquez pour agrandir
                  </span>
                  <span style={{ color: '#7dd3fc' }} className="font-semibold">
                    3 photos phares
                  </span>
                </div>

                {/* Grande photo principale de l'illustration */}
                <div
                  onClick={() => openLightbox(currentHero.mosaicImages, 0)}
                  className="group relative h-48 sm:h-52 rounded-2xl overflow-hidden border border-white/25 cursor-pointer bg-slate-900"
                >
                  <img
                    src={currentHero.mosaicImages[0].src}
                    alt={currentHero.mosaicImages[0].caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-3.5 flex items-end justify-between gap-2">
                    <p style={{ color: '#ffffff' }} className="text-xs font-bold line-clamp-2">
                      {currentHero.mosaicImages[0].caption}
                    </p>
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full px-2.5 py-1 text-[10px] font-bold flex items-center gap-1 shrink-0"
                    >
                      <Maximize2 className="w-3 h-3" /> Agrandir
                    </span>
                  </div>
                </div>

                {/* 2 vignettes complémentaires sous l'illustration principale */}
                <div className="grid grid-cols-2 gap-3">
                  {currentHero.mosaicImages.slice(1, 3).map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => openLightbox(currentHero.mosaicImages, i + 1)}
                      className="group relative h-28 rounded-2xl overflow-hidden border border-white/25 hover:border-emerald-400 transition-all text-left"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-2.5 flex flex-col justify-end">
                        <span
                          style={{ color: '#ffffff' }}
                          className="text-[11px] font-bold leading-tight line-clamp-2"
                        >
                          {img.caption}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          BARRE DE FILTRES HAUTE LISIBILITÉ (CONTRASTE AAA GARANTI)
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="sticky top-[72px] z-30 border-b border-slate-200/90 dark:border-[#162a45] bg-white/95 dark:bg-[#081528]/95 backdrop-blur-md py-4 shadow-xs">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-3">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Recherche */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par titre, ville ou mot-clé (Thiès, Saint-Louis, Dakar, Kaolack, employabilité, CVC, loi...)"
                className="w-full rounded-full bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-300 dark:border-[#1e3557] pl-10 pr-5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:border-[#006837]"
              />
            </div>

            {/* Filtres Bulletins + Switch Grille/Frise */}
            <div className="flex flex-wrap items-center gap-2">
              {['Tous', 'Bulletin n°4', 'Bulletin n°3'].map((b) => {
                const isSelected = selectedBulletin === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setSelectedBulletin(b)}
                    style={
                      isSelected
                        ? { backgroundColor: '#0b2545', color: '#ffffff', borderColor: '#0b2545' }
                        : undefined
                    }
                    className={`rounded-full px-4 py-2 text-xs font-bold border transition-colors ${
                      isSelected
                        ? 'bg-[#0b2545] border-[#0b2545] text-white shadow-xs'
                        : 'bg-white dark:bg-[#0b192c] border-slate-300 dark:border-[#1e3557] text-slate-800 dark:text-slate-200 hover:border-[#0b2545]'
                    }`}
                  >
                    {b === 'Bulletin n°3'
                      ? 'Bulletin n°3 (2024-2025)'
                      : b === 'Bulletin n°4'
                      ? 'Bulletin n°4 (2025-2026)'
                      : 'Tous les bulletins'}
                  </button>
                );
              })}

              <div className="flex items-center gap-1 bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-300 dark:border-[#1d3354] p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  style={
                    viewMode === 'grid'
                      ? { backgroundColor: '#006837', color: '#ffffff' }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#006837] text-white'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Grille
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('timeline')}
                  style={
                    viewMode === 'timeline'
                      ? { backgroundColor: '#006837', color: '#ffffff' }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    viewMode === 'timeline'
                      ? 'bg-[#006837] text-white'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  Frise
                </button>
              </div>
            </div>
          </div>

          {/* Catégories (Employabilité des jeunes, etc.) avec contraste AAA */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={
                    isSelected
                      ? { backgroundColor: '#006837', color: '#ffffff', borderColor: '#006837' }
                      : undefined
                  }
                  className={`rounded-full px-4 py-1.5 text-xs font-bold border transition-all ${
                    isSelected
                      ? 'bg-[#006837] border-[#006837] text-white shadow-xs'
                      : 'bg-white dark:bg-[#0b192c] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-[#1d3354] hover:border-[#006837]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          DOSSIER À LA UNE DU TERRAIN + GRILLE ILLUSTRÉE SELON CHAQUE TITRE
         ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-10">
          {/* Événements et actualités de terrain publiés par les organisations membres */}
          <PublishedMemberContributions mode="actualites" />

          {/* Bandeau « À la une » adapté au premier article filtré */}
          {spotlightArticle && (
            <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] overflow-hidden shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative lg:col-span-6 h-72 sm:h-80 lg:h-auto overflow-hidden bg-slate-900">
                  <img
                    src={spotlightArticle.image}
                    alt={spotlightArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/75 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      <span
                        style={{ backgroundColor: '#006837', color: '#ffffff' }}
                        className="rounded-full px-3.5 py-1 text-xs font-bold shadow-md border border-white/25"
                      >
                        {spotlightArticle.category}
                      </span>
                      <span
                        style={{ backgroundColor: '#0b2545', color: '#ffffff' }}
                        className="rounded-full px-3.5 py-1 text-xs font-bold shadow-md border border-white/25"
                      >
                        {spotlightArticle.bulletinSource}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(
                          (spotlightArticle.gallery || [spotlightArticle.image]).map((u) => ({
                            src: u,
                            caption: spotlightArticle.title,
                          })),
                          0
                        )
                      }
                      style={{ backgroundColor: 'rgba(11, 37, 69, 0.85)', color: '#ffffff' }}
                      className="rounded-full px-3 py-1 text-xs font-bold border border-white/30 flex items-center gap-1.5 hover:bg-[#006837] transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" /> Agrandir la photo
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    {/* Bandeau d'illustration thématique généré selon le titre */}
                    <div className="flex items-center gap-3 rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#182d49] p-3.5">
                      <div
                        style={{ backgroundColor: spotlightMeta.accentBg, color: '#ffffff' }}
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
                      >
                        <SpotlightIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-[#006837] dark:text-emerald-400">
                          À la une • {spotlightMeta.badgeTitle}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300">
                          {spotlightMeta.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1 text-[#006837] dark:text-emerald-400 font-bold">
                        <Calendar className="w-3.5 h-3.5" />
                        {spotlightArticle.dateLabel}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#2b99d6]" />
                        {spotlightArticle.location}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {spotlightArticle.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {spotlightArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-[#162944] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(spotlightArticle)}
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold shadow-xs hover:opacity-95 transition-opacity"
                    >
                      Lire le dossier complet →
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(
                          (spotlightArticle.gallery || [spotlightArticle.image]).map((u) => ({
                            src: u,
                            caption: spotlightArticle.title,
                          })),
                          0
                        )
                      }
                      className="rounded-full bg-[#f4f7f9] dark:bg-[#10223b] border border-slate-300 dark:border-[#244169] px-4 py-2 text-xs font-bold text-slate-800 dark:text-white hover:border-[#006837]"
                    >
                      Voir l&apos;illustration en grand
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Liste des articles en Grille ou Frise */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => {
                const titleMeta = getTitleIllustrationMeta(article);
                const TitleIcon = titleMeta.icon;
                const allArticlePhotos = (article.gallery && article.gallery.length > 0
                  ? [article.image, ...article.gallery.filter((g) => g !== article.image)]
                  : [article.image]
                ).map((u) => ({ src: u, caption: article.title }));

                return (
                  <article
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className="group cursor-pointer rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] hover:border-[#006837] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-xl"
                  >
                    {/* Zone Image + Badges AAA + Bouton Zoom */}
                    <div className="relative h-56 overflow-hidden bg-slate-900">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/75 to-transparent pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none" />

                      {/* Les deux boutons/badges avec contraste AAA garanti */}
                      <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                        <span
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                          className="rounded-full bg-[#006837] text-white text-[11px] font-bold px-3.5 py-1 shadow-md border border-white/25"
                        >
                          {article.category}
                        </span>
                        <span
                          style={{ backgroundColor: '#0b2545', color: '#ffffff' }}
                          className="rounded-full bg-[#0b2545] text-white text-[11px] font-bold px-3.5 py-1 shadow-md border border-white/25"
                        >
                          {article.bulletinSource}
                        </span>
                      </div>

                      {/* Bandeau bas de l'image : Illustration thématique liée au titre + bouton Agrandir */}
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            style={{ backgroundColor: titleMeta.accentBg, color: '#ffffff' }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-sm border border-white/25"
                          >
                            <TitleIcon className="w-3.5 h-3.5" />
                          </span>
                          <span
                            style={{ color: '#ffffff' }}
                            className="text-[11px] font-bold truncate drop-shadow-xs"
                          >
                            {titleMeta.badgeTitle}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openLightbox(allArticlePhotos, 0);
                          }}
                          style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
                          className="rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-xs border border-white/30 hover:bg-[#006837] transition-colors flex items-center gap-1 shrink-0"
                        >
                          <Maximize2 className="w-3 h-3" />
                          {allArticlePhotos.length > 1
                            ? `${allArticlePhotos.length} photos`
                            : 'Agrandir'}
                        </button>
                      </div>
                    </div>

                    {/* Corps de la carte avec bandeau d'illustration contextuel */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 mb-2.5">
                          <span className="font-bold text-[#006837] dark:text-emerald-400">
                            {article.dateLabel}
                          </span>
                          <span className="truncate">• {article.location}</span>
                        </div>

                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-[#006837] transition-colors line-clamp-2 mb-2 leading-snug">
                          {article.title}
                        </h2>

                        {/* Sous-bandeau d'illustration en fonction du titre */}
                        <div className="mb-3 rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/70 dark:border-[#162944] px-3 py-2 flex items-center gap-2">
                          <TitleIcon className="w-3.5 h-3.5 text-[#006837] dark:text-emerald-400 shrink-0" />
                          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">
                            {titleMeta.subtitle}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#162944] flex items-center justify-between">
                        <span className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                          Lire le reportage complet →
                        </span>
                        <span className="text-[11px] font-semibold text-[#075985] dark:text-sky-300">
                          {article.region}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Vue Frise Chronologique */
            <div className="relative border-l-2 border-[#006837]/40 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-8">
              {filteredArticles.map((article) => {
                const titleMeta = getTitleIllustrationMeta(article);
                const TitleIcon = titleMeta.icon;
                return (
                  <div
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className="relative cursor-pointer rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] hover:border-[#006837] p-6 transition-all flex flex-col md:flex-row gap-6 items-center shadow-xs hover:shadow-md"
                  >
                    <span className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-[#006837] border-4 border-[#f4f7f9] dark:border-[#06101e]" />
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full md:w-60 h-44 object-cover rounded-2xl shrink-0 border border-slate-200 dark:border-[#223b5e]"
                    />
                    <div className="space-y-2.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          style={{ backgroundColor: '#006837', color: '#ffffff' }}
                          className="rounded-full bg-[#006837] text-white font-bold px-3.5 py-1"
                        >
                          {article.category}
                        </span>
                        <span
                          style={{ backgroundColor: '#0b2545', color: '#ffffff' }}
                          className="rounded-full bg-[#0b2545] text-white font-bold px-3.5 py-1"
                        >
                          {article.bulletinSource}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-[#132742] text-slate-800 dark:text-slate-200 font-semibold px-3 py-1">
                          <TitleIcon className="w-3.5 h-3.5 text-[#006837]" />
                          {titleMeta.badgeTitle}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white hover:text-[#006837]">
                        {article.title}
                      </h3>
                      <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400">
                        {article.dateLabel} • {article.location}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          MODALE DE LECTURE D'ARTICLE ILLUSTRÉE
         ══════════════════════════════════════════════════════════════════════ */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#243f66] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[86dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  className="rounded-full bg-[#006837] text-white text-xs font-bold px-3.5 py-1"
                >
                  {activeArticle.category}
                </span>
                <span
                  style={{ backgroundColor: '#0b2545', color: '#ffffff' }}
                  className="rounded-full bg-[#0b2545] text-white text-xs font-bold px-3.5 py-1"
                >
                  {activeArticle.bulletinSource}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-full bg-slate-100 dark:bg-[#122642] hover:bg-slate-200 text-slate-800 dark:text-slate-200 px-3.5 py-1.5 text-xs font-bold"
              >
                Fermer ✕
              </button>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {activeArticle.title}
            </h2>

            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {activeArticle.dateLabel} • {activeArticle.location}
            </div>

            {/* Photos cliquables pour ouverture plein écran */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(activeArticle.gallery && activeArticle.gallery.length > 0
                ? [
                    activeArticle.image,
                    ...activeArticle.gallery.filter((g) => g !== activeArticle.image),
                  ]
                : [activeArticle.image]
              ).map((imgUrl, i, arr) => (
                <div
                  key={imgUrl}
                  onClick={() =>
                    openLightbox(
                      arr.map((u) => ({ src: u, caption: activeArticle.title })),
                      i
                    )
                  }
                  className="group relative h-52 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#203859] cursor-pointer bg-slate-900"
                >
                  <img
                    src={imgUrl}
                    alt={`${activeArticle.title} - photo ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2.5 right-2.5">
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full px-3 py-1 text-[10px] font-bold flex items-center gap-1 shadow-md"
                    >
                      <Maximize2 className="w-3 h-3" /> Voir en grand
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {activeArticle.externalUrl && (
              <div className="pt-3 border-t border-slate-200 dark:border-[#182d49]">
                <a
                  href={activeArticle.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006837] dark:text-emerald-400 hover:underline"
                >
                  Consulter la publication source officielle <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          VISIONNEUSE LIGHTBOX PLEIN ÉCRAN (POUR TOUTES LES ILLUSTRATIONS)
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
            <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/15 bg-[#040d1a]">
              <span
                style={{ backgroundColor: '#006837', color: '#ffffff' }}
                className="rounded-full px-3 py-1 text-[11px] font-bold truncate"
              >
                Illustration grand format • Photo {lightboxIndex + 1} sur {lightboxPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#ffffff' }}
                className="shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold hover:bg-rose-600 transition-colors cursor-pointer"
              >
                Fermer <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 bg-black/75 flex items-center justify-center p-2 sm:p-3 overflow-hidden">
              <img
                src={lightboxPhotos[lightboxIndex].src}
                alt={lightboxPhotos[lightboxIndex].caption}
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
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg border border-white/30 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Photo suivante"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length)}
                    style={{ backgroundColor: 'rgba(0, 104, 55, 0.9)', color: '#ffffff' }}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg border border-white/30 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="shrink-0 px-4 py-3 bg-[#071426] border-t border-white/15 max-h-[20dvh] overflow-y-auto">
              <p style={{ color: '#ffffff' }} className="text-xs sm:text-sm font-bold leading-snug">
                {lightboxPhotos[lightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
