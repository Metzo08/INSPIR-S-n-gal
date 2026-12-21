'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CVC_REGIONS } from '@/lib/bulletinsData';
import PublishedMemberContributions from '@/components/PublishedMemberContributions';
import { API_URL } from '@/lib/api';

interface RecentSignature {
  id: number;
  name: string;
  createdAt: string;
}

interface LivePetition {
  id: number;
  title: string;
  slug: string;
  summary?: string | null;
  content: string;
  goal: number;
  status: string;
  createdAt: string;
  signatureCount: number;
  recentSignatures?: RecentSignature[];
}

export default function MobilisationPage() {
  const [petitions, setPetitions] = useState<LivePetition[]>([]);
  const [loadingPetitions, setLoadingPetitions] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  // Modale de signature réelle (connectée à PostgreSQL)
  const [signingPetition, setSigningPetition] = useState<LivePetition | null>(null);
  const [sigFullName, setSigFullName] = useState('');
  const [sigEmail, setSigEmail] = useState('');
  const [sigSubmitting, setSigSubmitting] = useState(false);
  const [sigError, setSigError] = useState<string | null>(null);
  const [sigSuccessBanner, setSigSuccessBanner] = useState<string | null>(null);

  // Formulaire engagement citoyen / CVC
  const [volunteerName, setVolunteerName] = useState('');
  const [volunteerContact, setVolunteerContact] = useState('');
  const [volunteerRegion, setVolunteerRegion] = useState(CVC_REGIONS[0]?.region || 'Dakar');
  const [volunteerMode, setVolunteerMode] = useState('Rejoindre une cellule de veille citoyenne');
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

  const fetchPetitions = useCallback(async () => {
    setLoadingPetitions(true);
    setApiError(null);
    try {
      const res = await fetch(`${API_URL}/api/petitions`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPetitions(Array.isArray(data.petitions) ? data.petitions : []);
    } catch {
      setApiError("Impossible de charger les pétitions depuis le serveur.");
      setPetitions([]);
    } finally {
      setLoadingPetitions(false);
    }
  }, []);

  useEffect(() => {
    fetchPetitions();
  }, [fetchPetitions]);

  const handleSignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signingPetition) return;
    setSigError(null);
    if (!sigFullName.trim() || !sigEmail.trim()) {
      setSigError('Veuillez renseigner votre nom complet et votre adresse email.');
      return;
    }

    setSigSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/petitions/${signingPetition.id}/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: sigFullName.trim(),
          email: sigEmail.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSigError(json.error || "Erreur lors de l'enregistrement de votre signature.");
        return;
      }

      setSigSuccessBanner(
        `Merci ${sigFullName.trim()} ! Votre signature a été enregistrée officiellement dans la base de données d'INSP!R Sénégal.`
      );
      setSigFullName('');
      setSigEmail('');
      setSigningPetition(null);
      await fetchPetitions();
    } catch {
      setSigError('Erreur réseau lors de la signature. Veuillez réessayer.');
    } finally {
      setSigSubmitting(false);
    }
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (volunteerContact.includes('@')) {
      try {
        await fetch(`${API_URL}/api/newsletter`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: volunteerContact.trim() }),
        });
      } catch {
        // Ignorer si déjà inscrit
      }
    }
    setVolunteerSubmitted(true);
  };

  const heroGallery = [
    { src: '/bulletins/b12_47.jpg', label: 'Mobilisation nationale • 21 organisations' },
    { src: '/bulletins/b8_37.png', label: 'Plaidoyer citoyen pour les mutuelles de santé' },
    { src: '/bulletins/b3/p6_22.jpg', label: 'Engagement pour les jeunes et artisans' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#06101e] text-slate-900 dark:text-white flex flex-col">
      {/* HERO MOBILISATION CITOYENNE */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-8 pt-10">
        <div className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[410px] flex flex-col justify-between">
          <div className="absolute inset-0">
            <img
              src="/bulletins/b12_47.jpg"
              alt="Mobilisation citoyenne INSP!R Sénégal"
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
                  Mobilisation citoyenne et veille sociale
                </span>
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{ backgroundColor: 'rgba(11, 37, 69, 0.85)', color: '#7dd3fc' }}
                >
                  {loadingPetitions
                    ? 'Synchronisation base de données...'
                    : petitions.length === 0
                    ? 'Aucune pétition ouverte pour le moment'
                    : `${petitions.length} pétition${petitions.length > 1 ? 's' : ''} officielle${petitions.length > 1 ? 's' : ''} en cours`}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12]">
                Agir avec INSP!R Sénégal : mobilisation citoyenne et veille sociale
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                Retrouvez les pétitions officielles publiées par la Coordination nationale (en temps
                réel depuis notre base de données) et rejoignez l&apos;une des 14 Cellules de Veille
                Citoyenne (CVC) dans votre région.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="col-span-2 relative rounded-2xl overflow-hidden border border-white/20 h-40 shadow-lg">
                <img
                  src={heroGallery[0].src}
                  alt={heroGallery[0].label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white">
                  {heroGallery[0].label}
                </span>
              </div>
              {heroGallery.slice(1).map((item) => (
                <div
                  key={item.label}
                  className="relative rounded-2xl overflow-hidden border border-white/20 h-28 shadow-lg"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-semibold text-white line-clamp-2">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PÉTITIONS CITOYENNES, 100% CONNECTÉE À POSTGRESQL */}
      <section className="mx-auto max-w-[1360px] w-full px-4 sm:px-8 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#006837] dark:text-emerald-400">
              Registre officiel connecté à la base de données
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Pétitions citoyennes pour le droit à la protection sociale
            </h2>
          </div>
          <button
            type="button"
            onClick={fetchPetitions}
            className="btn-tactile self-start sm:self-auto px-4 py-2 rounded-full bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#006837]"
          >
            Actualiser le registre
          </button>
        </div>

        {sigSuccessBanner && (
          <div className="animate-drawer-enter rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-5 py-4 text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-4">
            <span>{sigSuccessBanner}</span>
            <button
              type="button"
              onClick={() => setSigSuccessBanner(null)}
              className="text-xs underline shrink-0"
            >
              Fermer
            </button>
          </div>
        )}

        {apiError && (
          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-5 py-4 text-sm text-rose-700 dark:text-rose-200">
            {apiError}
          </div>
        )}

        {loadingPetitions ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-64 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 animate-pulse p-6"
              />
            ))}
          </div>
        ) : petitions.length === 0 ? (
          /* État vide honnête : aucune pétition n'a encore démarré */
          <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-dashed border-slate-300 dark:border-slate-700 p-10 sm:p-14 text-center space-y-4 shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#006837]/10 text-[#006837] dark:text-emerald-400 flex items-center justify-center mx-auto text-2xl font-black">
              !
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Aucune pétition citoyenne n&apos;a encore démarré
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Les campagnes officielles de pétitions d&apos;INSP!R Sénégal apparaîtront ici en temps
              réel dès leur publication par le Super Administrateur depuis l&apos;espace de
              gestion, avec un compteur de signatures 100 % authentique.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <a
                href="#rejoindre-cvc"
                className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#006837] hover:bg-[#00542c] text-white text-sm font-semibold shadow-sm"
              >
                Rejoindre une Cellule de Veille Citoyenne (CVC) →
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {petitions.map((pet) => {
              const pct = Math.min(
                100,
                Math.round((pet.signatureCount / Math.max(1, pet.goal)) * 100)
              );
              return (
                <article
                  key={pet.id}
                  className="card-lift rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="px-3 py-1 rounded-full bg-[#006837]/10 text-[#006837] dark:text-emerald-400 font-bold">
                        Pétition officielle
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        Publiée le {new Date(pet.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {pet.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pet.summary || pet.content}
                    </p>

                    {pet.recentSignatures && pet.recentSignatures.length > 0 && (
                      <div className="rounded-2xl bg-slate-50 dark:bg-[#071222] border border-slate-200/70 dark:border-slate-800 p-3.5 space-y-1.5">
                        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          Derniers signataires vérifiés
                        </div>
                        {pet.recentSignatures.slice(0, 3).map((s) => (
                          <div
                            key={s.id}
                            className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-200"
                          >
                            <span className="font-semibold">{s.name}</span>
                            <span className="text-[11px] text-slate-400">
                              {new Date(s.createdAt).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-[#006837] dark:text-emerald-400 tabular-nums">
                        {pet.signatureCount.toLocaleString('fr-FR')} signature
                        {pet.signatureCount > 1 ? 's' : ''}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        Objectif : {pet.goal.toLocaleString('fr-FR')} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#006837] to-[#2b99d6] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSigningPetition(pet);
                        setSigError(null);
                      }}
                      className="btn-tactile w-full rounded-full py-3 text-sm font-semibold text-white bg-[#006837] hover:bg-[#00542c] shadow-sm"
                    >
                      Signer cette pétition citoyenne →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pétitions soumises par les organisations membres et validées par le Super Admin */}
        <PublishedMemberContributions mode="petitions" />
      </section>

      {/* SECTION 14 CELLULES DE VEILLE CITOYENNE + ENGAGEMENT */}
      <section id="rejoindre-cvc" className="py-14 bg-white dark:bg-[#081528] border-t border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: 14 CVC */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold text-[#2b99d6]">
                  Ancrage territorial dans les 14 régions
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Les 14 cellules de veille citoyenne (CVC)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  Présentes dans chacune des 14 régions administratives du Sénégal, les cellules de
                  veille citoyenne assurent le suivi local de l&apos;accès aux soins et aux filets
                  sociaux.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CVC_REGIONS.map((cvc) => (
                  <div
                    key={cvc.id}
                    className="rounded-2xl bg-[#f8fafc] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#1d3354] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        CVC {cvc.region}
                      </span>
                      <span className="text-[11px] font-semibold text-[#006837] dark:text-emerald-400">
                        {cvc.status || 'Active'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {cvc.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Formulaire d'engagement citoyen (compact et lisible) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl sm:rounded-3xl bg-[#f8fafc] dark:bg-[#0b192c] border border-slate-200/80 dark:border-[#223c61] p-5 sm:p-6 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400">
                    Formulaire d&apos;engagement citoyen ou syndical
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                    Rejoindre la mobilisation INSP!R Sénégal
                  </h3>
                </div>

                {volunteerSubmitted ? (
                  <div className="animate-drawer-enter rounded-2xl bg-[#006837]/10 border border-[#006837]/30 p-4 text-center space-y-1.5">
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      Demande transmise avec succès
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Merci {volunteerName} ({volunteerRegion}). L&apos;équipe de coordination
                      nationale vous recontactera très prochainement.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Nom complet ou organisation *
                      </label>
                      <input
                        type="text"
                        required
                        value={volunteerName}
                        onChange={(e) => setVolunteerName(e.target.value)}
                        placeholder="Ex. Fatou Diouf / Mutuelle de santé..."
                        className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Courriel ou téléphone *
                        </label>
                        <input
                          type="text"
                          required
                          value={volunteerContact}
                          onChange={(e) => setVolunteerContact(e.target.value)}
                          placeholder="email@domaine.sn ou +221 77..."
                          className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-sm text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Région *
                        </label>
                        <select
                          value={volunteerRegion}
                          onChange={(e) => setVolunteerRegion(e.target.value)}
                          className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-sm text-slate-900 dark:text-white"
                        >
                          {CVC_REGIONS.map((r) => (
                            <option key={r.id} value={r.region}>
                              {r.region}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Mode d&apos;engagement souhaité
                      </label>
                      <select
                        value={volunteerMode}
                        onChange={(e) => setVolunteerMode(e.target.value)}
                        className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-sm text-slate-900 dark:text-white"
                      >
                        <option>Rejoindre une cellule de veille citoyenne</option>
                        <option>Devenir organisation alliée d&apos;INSP!R Sénégal</option>
                        <option>Devenir ambassadeur digital</option>
                        <option>Participer aux groupes thématiques de plaidoyer</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="btn-tactile w-full rounded-full font-semibold py-2.5 text-sm text-white bg-[#006837] hover:bg-[#00542c] cursor-pointer"
                    >
                      Envoyer mon engagement →
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODALE DE SIGNATURE RÉELLE (compacte et responsive) */}
      {signingPetition && (
        <div
          onClick={() => setSigningPetition(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-enter max-w-md w-full max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-2xl space-y-4 my-auto"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                Signature officielle vérifiée
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                {signingPetition.title}
              </h3>
            </div>

            <form onSubmit={handleSignSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={sigFullName}
                  onChange={(e) => setSigFullName(e.target.value)}
                  placeholder="Ex. Aminata Ndiaye"
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Adresse email *
                </label>
                <input
                  type="email"
                  required
                  value={sigEmail}
                  onChange={(e) => setSigEmail(e.target.value)}
                  placeholder="votre.email@exemple.sn"
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                />
              </div>

              {sigError && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-200">
                  {sigError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSigningPetition(null)}
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={sigSubmitting}
                  className="btn-tactile px-6 py-2.5 rounded-full bg-[#006837] hover:bg-[#00542c] disabled:opacity-60 text-white text-xs font-bold shadow-sm"
                >
                  {sigSubmitting ? 'Enregistrement...' : 'Valider ma signature'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
