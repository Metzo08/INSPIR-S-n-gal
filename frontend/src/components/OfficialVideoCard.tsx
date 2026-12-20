'use client';

import React, { useState } from 'react';
import { Play, ExternalLink, CheckCircle2, ShieldCheck } from 'lucide-react';

function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface OfficialVideoCardProps {
  variant?: 'featured' | 'compact' | 'split';
  className?: string;
}

export default function OfficialVideoCard({
  variant = 'featured',
  className = '',
}: OfficialVideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = 'bzb3xLgFXV4';
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  if (variant === 'compact') {
    return (
      <div className={`rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-4 sm:p-5 shadow-sm space-y-3 ${className}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
            <YouTubeIcon className="w-3.5 h-3.5" />
            Vidéo officielle
          </span>
          <a
            href="https://www.youtube.com/@INSPIR-Senegal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            @INSPIR-Senegal <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-[#1f3658]">
          {isPlaying ? (
            <iframe
              src={embedUrl}
              title="Anna GUEYE Coordinatrice du réseau INSP!R Sénégal"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="relative w-full h-full group block cursor-pointer text-left"
              aria-label="Lire la vidéo d'Anna GUEYE"
            >
              <img
                src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                alt="Anna GUEYE Coordinatrice du réseau INSP!R Sénégal"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 ml-0.5 fill-white" />
                </span>
              </div>
            </button>
          )}
        </div>

        <div>
          <h4 className="text-sm font-black text-slate-900 dark:text-white">
            Anna GUEYE, Coordonnatrice du réseau
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Présentation officielle des missions et du plaidoyer national.
          </p>
        </div>
      </div>
    );
  }

  // Variant "featured" (par défaut, grand format d'impact)
  return (
    <div className={`rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-white to-[#f4f7f9] dark:from-[#0b192c] dark:to-[#06101e] border border-slate-200/90 dark:border-[#1d3354] p-4 sm:p-8 lg:p-10 shadow-xl overflow-hidden ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Colonne Gauche : Lecteur Vidéo Responsive 16:9 */}
        <div className="lg:col-span-7">
          <div className="relative aspect-video rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950 border-2 border-slate-200/80 dark:border-[#1f3658] shadow-2xl">
            {isPlaying ? (
              <iframe
                src={embedUrl}
                title="Anna GUEYE Coordinatrice du réseau INSP!R Sénégal"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="relative w-full h-full group block cursor-pointer text-left focus:outline-none"
                aria-label="Lancer la vidéo officielle d'Anna GUEYE"
              >
                <img
                  src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                  alt="Anna GUEYE Coordinatrice du réseau INSP!R Sénégal"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 group-hover:from-black/60 group-hover:via-black/20 transition-all duration-300" />
                
                {/* Pastille Haute */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2">
                  <span className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-black bg-red-600 text-white flex items-center gap-1.5 shadow-md">
                    <YouTubeIcon className="w-3.5 h-3.5" />
                    Vidéo officielle
                  </span>
                  <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-bold bg-black/60 text-white backdrop-blur-md border border-white/20">
                    Chaîne YouTube @INSPIR-Senegal
                  </span>
                </div>

                {/* Bouton Play central animé */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <span className="absolute -inset-3 rounded-full bg-red-600/30 animate-ping" />
                    <span className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1 fill-white" />
                    </span>
                  </div>
                </div>

                {/* Légende basse */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                  <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 mb-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Entretien de la Coordination nationale
                  </div>
                  <div className="text-xs sm:text-base font-black truncate">
                    Anna GUEYE • Coordinatrice du réseau INSP!R Sénégal
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Colonne Droite : Contenu éditorial & Mise en valeur */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-[#006837]/10 text-[#006837] dark:text-emerald-400 border border-[#006837]/25">
              Parole à la Coordination nationale
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
              « Mobiliser les acteurs pour le droit universel à la protection sociale »
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Dans cette intervention officielle, <strong>Mme Anna GUEYE</strong>, Coordonnatrice nationale d&apos;INSP!R Sénégal, présente les orientations stratégiques du réseau, le travail de fédération des 21 organisations membres et l&apos;impact des 14 cellules régionales de veille citoyenne.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {[
              {
                title: 'Coordination opérationnelle',
                desc: "Pilotage de la coordination nationale d'INSP!R Sénégal en lien avec les organisations membres et alliées.",
              },
              {
                title: 'Animation des 14 CVC régionales',
                desc: 'Suivi de proximité de la Couverture Maladie et des droits sociaux des populations.',
              },
              {
                title: 'Plaidoyer législatif et citoyen',
                desc: 'Contribution active aux concertations sur la Loi d’Orientation de Protection Sociale.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl bg-white/80 dark:bg-[#071324] border border-slate-200/80 dark:border-[#172d4c] p-3 text-xs"
              >
                <div className="w-6 h-6 rounded-lg bg-[#006837]/15 text-[#006837] dark:text-emerald-300 flex items-center justify-center font-black shrink-0 mt-0.5">
                  0{i + 1}
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
            <a
              href="https://youtu.be/bzb3xLgFXV4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 text-xs transition-colors shadow-sm"
            >
              <YouTubeIcon className="w-4 h-4" />
              <span>Ouvrir sur YouTube</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a
              href="https://www.youtube.com/@INSPIR-Senegal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-[#1d3354] hover:bg-slate-50 text-slate-700 dark:text-slate-200 font-bold px-4 py-3 text-xs transition-colors"
            >
              <span>Chaîne @INSPIR-Senegal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
