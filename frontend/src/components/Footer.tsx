'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#050d1a] border-t border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
      {/* Fine ligne de marque aux couleurs du logo INSP!R Sénégal */}
      <div className="h-1 w-full bg-gradient-to-r from-[#006837] via-[#058247] to-[#2b99d6]" />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Identité INSP!R Sénégal */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="keep-white-text px-3 py-1.5 rounded-xl bg-[#006837] flex items-center justify-center shadow-2xs">
                <span className="text-lg font-black tracking-tight text-white">
                  INSP<span className="text-[#38b6ff]">!</span>R
                </span>
              </div>
              <span className="text-2xl font-black tracking-tight text-[#006837] dark:text-white">
                INSP<span className="text-[#2b99d6]">!</span>R{' '}
                <span className="text-[#2b99d6] font-extrabold">Sénégal</span>
              </span>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
              Réseau national pour le droit à la protection sociale au Sénégal. Plateforme multi-acteurs regroupant 25 membres (13 membres actifs et 12 alliés) et interagissant avec l&apos;ensemble des acteurs concernés, institutions publiques, partenaires et réseaux internationaux.
            </p>

            <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#0b192c] border-l-4 border-[#006837] px-4 py-3 text-xs text-[#006837] dark:text-emerald-300 font-semibold italic max-w-md">
              « La protection sociale n&apos;est pas un privilège, c&apos;est un droit humain ! »
            </div>
          </div>

          {/* Col 2: Rubriques */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#006837] dark:text-emerald-400">
              Rubriques de la plateforme
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-[#006837] transition-colors">Accueil</Link></li>
              <li><Link href="/mot-du-president" className="hover:text-[#006837] transition-colors">Mot du président</Link></li>
              <li><Link href="/actualites" className="hover:text-[#006837] transition-colors">Actualités</Link></li>
              <li><Link href="/publications" className="hover:text-[#006837] transition-colors">Publications &amp; archives</Link></li>
              <li><Link href="/mediatheque" className="hover:text-[#006837] transition-colors">Médiathèque</Link></li>
              <li><Link href="/plaidoyers" className="hover:text-[#006837] transition-colors">Plaidoyer &amp; missions</Link></li>
              <li><Link href="/carte" className="hover:text-[#006837] transition-colors">Carte &amp; CVC</Link></li>
              <li><Link href="/mobilisation" className="hover:text-[#006837] transition-colors">Mobilisation</Link></li>
              <li><Link href="/partenaires" className="hover:text-[#006837] transition-colors">Membres, alliés &amp; partenaires</Link></li>
              <li><Link href="/synergies" className="hover:text-[#006837] font-semibold transition-colors">Synergie inter-organisations</Link></li>
              <li><Link href="/employabilite-jeunes" className="hover:text-[#006837] font-semibold transition-colors">Employabilité des jeunes</Link></li>
              <li><Link href="/economie-sociale-solidaire" className="hover:text-[#006837] font-semibold transition-colors">Économie sociale &amp; solidaire (ESS)</Link></li>
              <li><Link href="/cadre-juridique-protection-sociale" className="hover:text-[#006837] font-semibold transition-colors">Cadre juridique de la protection sociale</Link></li>
              <li><Link href="/forum" className="hover:text-[#006837] font-semibold transition-colors">Forum de la protection sociale</Link></li>
              <li><Link href="/recherche" className="hover:text-[#006837] transition-colors">Recherche</Link></li>
              <li><Link href="/accessibilite" className="hover:text-[#006837] font-semibold transition-colors">Accessibilité &amp; inclusion</Link></li>
            </ul>
          </div>

          {/* Col 3: Coordonnées d'INSP!R Sénégal */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-[#2b99d6]">
              Coordination nationale
            </h3>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <p>
                <strong className="text-slate-900 dark:text-white">Adresse :</strong> Quartier Carrière Thiès, avenue Abdou Aziz Sy Dabakh, rue 1, villa n°59, B.P. 3055, Thiès (Sénégal)
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Téléphone (Coordination, Anna Gueye) :</strong> (+221) 77 554 56 80{' '}
                <a
                  href="https://wa.me/221775545680"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#006837] dark:text-emerald-400 font-semibold hover:underline ml-1"
                >
                  (WhatsApp écrit accessible)
                </a>
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Réseau international :</strong>{' '}
                <a href="https://www.inspir.global/fr" target="_blank" rel="noopener noreferrer" className="text-[#2b99d6] hover:underline font-medium">
                  www.inspir.global/fr
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()}{' '}
              <strong className="text-slate-800 dark:text-white">INSP!R Sénégal</strong>, Tous droits réservés
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 text-center">
              <Link href="/partenaires" className="hover:text-[#006837]">
                Annuaire des 25 membres &amp; partenaires
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-[#006837]">
                Nous contacter
              </Link>
              <span>•</span>
              <Link href="/accessibilite" className="hover:text-[#006837] font-semibold">
                Déclaration d&apos;accessibilité
              </Link>
              <span>•</span>
              <Link href="/admin" className="hover:text-[#006837]">
                Administration
              </Link>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 text-center sm:text-left">
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Plateforme développée par{' '}
              <a
                href="http://www.senecarte.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006837] dark:text-emerald-400 font-extrabold hover:underline"
              >
                Sen-E-Carte
              </a>
            </span>
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Contact développeur :{' '}
              <a
                href="tel:+221776026783"
                className="font-extrabold text-[#2b99d6] hover:underline"
              >
                77 602 67 83
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
