"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Accessibility,
  Contrast,
  Eye,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Square,
  Type,
  Volume2,
  X,
  ZapOff,
} from "lucide-react";

interface A11yPrefs {
  fontScale: 100 | 115 | 130 | 150;
  highContrast: boolean;
  grayscale: boolean;
  dyslexia: boolean;
  reduceMotion: boolean;
  highlightLinks: boolean;
}

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  highContrast: false,
  grayscale: false,
  dyslexia: false,
  reduceMotion: false,
  highlightLinks: false,
};

const STORAGE_KEY = "inspir-a11y-v1";

function applyPrefsToDom(prefs: A11yPrefs) {
  const html = document.documentElement;
  html.style.fontSize = `${prefs.fontScale}%`;
  html.classList.toggle("a11y-high-contrast", prefs.highContrast);
  html.classList.toggle("a11y-grayscale", prefs.grayscale);
  html.classList.toggle("a11y-dyslexia", prefs.dyslexia);
  html.classList.toggle("a11y-reduce-motion", prefs.reduceMotion);
  html.classList.toggle("a11y-highlight-links", prefs.highlightLinks);
}

export default function AccessibilitySuite() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);
  const [mounted, setMounted] = useState(false);

  // Lecteur vocal intégré (Web Speech API)
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState<0.85 | 1 | 1.25>(1);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<A11yPrefs>) };
        setPrefs(parsed);
        applyPrefsToDom(parsed);
      }
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    applyPrefsToDom(prefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs, mounted]);

  // Raccourcis clavier : Alt+A ouvre/ferme le panneau, Échap ferme
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function announce(msg: string) {
    setAnnouncement(msg);
  }

  function startReadingPage() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      announce("La lecture vocale n'est pas prise en charge par ce navigateur.");
      return;
    }
    window.speechSynthesis.cancel();
    const main = document.getElementById("main-content") || document.querySelector("main") || document.body;
    const rawText = (main?.innerText || "").replace(/\s+/g, " ").trim().slice(0, 6000);
    if (!rawText) return;

    const utter = new SpeechSynthesisUtterance(rawText);
    utter.lang = "fr-FR";
    utter.rate = rate;
    utter.onstart = () => {
      setSpeaking(true);
      setPaused(false);
      announce("Lecture vocale de la page démarrée.");
    };
    utter.onend = () => {
      setSpeaking(false);
      setPaused(false);
      announce("Fin de la lecture vocale.");
    };
    utter.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    window.speechSynthesis.speak(utter);
  }

  function togglePauseReading() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      announce("Lecture vocale reprise.");
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
      announce("Lecture vocale mise en pause.");
    }
  }

  function stopReadingPage() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
    announce("Lecture vocale arrêtée.");
  }

  function resetAll() {
    stopReadingPage();
    setPrefs(DEFAULT_PREFS);
    announce("Tous les réglages d'accessibilité ont été réinitialisés.");
  }

  const activeCount =
    (prefs.fontScale !== 100 ? 1 : 0) +
    (prefs.highContrast ? 1 : 0) +
    (prefs.grayscale ? 1 : 0) +
    (prefs.dyslexia ? 1 : 0) +
    (prefs.reduceMotion ? 1 : 0) +
    (prefs.highlightLinks ? 1 : 0);

  return (
    <>
      {/* Zone aria-live invisible pour lecteurs d'écran (NVDA, JAWS, VoiceOver, TalkBack) */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Bouton flottant discret en bas à gauche (ne chevauche ni le menu ni Coumba) */}
      <div className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-50 flex flex-col items-start">
        {open && (
          <div
            role="dialog"
            aria-modal="false"
            aria-label="Outils d'accessibilité universelle INSP!R Sénégal"
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[370px] max-h-[82dvh] rounded-3xl bg-white dark:bg-[#0b192c] border-2 border-[#006837] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* En-tête */}
            <div className="keep-white-text shrink-0 bg-[#0b2545] px-4 py-3.5 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#006837] flex items-center justify-center shrink-0">
                  <Accessibility className="w-5 h-5 text-white" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold leading-tight truncate">Accessibilité &amp; Inclusion</p>
                  <p className="text-[11px] text-emerald-200 truncate">Visuel, auditif, moteur &amp; cognitif (Alt+A)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le panneau d'accessibilité"
                className="p-2 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 text-slate-800 dark:text-slate-100">
              {/* 1. Lecteur vocal pour aveugles et malvoyants */}
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#006837] dark:text-emerald-300 inline-flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4" /> Écouter cette page (audio)
                  </span>
                  <div className="flex items-center gap-1">
                    {([0.85, 1, 1.25] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRate(r)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                          rate === r
                            ? "keep-white-text bg-[#006837] text-white"
                            : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!speaking ? (
                    <button
                      type="button"
                      onClick={startReadingPage}
                      className="keep-white-text flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#006837] hover:bg-[#004d29] text-white font-bold py-2 px-3 text-xs cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" /> Lire la page à voix haute
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={togglePauseReading}
                        className="keep-white-text flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0b2545] text-white font-bold py-2 px-3 text-xs cursor-pointer"
                      >
                        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                        {paused ? "Reprendre" : "Pause"}
                      </button>
                      <button
                        type="button"
                        onClick={stopReadingPage}
                        className="keep-white-text inline-flex items-center justify-center gap-1 rounded-xl bg-rose-600 text-white font-bold py-2 px-3 text-xs cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5" /> Arrêter
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 2. Taille du texte */}
              <div className="space-y-1.5">
                <p className="text-xs font-extrabold inline-flex items-center gap-1.5">
                  <Type className="w-4 h-4 text-[#006837]" /> Taille du texte
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {([100, 115, 130, 150] as const).map((scale) => (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => {
                        setPrefs((p) => ({ ...p, fontScale: scale }));
                        announce(`Taille du texte réglée à ${scale} pour cent.`);
                      }}
                      className={`py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                        prefs.fontScale === scale
                          ? "keep-white-text bg-[#006837] text-white border-[#006837]"
                          : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {scale}%
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Options visuelles, cognitives et motrices */}
              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    key: "highContrast" as const,
                    label: "Contraste élevé (malvoyants)",
                    icon: Contrast,
                    active: prefs.highContrast,
                  },
                  {
                    key: "grayscale" as const,
                    label: "Mode daltonisme / niveaux de gris",
                    icon: Eye,
                    active: prefs.grayscale,
                  },
                  {
                    key: "dyslexia" as const,
                    label: "Lecture dyslexie (espacement renforcé)",
                    icon: Type,
                    active: prefs.dyslexia,
                  },
                  {
                    key: "reduceMotion" as const,
                    label: "Arrêter les animations",
                    icon: ZapOff,
                    active: prefs.reduceMotion,
                  },
                  {
                    key: "highlightLinks" as const,
                    label: "Surligner tous les liens et boutons",
                    icon: Link2,
                    active: prefs.highlightLinks,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={opt.active}
                      onClick={() => {
                        setPrefs((p) => ({ ...p, [opt.key]: !p[opt.key] }));
                        announce(`${opt.label} ${!opt.active ? "activé" : "désactivé"}.`);
                      }}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold border cursor-pointer transition-colors ${
                        opt.active
                          ? "keep-white-text bg-[#0b2545] text-white border-[#0b2545]"
                          : "bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-[#006837]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-left">
                        <Icon className="w-4 h-4 shrink-0" />
                        {opt.label}
                      </span>
                      <span className="text-[10px] font-black">
                        {opt.active ? "ACTIF" : "INACTIF"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Pied du panneau */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
                </button>
                <Link
                  href="/accessibilite"
                  onClick={() => setOpen(false)}
                  className="text-xs font-extrabold text-[#006837] dark:text-emerald-400 hover:underline"
                >
                  Déclaration d&apos;accessibilité →
                </Link>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Ouvrir les aides d'accessibilité (visuel, auditif, moteur, cognitif)"
          title="Accessibilité & lecteur vocal (Alt+A)"
          className="keep-white-text relative inline-flex items-center gap-2 rounded-full bg-[#0b2545] hover:bg-[#006837] text-white font-bold p-3 sm:px-4 sm:py-2.5 shadow-xl border-2 border-white/30 cursor-pointer transition-colors"
        >
          <Accessibility className="w-5 h-5 text-emerald-300 shrink-0" />
          <span className="hidden sm:inline text-xs font-extrabold">Accessibilité</span>
          {activeCount > 0 && (
            <span className="rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 leading-none">
              {activeCount}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
