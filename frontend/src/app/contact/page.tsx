'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>(
    "Demande d'adhésion ou de partenariat"
  );
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* HERO AVEC IMAGE DE FOND IMMERSIVE (EFFET WOW) */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-8 pt-10">
        <div className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[390px] flex flex-col justify-between">
          <div className="absolute inset-0">
            <img
              src="/bulletins/b3_14.jpg"
              alt="Coordination nationale d'INSP!R Sénégal à Thiès"
              className="w-full h-full object-cover object-center scale-105"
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
                  Coordination nationale d&apos;INSP!R Sénégal
                </span>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(11, 37, 69, 0.85)',
                    color: '#7dd3fc',
                  }}
                >
                  Siège du GRAIM • Thiès & 14 régions
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white leading-[1.15]">
                Nous contacter et rejoindre la dynamique du réseau
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Contactez le secrétariat exécutif national d&apos;INSP!R Sénégal à Thiès, nos 5 groupes de plaidoyer ou l&apos;une de nos Cellules de veille citoyenne régionales.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold">
                <span
                  className="px-4 py-2 rounded-full border border-white/20"
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.72)',
                    color: '#ffffff',
                  }}
                >
                  Tél. : (+221) 77 554 56 80
                </span>
                <a
                  href="https://wa.me/221775545680"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full transition-colors"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  WhatsApp écrit (accessible sourds &amp; malentendants) ↗
                </a>
                <a
                  href="https://www.inspir.global/fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full transition-colors"
                  style={{ backgroundColor: '#2b99d6', color: '#ffffff' }}
                >
                  INSP!R International (www.inspir.global/fr) ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: '/bulletins/b3_14.jpg',
                    title: "Coordination nationale d'INSP!R Sénégal",
                    subtitle: 'Siège du GRAIM • Thiès',
                  })
                }
                className="col-span-2 group relative h-44 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl cursor-pointer text-left"
              >
                <img
                  src="/bulletins/b3_14.jpg"
                  alt="Coordination nationale au GRAIM"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white font-bold">
                  <span>Siège de coordination nationale • Thiès</span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px]"
                    style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  >
                    Agrandir
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: '/bulletins/b7_30.jpg',
                    title: 'Comité technique national',
                    subtitle: 'Points focaux des organisations membres',
                  })
                }
                className="group relative h-28 rounded-2xl overflow-hidden border border-white/20 shadow-lg cursor-pointer text-left"
              >
                <img
                  src="/bulletins/b7_30.jpg"
                  alt="Comité technique"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-bold text-white leading-tight">
                  Comité technique national
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: '/bulletins/b10_44.png',
                    title: 'Concertation des membres et alliés',
                    subtitle: 'Réseau multi-acteurs INSP!R Sénégal',
                  })
                }
                className="group relative h-28 rounded-2xl overflow-hidden border border-white/20 shadow-lg cursor-pointer text-left"
              >
                <img
                  src="/bulletins/b10_44.png"
                  alt="Concertation réseau"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-bold text-white leading-tight">
                  Synergie des 25 membres
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Coordinates */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Coordonnées officielles
                </h2>

                <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300">
                  <div>
                    <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400 mb-1">
                      Siège de coordination nationale
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      INSP!R Sénégal (hébergé au GRAIM)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Quartier Carrière Thiès, avenue Abdou Aziz Sy Dabakh, rue 1, villa n°59, B.P. 3055, Thiès (Sénégal)
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#2b99d6] mb-1">
                      Téléphone
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      (+221) 77 554 56 80
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400 mb-1">
                      Réseau international INSP!R
                    </div>
                    <a
                      href="https://www.inspir.global/fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2b99d6] hover:underline"
                    >
                      https://www.inspir.global/fr ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 sm:p-8 shadow-xs">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                  Envoyer un message à la coordination nationale
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
                  Pour toute demande de partenariat, de validation de logo officiel, de presse ou de liaison avec un groupe thématique.
                </p>

                {submitted ? (
                  <div className="rounded-2xl bg-[#006837]/10 border border-[#006837]/30 p-6 text-center space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Votre message a bien été envoyé
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      L&apos;équipe de coordination d&apos;INSP!R Sénégal vous répondra dans les meilleurs délais.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Nom et prénom *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Votre nom complet"
                          className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Organisation ou structure
                        </label>
                        <input
                          type="text"
                          placeholder="Nom de votre structure"
                          className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Adresse courriel *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="contact@exemple.sn"
                          className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Objet *
                        </label>
                        <select
                          value={selectedSubject}
                          onChange={(e) => setSelectedSubject(e.target.value)}
                          className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                        >
                          <option>
                            Demande d&apos;adhésion ou de partenariat
                          </option>
                          <option>
                            Transmission ou validation d&apos;un logo officiel d&apos;allié
                          </option>
                          <option>
                            Question à un groupe thématique ou une cellule régionale
                          </option>
                          <option>
                            Presse, médias et bulletins d&apos;information
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Votre message..."
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center rounded-full font-semibold px-7 py-3 text-sm transition-colors cursor-pointer"
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                    >
                      Envoyer le message →
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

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
                {lightbox.subtitle || 'Illustration • INSP!R Sénégal'}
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
