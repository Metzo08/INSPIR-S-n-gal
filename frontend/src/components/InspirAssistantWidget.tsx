"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Globe,
  Loader2,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

const ASSISTANT_AVATAR = "/images/assistant-social-virtuel.jpg";

interface SourceLink {
  title: string;
  url: string;
  type: "plateforme" | "web";
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceLink[];
  webUsed?: boolean;
}

const QUICK_QUESTIONS = [
  "Quelles sont les missions et objectifs d'INSP!R Sénégal ?",
  "Qui sont les 25 membres, alliés et partenaires ?",
  "Comment fonctionne la CSU (SEN-CSU) au Sénégal ?",
  "Quelles sont les Cellules de veille citoyenne (CVC) ?",
  "Comment contacter la coordination nationale ?",
];

const WELCOME_MSG: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Bonjour ! Je suis Coumba, votre Assistante sociale virtuelle d'INSP!R Sénégal. Je connais toute la plateforme (25 membres, 4 missions, 5 groupes de plaidoyer, CVC, bulletins n°3 et n°4) et j'ai accès à internet pour répondre à toutes vos questions sur la protection sociale au Sénégal. Comment puis-je vous aider ?",
  sources: [
    { title: "Missions & plaidoyer", url: "/plaidoyers", type: "plateforme" },
    { title: "Membres & partenaires", url: "/partenaires", type: "plateforme" },
    { title: "Carte & CVC", url: "/carte", type: "plateforme" },
  ],
};

export default function InspirAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [webEnabled, setWebEnabled] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function sendQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory
            .filter((m) => m.id !== "welcome")
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.content })),
          enableWebSearch: webEnabled,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        sources?: SourceLink[];
        webUsed?: boolean;
      };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ||
            "Je reste disponible pour vous orienter sur INSP!R Sénégal et la protection sociale au Sénégal.",
          sources: data.sources || [],
          webUsed: Boolean(data.webUsed),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            "Connexion momentanément interrompue. Veuillez réessayer ou contacter la coordination nationale (Anna Gueye) au (+221) 77 554 56 80.",
          sources: [{ title: "Nous contacter", url: "/contact", type: "plateforme" }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[80dvh] rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
          {/* En-tête Coumba - Assistante sociale virtuelle */}
          <div className="keep-white-text shrink-0 bg-gradient-to-r from-[#0b2545] to-[#006837] px-4 py-3.5 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={ASSISTANT_AVATAR}
                  alt="Coumba, Assistante sociale virtuelle INSP!R Sénégal"
                  className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white/50 shadow-md"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0b2545]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-tight truncate">
                  Coumba • Assistante sociale
                </p>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1 truncate">
                  INSP!R Sénégal • En ligne &amp; recherche web
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMessages([WELCOME_MSG])}
                title="Nouvelle conversation"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Fermer l'assistant"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Barre mode recherche web */}
          <div className="shrink-0 bg-slate-50 dark:bg-[#081528] border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-between text-[11px]">
            <span className="text-slate-600 dark:text-slate-300 font-medium inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#006837] dark:text-emerald-400" />
              Recherche internet (protection sociale Sénégal)
            </span>
            <button
              type="button"
              onClick={() => setWebEnabled((v) => !v)}
              className={`rounded-full px-2.5 py-0.5 font-bold cursor-pointer transition-colors ${
                webEnabled
                  ? "bg-emerald-100 text-[#006837] dark:bg-emerald-900/50 dark:text-emerald-300"
                  : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
              }`}
            >
              {webEnabled ? "Activée" : "Désactivée"}
            </button>
          </div>

          {/* Zone messages */}
          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3 bg-[#f8fafc] dark:bg-[#06101e]"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <img
                    src={ASSISTANT_AVATAR}
                    alt="Coumba"
                    className="w-7 h-7 rounded-full object-cover object-top shrink-0 ring-1 ring-emerald-200 dark:ring-emerald-800 shadow-2xs"
                  />
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "keep-white-text bg-[#006837] text-white rounded-br-md"
                      : "bg-white dark:bg-[#0b192c] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-md shadow-2xs"
                  }`}
                >
                  {m.webUsed && m.role === "assistant" && (
                    <div className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300 px-2 py-0.5 text-[10px] font-bold">
                      <Globe className="w-3 h-3" /> Enrichi par recherche internet
                    </div>
                  )}
                  <div>{m.content}</div>

                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 flex flex-wrap gap-1.5">
                      {m.sources.map((s, idx) =>
                        s.type === "plateforme" ? (
                          <Link
                            key={`${s.url}-${idx}`}
                            href={s.url}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#006837] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[10px] font-bold hover:bg-[#006837] hover:text-white transition-colors"
                          >
                            {s.title} →
                          </Link>
                        ) : (
                          <a
                            key={`${s.url}-${idx}`}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300 border border-sky-200 dark:border-sky-800 px-2.5 py-0.5 text-[10px] font-bold hover:underline"
                          >
                            {s.title} <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
                <img
                  src={ASSISTANT_AVATAR}
                  alt="Coumba"
                  className="w-7 h-7 rounded-full object-cover object-top shrink-0 ring-1 ring-emerald-200 dark:ring-emerald-800"
                />
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 px-3 py-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#006837]" />
                  <span>Coumba recherche sur la plateforme et sur internet...</span>
                </div>
              </div>
            )}

            {/* Suggestions rapides au démarrage */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Questions fréquentes :
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="text-left rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 hover:border-[#006837] px-3 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Zone de saisie */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="shrink-0 p-3 bg-white dark:bg-[#0b192c] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question à Coumba..."
              className="flex-1 rounded-full bg-slate-100 dark:bg-[#06101e] border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-[#006837] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Envoyer"
              className="keep-white-text w-9 h-9 rounded-full bg-[#006837] hover:bg-[#004d29] text-white flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Bouton flottant d'ouverture avec visage humain de Coumba */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Discuter avec Coumba, Assistante sociale virtuelle INSP!R Sénégal"
        className="keep-white-text inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#006837] to-[#0b2545] hover:brightness-110 text-white font-bold pl-1.5 pr-4 sm:pr-5 py-1.5 shadow-xl border border-white/25 cursor-pointer transition-transform active:scale-95"
      >
        {open ? (
          <div className="flex items-center gap-2 px-2.5 py-1.5">
            <X className="w-5 h-5" />
            <span className="text-xs sm:text-sm">Fermer</span>
          </div>
        ) : (
          <>
            <div className="relative shrink-0">
              <img
                src={ASSISTANT_AVATAR}
                alt="Coumba, Assistante sociale virtuelle INSP!R Sénégal"
                className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white/80 shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#006837]" />
            </div>
            <div className="text-left leading-tight">
              <span className="block text-xs sm:text-sm font-extrabold">Coumba</span>
              <span className="block text-[10px] text-emerald-200 font-medium">Assistante sociale • En ligne</span>
            </div>
          </>
        )}
      </button>
    </div>
  );
}
