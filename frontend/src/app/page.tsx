'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ALLIES,
  MEMBRES_ACTIFS,
  PARTENAIRES,
} from '@/lib/organizations';
import {
  PRESIDENT_DATA,
  ACTIVITIES_ARTICLES,
  THEMATIC_GROUPS,
  BULLETINS_LIST,
  FOUR_STRATEGIC_MISSIONS,
} from '@/lib/bulletinsData';
import OfficialVideoCard from '@/components/OfficialVideoCard';
import LivePetitionBanner from '@/components/LivePetitionBanner';

export default function HomePage() {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const featuredArticles = ACTIVITIES_ARTICLES.slice(0, 3);
  const activeArticle = ACTIVITIES_ARTICLES.find((a) => a.id === selectedArticleId) || null;

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col transition-colors">
      {/* ================= 1. HERO IMMERSIF AVEC IMAGE DE FOND ("EFFET WAOUH") ================= */}
      <section className="keep-white-text relative min-h-[540px] sm:min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden">
        {/* Image de fond plein écran avec léger zoom fluide */}
        <div className="absolute inset-0 z-0">
          <img
            src="/bulletins/b12_47.jpg"
            alt="Mobilisation nationale du réseau INSP!R Sénégal"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          />
          {/* Voile dégradé profond inspiré des couleurs du logo (#006837 et #2b99d6) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#031f12]/95 via-[#052e1b]/88 to-[#072235]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03180e] via-transparent to-black/30" />
        </div>

        {/* Contenu principal du Hero */}
        <div className="relative z-10 mx-auto max-w-[1360px] w-full px-4 sm:px-8 py-12 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Colonne gauche : Message fort & Actions */}
            <div className="lg:col-span-8 space-y-5 sm:space-y-7">
              <div className="inline-flex items-center rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white/95">
                Réseau international pour le droit à la protection sociale • Sénégal
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[60px] font-black tracking-tight text-white leading-[1.12]">
                La protection sociale n&apos;est pas un privilège,{' '}
                <span className="text-[#5eead4]">
                  c&apos;est un droit humain
                </span>
                <span className="text-[#38b6ff]"> !</span>
              </h1>

              <p className="text-sm sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl font-normal">
                INSP!R Sénégal rassemble <strong>25 membres</strong> (13 membres actifs et 12 alliés) et interagit avec l&apos;ensemble des acteurs concernés — institutions publiques, collectivités, partenaires techniques et réseaux internationaux — pour bâtir une protection sociale universelle, solidaire et durable au Sénégal.
              </p>

              {/* Boutons d'action épurés adaptés mobile */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 sm:pt-3">
                <Link
                  href="/partenaires"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#006837] hover:bg-[#007f43] text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base shadow-xl shadow-black/25 border border-white/15 transition-all hover:-translate-y-0.5 text-center"
                >
                  <span>Découvrir nos membres, alliés et partenaires</span>
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base border border-white/30 transition-all hover:-translate-y-0.5 text-center"
                >
                  <span>Explorer la carte interactive</span>
                </Link>
              </div>
            </div>

            {/* Colonne droite : Carte de verre (Glassmorphism) d'impact */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 sm:p-8 shadow-2xl space-y-4 sm:space-y-6">
                <div className="border-b border-white/15 pb-3 sm:pb-4">
                  <span className="text-xs font-medium text-[#5eead4]">
                    Horizon stratégique 2027-2031
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
                    Ensemble pour une protection sociale pour tous
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="rounded-xl sm:rounded-2xl bg-black/25 border border-white/10 p-3 sm:p-4">
                    <div className="text-2xl sm:text-3xl font-black text-white">25</div>
                    <div className="text-[11px] sm:text-xs text-white/80 mt-1">Membres au total</div>
                  </div>
                  <div className="rounded-xl sm:rounded-2xl bg-black/25 border border-white/10 p-3 sm:p-4">
                    <div className="text-2xl sm:text-3xl font-black text-[#5eead4]">13</div>
                    <div className="text-[11px] sm:text-xs text-white/80 mt-1">Membres actifs</div>
                  </div>
                  <div className="rounded-xl sm:rounded-2xl bg-black/25 border border-white/10 p-3 sm:p-4">
                    <div className="text-2xl sm:text-3xl font-black text-[#38b6ff]">12</div>
                    <div className="text-[11px] sm:text-xs text-white/80 mt-1">Alliés stratégiques</div>
                  </div>
                  <div className="rounded-xl sm:rounded-2xl bg-black/25 border border-white/10 p-3 sm:p-4">
                    <div className="text-2xl sm:text-3xl font-black text-white">5</div>
                    <div className="text-[11px] sm:text-xs text-white/80 mt-1">Groupes de plaidoyer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 1B. PÉTITION CITOYENNE EN DIRECT (PostgreSQL) ================= */}
      <LivePetitionBanner />

      {/* ================= 1C. NOS 4 MISSIONS ET OBJECTIFS ESSENTIELS ================= */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#081528] border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-300 text-xs font-bold px-3.5 py-1">
                Nos domaines d&apos;intervention • Réseau de 25 membres (13 actifs &amp; 12 alliés)
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Missions et objectifs essentiels d&apos;INSP!R Sénégal
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                INSP!R Sénégal interagit avec l&apos;ensemble des acteurs concernés autour de quatre missions prioritaires et de cinq groupes de plaidoyer.
              </p>
            </div>
            <Link
              href="/plaidoyers"
              className="inline-flex items-center gap-2 rounded-full bg-[#006837] hover:bg-[#00542c] text-white font-semibold px-5 py-2.5 text-xs sm:text-sm shadow-xs self-start md:self-auto"
            >
              Voir les 5 groupes de plaidoyer →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {FOUR_STRATEGIC_MISSIONS.map((m) => (
              <div
                key={m.number}
                className="rounded-2xl bg-[#f8fafc] dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between space-y-4 hover:border-[#006837]/50 transition-colors"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#006837] text-white text-xs font-black">
                    M{m.number}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {m.mission}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-200">
                  {m.objectives.slice(0, 2).map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#006837] dark:text-emerald-400 font-bold">✓</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. LE MOT DU PRÉSIDENT (Design éditorial épuré) ================= */}
      <section className="py-12 sm:py-20 bg-[#f8fafc] dark:bg-[#06101e]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="rounded-2xl sm:rounded-[32px] bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-10 lg:p-14 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Portrait */}
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative">
                  <div className="w-48 h-60 sm:w-60 sm:h-72 rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-[#f4f7f9] dark:border-slate-800 shadow-lg">
                    <img
                      src={PRESIDENT_DATA.portrait}
                      alt={PRESIDENT_DATA.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="keep-white-text -mt-4 mx-auto w-max rounded-full bg-[#006837] text-white px-4 py-1 text-xs font-semibold shadow-md relative z-10">
                    Président d&apos;INSP!R Sénégal
                  </div>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-3">
                  Moustapha Mbengue
                </h3>
              </div>

              {/* Extrait éditorial */}
              <div className="lg:col-span-8 space-y-5 sm:space-y-6">
                <div className="text-xs sm:text-sm font-semibold text-[#2b99d6]">
                  Vision et engagement citoyen
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  « La protection sociale n&apos;est pas un privilège, c&apos;est un droit humain ! »
                </h2>

                <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  {PRESIDENT_DATA.editorialBulletin4[1]}
                </p>

                <blockquote className="font-editorial rounded-2xl bg-[#f8fafc] dark:bg-[#071222] border-l-4 border-[#006837] p-4 sm:p-6 text-base sm:text-lg text-slate-700 dark:text-slate-200 italic leading-relaxed">
                  {PRESIDENT_DATA.quoteTransitionJuste}
                </blockquote>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <Link
                    href="/mot-du-president"
                    className="keep-white-text inline-flex items-center justify-center gap-2 rounded-full bg-[#006837] hover:bg-[#00542c] text-white font-semibold px-6 py-3.5 text-sm transition-colors text-center"
                  >
                    <span>Lire l&apos;éditorial complet et les tribunes</span>
                    <span aria-hidden>→</span>
                  </Link>
                  <Link
                    href="/mot-du-president#equipe"
                    className="inline-flex items-center justify-center rounded-full bg-[#f4f7f9] dark:bg-[#10223b] hover:bg-slate-200/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-6 py-3.5 text-sm transition-colors text-center"
                  >
                    Découvrir l&apos;équipe nationale
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2bis. PAROLE À LA COORDINATION NATIONALE (VIDÉO OFFICIELLE ANNA GUEYE) ================= */}
      <section className="py-8 sm:py-12 bg-[#f4f7f9] dark:bg-[#06101e] -mt-6 sm:-mt-10 mb-2 sm:mb-4">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <OfficialVideoCard />
        </div>
      </section>

      {/* ================= 3. ACTUALITÉS RÉCENTES (3 Cartes modernes sans surcharge d'icônes) ================= */}
      <section className="py-24 bg-white dark:bg-[#081528] border-y border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
                Dynamique de terrain
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                Dernières actualités du réseau
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
                Retrouvez les actions récentes menées par nos membres actifs, nos alliés et les 14 cellules de veille citoyenne.
              </p>
            </div>
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f7f9] dark:bg-[#10223b] hover:bg-[#006837] hover:text-white border border-slate-200 dark:border-slate-700 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-white transition-colors self-start md:self-auto"
            >
              <span>Voir toutes les actualités ({ACTIVITIES_ARTICLES.length})</span>
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticleId(article.id)}
                className="group cursor-pointer rounded-3xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/80 dark:border-slate-800 hover:border-[#006837]/40 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-60 overflow-hidden bg-slate-200">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/65 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                    <span
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                      className="rounded-full bg-[#006837] text-white text-xs font-bold px-3.5 py-1 shadow-md border border-white/25"
                    >
                      {article.category}
                    </span>
                    <span
                      style={{ backgroundColor: '#0b2545', color: '#ffffff' }}
                      className="rounded-full bg-[#0b2545] text-white text-xs font-bold px-3.5 py-1 shadow-md border border-white/25"
                    >
                      {article.bulletinSource}
                    </span>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between bg-white dark:bg-[#0b192c]">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="font-semibold text-[#006837] dark:text-emerald-400">
                        {article.dateLabel}
                      </span>{' '}
                      • {article.location}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#006837] transition-colors line-clamp-2 mb-3 leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#006837] dark:text-emerald-400">
                      Lire le compte-rendu →
                    </span>
                    <span className="text-slate-400">{article.bulletinSource}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. AXES DE PLAIDOYER & PUBLICATIONS ================= */}
      <section className="py-24 bg-[#f4f7f9] dark:bg-[#06101e]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Gauche : Les 5 groupes thématiques */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
                  Organisation du plaidoyer
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Les 5 groupes thématiques du réseau
                </h2>
              </div>

              <div className="space-y-3.5">
                {THEMATIC_GROUPS.map((group) => (
                  <div
                    key={group.number}
                    className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#006837]/40 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="keep-white-text w-6 h-6 rounded-full bg-[#006837] text-white text-xs font-bold flex items-center justify-center">
                          {group.number}
                        </span>
                        <span className="text-xs font-semibold text-[#2b99d6]">
                          {group.shortTitle}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{group.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{group.description}</p>
                    </div>
                    <Link
                      href="/plaidoyers"
                      className="shrink-0 inline-flex items-center rounded-full bg-[#f4f7f9] dark:bg-[#10223b] hover:bg-[#006837] hover:text-white px-4 py-2 text-xs font-semibold text-[#006837] dark:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-colors"
                    >
                      Consulter →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Droite : Les 2 bulletins d'information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs sm:text-sm font-semibold text-[#2b99d6]">
                  Kiosque documentaire
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Bulletins d&apos;information
                </h2>
              </div>

              <div className="space-y-4">
                {BULLETINS_LIST.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col sm:flex-row gap-5 items-center"
                  >
                    <img
                      src={b.coverImage}
                      alt={b.title}
                      className="w-24 h-32 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="space-y-2.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-300 text-xs font-semibold px-3 py-0.5">
                          {b.number} • {b.period}
                        </span>
                        <span className="text-xs text-slate-500">{b.pages} pages</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {b.title}
                      </h3>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <a
                          href={b.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="keep-white-text inline-flex items-center rounded-full bg-[#006837] hover:bg-[#00542c] text-white font-semibold px-4 py-2 text-xs transition-colors"
                        >
                          Ouvrir le bulletin
                        </a>
                        <Link
                          href="/publications"
                          className="inline-flex items-center rounded-full bg-[#f4f7f9] dark:bg-[#10223b] text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 text-xs border border-slate-200 dark:border-slate-700"
                        >
                          Sommaire
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bandeau d'invitation vers Partenaires et Carte interactive */}
          <div className="keep-white-text rounded-2xl sm:rounded-[32px] bg-gradient-to-r from-[#006837] via-[#057a44] to-[#2b99d6] p-5 sm:p-10 lg:p-12 text-white shadow-md flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="space-y-2 max-w-2xl text-center lg:text-left">
              <div className="text-xs sm:text-sm font-medium text-white/85">
                Cartographie et annuaire du réseau
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold text-white">
                Explorez nos 25 membres, nos partenaires et la carte interactive d&apos;INSP!R Sénégal
              </h3>
              <p className="text-xs sm:text-base text-white/90">
                Découvrez les 13 membres actifs, les 12 alliés, les partenaires (dont l&apos;Union européenne et la SEN-CSU), nos réseaux internationaux et les pages dédiées des Cellules de veille citoyenne (CVC).
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <Link
                href="/partenaires"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#006837] hover:bg-slate-50 font-bold px-6 py-3.5 text-sm shadow-sm transition-colors text-center"
              >
                Voir les membres, alliés &amp; partenaires →
              </Link>
              <Link
                href="/carte"
                className="inline-flex items-center justify-center rounded-full bg-slate-950/25 hover:bg-slate-950/35 border border-white/30 text-white font-bold px-6 py-3.5 text-sm transition-colors text-center"
              >
                Ouvrir la carte interactive
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fenêtre de lecture d'un article */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
          onClick={() => setSelectedArticleId(null)}
        >
          <div
            className="bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#243f66] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[86dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-300 text-xs font-semibold px-3.5 py-1">
                {activeArticle.category} • {activeArticle.bulletinSource}
              </span>
              <button
                onClick={() => setSelectedArticleId(null)}
                className="rounded-full bg-slate-100 dark:bg-[#122642] hover:bg-slate-200 text-slate-700 dark:text-slate-200 px-3.5 py-1.5 text-xs font-semibold"
              >
                Fermer ✕
              </button>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {activeArticle.title}
            </h2>

            <div className="text-xs text-slate-500 dark:text-slate-300">
              {activeArticle.dateLabel} • {activeArticle.location}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(activeArticle.gallery || [activeArticle.image]).map((imgUrl, i) => (
                <img
                  key={i}
                  src={imgUrl}
                  alt={`${activeArticle.title} - photo ${i + 1}`}
                  className="w-full h-52 object-cover rounded-xl border border-slate-200 dark:border-[#203859]"
                />
              ))}
            </div>

            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
