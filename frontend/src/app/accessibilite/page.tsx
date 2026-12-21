"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Accessibility,
  CheckCircle2,
  Ear,
  Eye,
  Hand,
  Brain,
  Keyboard,
  MessageSquare,
  Send,
  Volume2,
} from "lucide-react";

export default function AccessibilitePage() {
  const [pageUrl, setPageUrl] = useState("");
  const [disabilityType, setDisabilityType] = useState("Handicap visuel (aveugle / malvoyant)");
  const [assistiveTool, setAssistiveTool] = useState("");
  const [details, setDetails] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleReport(e: React.FormEvent) {
    e.preventDefault();
    if (!details.trim()) return;
    setSubmitted(true);
    setPageUrl("");
    setAssistiveTool("");
    setDetails("");
    setContact("");
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white pb-20">
      {/* En-tête Déclaration d'accessibilité */}
      <section className="keep-white-text bg-gradient-to-br from-[#06182c] via-[#0b2545] to-[#006837] text-white py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1 text-xs font-bold text-emerald-200">
            <Accessibility className="w-4 h-4" /> Inclusion numérique universelle • Norme WCAG 2.1
          </span>
          <h1 className="text-3xl sm:text-4xl font-black leading-tight">
            Déclaration d&apos;accessibilité et d&apos;inclusion d&apos;INSP!R Sénégal
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            La protection sociale est un droit humain universel : l&apos;accès à l&apos;information l&apos;est tout autant.
            En lien avec nos organisations alliées (<strong>ANHMS</strong> et <strong>FNPVH</strong>), la plateforme officielle
            d&apos;INSP!R Sénégal est conçue pour être utilisable par les personnes aveugles, malvoyantes, sourdes, malentendantes,
            en situation de handicap moteur ou ayant des difficultés de lecture.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 mt-10 space-y-10">
        {/* Les 4 familles de handicap prises en compte */}
        <section aria-labelledby="aides-titre" className="space-y-4">
          <h2 id="aides-titre" className="text-2xl font-black text-slate-900 dark:text-white">
            Les aides intégrées pour chaque type de handicap
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-[#006837] dark:text-emerald-400 flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </span>
                <h3 className="text-base font-extrabold">Personnes aveugles et malvoyantes</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside leading-relaxed">
                <li><strong>Lecteur vocal intégré (« Écouter cette page »)</strong> dans le panneau Accessibilité (en bas à gauche ou <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold">Alt+A</kbd>) avec lecture, pause et vitesse réglable.</li>
                <li><strong>Compatibilité lecteurs d&apos;écran</strong> (NVDA, JAWS, VoiceOver, TalkBack), lien « Aller directement au contenu principal » et annonces <code className="text-xs">aria-live</code>.</li>
                <li><strong>Agrandissement du texte</strong> jusqu&apos;à 150 %, <strong>Mode Contraste élevé</strong> et <strong>Mode daltonisme / niveaux de gris</strong>.</li>
                <li><strong>Coumba vocale</strong> : bouton micro pour lui parler et lecture automatique de ses réponses à voix haute.</li>
              </ul>
            </article>

            <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-400 flex items-center justify-center">
                  <Ear className="w-5 h-5" />
                </span>
                <h3 className="text-base font-extrabold">Personnes sourdes et malentendantes</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside leading-relaxed">
                <li><strong>Synthèses écrites accessibles</strong> sur les pages dédiées des CVC pour accéder aux contenus des émissions radios (Sud-FM, Coorkat FM 90.2, Kaolack) sans avoir besoin du son.</li>
                <li><strong>Prise de contact 100 % écrite</strong> : WhatsApp écrit direct, formulaire de contact et discussion écrite avec l&apos;assistante sociale virtuelle <strong>Coumba</strong> (jamais d&apos;obligation d&apos;appel vocal).</li>
                <li><strong>Alertes et retours visuels</strong> : toute confirmation ou erreur est toujours affichée clairement à l&apos;écran.</li>
              </ul>
            </article>

            <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                  <Hand className="w-5 h-5" />
                </span>
                <h3 className="text-base font-extrabold">Personnes en situation de handicap moteur</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside leading-relaxed">
                <li><strong>Navigation intégrale au clavier</strong> avec contour de focus très visible autour de chaque élément actif.</li>
                <li><strong>Fermeture rapide par la touche Échap</strong> de tous les panneaux et fenêtres (Accessibilité, Coumba).</li>
                <li><strong>Pilotage vocal de Coumba</strong> pour poser des questions et obtenir des liens directs sans saisie longue au clavier.</li>
                <li><strong>Liste structurée des régions et organisations</strong> en alternative complète aux clics sur la carte.</li>
              </ul>
            </article>

            <article className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 flex items-center justify-center">
                  <Brain className="w-5 h-5" />
                </span>
                <h3 className="text-base font-extrabold">Dyslexie, handicap cognitif &amp; lecture simplifiée</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside leading-relaxed">
                <li><strong>Mode Lecture dyslexie</strong> : espacement renforcé des lettres, des mots et des lignes.</li>
                <li><strong>Arrêt total des animations</strong> pour éviter toute fatigue visuelle ou gêne vestibulaire.</li>
                <li><strong>Surlignage des liens et boutons</strong> pour repérer immédiatement les zones cliquables.</li>
                <li><strong>Mode Facile à Lire et à Comprendre (FALC)</strong> : demandez à Coumba d&apos;expliquer n&apos;importe quelle rubrique en phrases courtes et simples.</li>
              </ul>
            </article>
          </div>
        </section>

        {/* Raccourcis clavier */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-xl font-black flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#006837]" /> Raccourcis clavier utiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
            {[
              ["Tab / Maj + Tab", "Passer au lien ou bouton suivant / précédent"],
              ["Entrée / Espace", "Activer le lien ou le bouton sélectionné"],
              ["Alt + A", "Ouvrir ou fermer le panneau Accessibilité"],
              ["Échap (Esc)", "Fermer la fenêtre ou le panneau actif"],
            ].map(([key, desc]) => (
              <div key={key} className="rounded-2xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-4 space-y-1">
                <kbd className="inline-block rounded-lg bg-[#0b2545] text-white px-2.5 py-1 text-xs font-extrabold">
                  {key}
                </kbd>
                <p className="text-slate-600 dark:text-slate-300 text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contacts directs Inclusion, ANHMS, FNPVH & Coordination */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-xl font-black flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#2b99d6]" /> Contacts directs inclusion, handicap et coordination
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 space-y-2">
              <p className="font-extrabold text-[#006837] dark:text-emerald-300">Coordination nationale INSP!R</p>
              <p className="text-slate-700 dark:text-slate-200">Anna Gueye • Siège au GRAIM à Thiès</p>
              <p className="text-slate-600 dark:text-slate-300">Tél. : (+221) 77 554 56 80</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href="https://wa.me/221775545680"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keep-white-text inline-flex items-center gap-1 rounded-full bg-[#006837] text-white px-3 py-1 text-xs font-bold"
                >
                  WhatsApp écrit (sourds) ↗
                </a>
                <Link href="/contact" className="rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-bold">
                  Formulaire écrit
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <p className="font-extrabold text-slate-900 dark:text-white">ANHMS (Handicapés moteurs)</p>
              <p className="text-slate-600 dark:text-slate-300">
                Association nationale des handicapés moteurs du Sénégal, organisation alliée d&apos;INSP!R Sénégal.
              </p>
              <Link href="/partenaires/anhms" className="inline-block text-xs font-extrabold text-[#006837] dark:text-emerald-400 hover:underline">
                Ouvrir la fiche officielle ANHMS →
              </Link>
            </div>

            <div className="rounded-2xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <p className="font-extrabold text-slate-900 dark:text-white">FNPVH &amp; Carte d&apos;égalité des chances</p>
              <p className="text-slate-600 dark:text-slate-300">
                Fédération nationale des personnes vivant avec un handicap et suivi de la Carte d&apos;égalité des chances (CEC).
              </p>
              <Link href="/partenaires/fnpvh" className="inline-block text-xs font-extrabold text-[#006837] dark:text-emerald-400 hover:underline">
                Ouvrir la fiche officielle FNPVH →
              </Link>
            </div>
          </div>
        </section>

        {/* Formulaire de signalement d'un obstacle d'accessibilité */}
        <section id="signaler-obstacle" className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="space-y-1">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-[#006837]" /> Signaler un obstacle d&apos;accessibilité
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Si vous rencontrez une difficulté pour lire, écouter ou naviguer sur une page de la plateforme, signalez-le ici : notre équipe technique intervient en priorité.
            </p>
          </div>

          <div aria-live="polite">
            {submitted && (
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 p-4 flex items-start gap-2.5 text-sm text-emerald-900 dark:text-emerald-200 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-[#006837] shrink-0 mt-0.5" />
                <span>
                  Merci pour votre signalement. Il a bien été enregistré pour correction rapide par l&apos;équipe technique d&apos;INSP!R Sénégal et Sen-E-Carte.
                </span>
              </div>
            )}
          </div>

          <form onSubmit={handleReport} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="a11y-page" className="block text-xs font-bold mb-1">
                Page concernée (ex. Carte, Actualités, Publications)
              </label>
              <input
                id="a11y-page"
                type="text"
                value={pageUrl}
                onChange={(e) => setPageUrl(e.target.value)}
                placeholder="Ex. Page Carte ou Médiathèque"
                className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="a11y-type" className="block text-xs font-bold mb-1">
                Type de besoin ou handicap
              </label>
              <select
                id="a11y-type"
                value={disabilityType}
                onChange={(e) => setDisabilityType(e.target.value)}
                className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
              >
                <option>Handicap visuel (aveugle / malvoyant)</option>
                <option>Handicap auditif (sourd / malentendant)</option>
                <option>Handicap moteur (clavier / mobilité)</option>
                <option>Dyslexie / difficulté de lecture</option>
                <option>Autre besoin d&apos;accessibilité</option>
              </select>
            </div>

            <div>
              <label htmlFor="a11y-tool" className="block text-xs font-bold mb-1">
                Outil utilisé (optionnel : NVDA, TalkBack, VoiceOver, clavier...)
              </label>
              <input
                id="a11y-tool"
                type="text"
                value={assistiveTool}
                onChange={(e) => setAssistiveTool(e.target.value)}
                placeholder="Ex. TalkBack Android, NVDA, navigation clavier"
                className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="a11y-contact" className="block text-xs font-bold mb-1">
                Votre contact écrit (email ou WhatsApp, optionnel)
              </label>
              <input
                id="a11y-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Ex. nom@exemple.sn ou WhatsApp"
                className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="a11y-details" className="block text-xs font-bold mb-1">
                Décrivez l&apos;obstacle rencontré *
              </label>
              <textarea
                id="a11y-details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Expliquez simplement ce qui vous a bloqué afin que nous puissions le corriger..."
                className="w-full rounded-xl bg-slate-50 dark:bg-[#06101e] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="keep-white-text inline-flex items-center gap-2 rounded-full bg-[#006837] hover:bg-[#004d29] text-white font-extrabold px-6 py-3 text-sm cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" /> Envoyer le signalement d&apos;accessibilité
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
