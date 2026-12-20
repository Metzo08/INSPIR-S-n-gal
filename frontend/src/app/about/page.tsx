'use client';

import React from 'react';
import Link from 'next/link';
import { MEMBRES_ACTIFS, PARTENAIRES, ALLIES } from '@/lib/organizations';
import OfficialVideoCard from '@/components/OfficialVideoCard';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      <section className="border-b border-slate-200/80 dark:border-slate-800 py-14 lg:py-20 bg-white dark:bg-[#081528]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
                Présentation et gouvernance d&apos;INSP!R Sénégal
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Qui sommes-nous ?
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>INSP!R Sénégal</strong> est la plateforme nationale du réseau international pour le droit à la protection sociale (<a href="https://www.inspir.global/fr" target="_blank" rel="noopener noreferrer" className="text-[#2b99d6] underline">INSP!R International</a>). Elle réunit syndicats, mutuelles de santé, organisations d&apos;appui au développement, mouvements de jeunesse, d&apos;aînés, de femmes et d&apos;organisations de personnes handicapées autour d&apos;un objectif commun : faire de la protection sociale un droit humain effectif pour chaque résident au Sénégal.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-2xl font-extrabold text-[#006837]">{MEMBRES_ACTIFS.length}</div>
                  <div className="text-xs text-slate-500">Membres actifs</div>
                </div>
                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-2xl font-extrabold text-[#2b99d6]">{ALLIES.length}</div>
                  <div className="text-xs text-slate-500">Alliés thématiques</div>
                </div>
                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-2xl font-extrabold text-[#006837]">{PARTENAIRES.length}</div>
                  <div className="text-xs text-slate-500">Partenaires internationaux</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="/bulletins/b3_14.jpg"
                alt="Membres et points focaux d'INSP!R Sénégal"
                className="w-full h-80 object-cover rounded-3xl border border-slate-200 dark:border-[#243f66] shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-10">
          <div>
            <span className="text-xs sm:text-sm font-semibold text-[#006837] dark:text-emerald-400">
              Voix et leadership du réseau
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Coordination nationale d&apos;INSP!R Sénégal
            </h2>
          </div>

          {/* Vidéo officielle de la Coordinatrice nationale */}
          <OfficialVideoCard />

          <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600 dark:text-slate-200 shadow-2xs">
            <div>
              <div className="text-xs font-semibold text-[#006837] mb-1">Adresse physique</div>
              <p>Quartier Carrière Thiès, avenue Abdou Aziz Sy Dabakh, rue 1, villa n°59, B.P. 3055, Thiès (Sénégal)</p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#2b99d6] mb-1">Téléphone</div>
              <p>(+221) 77 554 56 80 (Coordination — Anna Gueye)</p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#006837] mb-1">Réseau international</div>
              <a href="https://www.inspir.global/fr" target="_blank" rel="noopener noreferrer" className="text-[#2b99d6] hover:underline font-medium">
                www.inspir.global/fr
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/partenaires"
              className="keep-white-text inline-flex items-center rounded-full bg-[#006837] text-white font-semibold px-6 py-3 text-sm"
            >
              Voir tous nos partenaires et alliés →
            </Link>
            <Link
              href="/mot-du-president"
              className="inline-flex items-center rounded-full bg-white dark:bg-[#10223b] border border-slate-200 dark:border-[#244169] text-slate-800 dark:text-white font-semibold px-6 py-3 text-sm"
            >
              Voir le mot du président et l&apos;équipe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
