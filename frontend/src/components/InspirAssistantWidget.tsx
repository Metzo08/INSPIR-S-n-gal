"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Globe,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import { r2MediaUrl } from "@/lib/r2Media";

const ASSISTANT_AVATAR = r2MediaUrl("/images/assistant-social-virtuel.jpg");

interface SourceLink {
  title: string;
  url: string;
  type: "plateforme" | "web";
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  lang?: "fr" | "wo";
  sources?: SourceLink[];
  webUsed?: boolean;
}

const QUICK_QUESTIONS_FR = [
  "Quelles sont les missions et objectifs d'INSP!R Sénégal ?",
  "Nanga def Coumba ! Lan mooy INSP!R Sénégal ?",
  "Comment fonctionne la CSU (SEN-CSU) et SenMutuelles au Sénégal ?",
  "Quels sont mes droits avec la Carte d'égalité des chances ?",
  "Comment contacter la coordination nationale ?",
];

const QUICK_QUESTIONS_WO = [
  "Nanga def Coumba ! Lan mooy INSP!R Sénégal ?",
  "Naka laay def ngir am couverture maladie (CSU) ak SenMutuelles ?",
  "Lan mooy Bourse de sécurité familiale (BSF) ak RNU ?",
  "Lan la Carte d'égalité des chances di dimbali ?",
  "Naka laa mënee jokkoo ak coordination nationale bi ?",
];

const WELCOME_MSG: Message = {
  id: "welcome",
  role: "assistant",
  lang: "fr",
  content:
    "Bonjour et Salamaalekum ! Je suis Coumba, votre Assistante sociale virtuelle d'INSP!R Sénégal. Je parle français et wolof de Dakar, je connais toute la plateforme (25 membres, 4 missions, 5 groupes de plaidoyer, CVC, bulletins n°3 et n°4) et j'ai accès à internet. Comment puis-je vous aider ?",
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
  const [langMode, setLangMode] = useState<"auto" | "fr" | "wo">("auto");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [micHint, setMicHint] = useState<string>("");
  const [audioBlockedMsg, setAudioBlockedMsg] = useState<{ id: string; text: string; lang: "fr" | "wo" } | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const mediaChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function stopCurrentAudio() {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      try {
        URL.revokeObjectURL(audioUrlRef.current);
      } catch {
        // ignore
      }
      audioUrlRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }

  async function speakAnswer(text: string, lang: "fr" | "wo" = "fr", msgId = "active") {
    if (typeof window === "undefined") return;
    stopCurrentAudio();
    setAudioBlockedMsg(null);
    setSpeakingId(msgId);

    try {
      const res = await fetch("/api/assistant/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang }),
      });

      if (res.ok) {
        const blob = await res.blob();
        if (blob.size > 400) {
          const url = URL.createObjectURL(blob);
          audioUrlRef.current = url;
          const audio = new Audio(url);
          audio.preload = "auto";
          (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
          audioRef.current = audio;

          audio.onended = () => {
            setSpeakingId(null);
          };
          audio.onerror = () => {
            setSpeakingId(null);
          };

          try {
            await audio.play();
            return;
          } catch {
            // Mobile autoplay blocked: surface 1-tap play button
            setSpeakingId(null);
            setAudioBlockedMsg({ id: msgId, text, lang });
            return;
          }
        }
      }
    } catch {
      // Fallback below for French only
    }

    // Ne jamais faire lire du Wolof par une voix française navigateur
    if (lang === "wo") {
      setSpeakingId(null);
      return;
    }

    if ("speechSynthesis" in window) {
      const clean = text.replace(/INSP!R/gi, "Inspir").replace(/[#*_>`]/g, "").slice(0, 1200);
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "fr-FR";
      u.onend = () => setSpeakingId(null);
      u.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(u);
    } else {
      setSpeakingId(null);
    }
  }

  async function startVoiceInput() {
    setMicHint("");

    // Si déjà en écoute avec MediaRecorder, on arrête pour lancer la transcription
    if (listening && mediaRecRef.current && mediaRecRef.current.state === "recording") {
      mediaRecRef.current.stop();
      return;
    }

    // Utiliser MediaRecorder + /api/assistant/asr (Gemini 2.5 Audio + Whisper Wolof)
    if (
      typeof navigator !== "undefined" &&
      navigator.mediaDevices?.getUserMedia &&
      typeof MediaRecorder !== "undefined"
    ) {
      try {
        stopCurrentAudio();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const preferredMime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/mp4")
            ? "audio/mp4"
            : "";
        const rec = preferredMime ? new MediaRecorder(stream, { mimeType: preferredMime }) : new MediaRecorder(stream);
        mediaChunksRef.current = [];
        mediaRecRef.current = rec;
        setListening(true);
        setMicHint(
          langMode === "wo"
            ? "Waxal léegi... te bësati micro bi ngir yónnee"
            : "Parlez maintenant... puis cliquez sur le micro pour envoyer"
        );

        rec.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) mediaChunksRef.current.push(ev.data);
        };

        rec.onstop = async () => {
          setListening(false);
          stream.getTracks().forEach((tr) => tr.stop());
          const blob = new Blob(mediaChunksRef.current, { type: rec.mimeType || "audio/webm" });
          if (blob.size < 600) {
            setMicHint("Audio trop court. Parlez un peu plus près du micro.");
            return;
          }

          setTranscribing(true);
          setMicHint(
            langMode === "wo"
              ? "Coumba mu ngi déglu sa wax..."
              : "Coumba transcrit votre message vocal..."
          );
          try {
            const fd = new FormData();
            fd.append("audio", blob, "coumba_voice.webm");
            fd.append("lang", langMode);
            const r = await fetch("/api/assistant/asr", { method: "POST", body: fd });
            if (r.ok) {
              const d = (await r.json()) as { text?: string; transcript?: string };
              const spoken = String(d.text || d.transcript || "").trim();
              if (spoken) {
                setMicHint("");
                void sendQuestion(spoken);
              } else {
                setMicHint("Je n'ai pas bien entendu. Réessayez en parlant clairement.");
              }
            } else {
              setMicHint("Erreur de transcription vocale. Réessayez ou écrivez votre question.");
            }
          } catch {
            setMicHint("Connexion instable pendant l'écoute. Réessayez.");
          } finally {
            setTranscribing(false);
          }
        };

        rec.start(250);
        // Arrêt auto après 10 secondes
        setTimeout(() => {
          if (mediaRecRef.current && mediaRecRef.current.state === "recording") {
            mediaRecRef.current.stop();
          }
        }, 10000);
        return;
      } catch {
        setListening(false);
        setMicHint("Autorisez le microphone dans votre navigateur pour parler à Coumba.");
      }
    }

    // Repli Web Speech API en français
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicHint("Micro non supporté sur ce navigateur. Vous pouvez écrire votre question.");
      return;
    }
    const rec = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };
    rec.lang = "fr-FR";
    rec.interimResults = false;
    setListening(true);
    setMicHint("Parlez maintenant...");
    rec.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript || "";
      if (t) {
        setMicHint("");
        void sendQuestion(t);
      }
    };
    rec.onerror = () => {
      setListening(false);
      setMicHint("Je n'ai pas pu capter votre voix. Réessayez.");
    };
    rec.onend = () => setListening(false);
    rec.start();
  }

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
          lang: langMode,
          history: nextHistory
            .filter((m) => m.id !== "welcome")
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.content })),
          enableWebSearch: webEnabled,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        replyLang?: "fr" | "wo";
        sources?: SourceLink[];
        webUsed?: boolean;
      };
      const replyLang: "fr" | "wo" = data.replyLang === "wo" ? "wo" : "fr";
      const replyText =
        data.reply ||
        "Je reste disponible pour vous orienter sur INSP!R Sénégal et la protection sociale au Sénégal.";
      const replyId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: "assistant",
          lang: replyLang,
          content: replyText,
          sources: data.sources || [],
          webUsed: Boolean(data.webUsed),
        },
      ]);
      if (autoSpeak) {
        void speakAnswer(replyText, replyLang, replyId);
      }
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
                  INSP!R Sénégal • Français &amp; Wolof Dakar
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

          {/* Barre mode langue (FR / Wolof Dakar), recherche web & lecture vocale */}
          <div className="shrink-0 bg-slate-50 dark:bg-[#081528] border-b border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <div className="inline-flex items-center rounded-full bg-slate-200/80 dark:bg-slate-800 p-0.5">
              {(
                [
                  { id: "auto", label: "Auto" },
                  { id: "fr", label: "FR" },
                  { id: "wo", label: "Wolof" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLangMode(opt.id)}
                  className={`rounded-full px-2 py-0.5 font-bold cursor-pointer transition-colors ${
                    langMode === opt.id
                      ? "bg-[#006837] text-white keep-white-text"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setWebEnabled((v) => !v)}
                aria-pressed={webEnabled}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold cursor-pointer transition-colors ${
                  webEnabled
                    ? "bg-emerald-100 text-[#006837] dark:bg-emerald-900/50 dark:text-emerald-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                }`}
              >
                <Globe className="w-3 h-3" /> Web
              </button>
              <button
                type="button"
                onClick={() => {
                  if (autoSpeak) stopCurrentAudio();
                  setAutoSpeak((v) => !v);
                }}
                aria-pressed={autoSpeak}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold cursor-pointer transition-colors ${
                  autoSpeak
                    ? "bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                }`}
              >
                {autoSpeak ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
                Voix {autoSpeak ? "on" : "off"}
              </button>
            </div>
          </div>

          {/* Zone messages (aria-live pour lecteurs d'écran) */}
          <div
            ref={scrollRef}
            aria-live="polite"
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
                  {m.role === "assistant" && (
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      {m.webUsed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300 px-2 py-0.5 text-[10px] font-bold">
                          <Globe className="w-3 h-3" /> Enrichi par recherche internet
                        </span>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (speakingId === m.id) {
                            stopCurrentAudio();
                          } else {
                            void speakAnswer(m.content, m.lang || "fr", m.id);
                          }
                        }}
                        aria-label="Écouter cette réponse de Coumba à voix haute"
                        title={m.lang === "wo" ? "Déggal baat bi ci Wolof" : "Écouter à voix haute"}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 text-slate-700 dark:text-slate-200 px-2 py-0.5 text-[10px] font-bold cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3 text-[#006837] dark:text-emerald-400" />
                        {speakingId === m.id
                          ? "Stop"
                          : m.lang === "wo"
                            ? "Déggal (Wolof)"
                            : "Écouter"}
                      </button>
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
                  {(langMode === "wo" ? QUICK_QUESTIONS_WO : QUICK_QUESTIONS_FR).map((q) => (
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

          {audioBlockedMsg && (
            <div className="shrink-0 px-3 py-2 bg-emerald-900 text-white keep-white-text flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  const target = audioBlockedMsg;
                  setAudioBlockedMsg(null);
                  void speakAnswer(target.text, target.lang, target.id);
                }}
                className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                {audioBlockedMsg.lang === "wo"
                  ? "Bësal fii ngir dégg baat bu Coumba (Wolof)"
                  : "Appuyer ici pour écouter Coumba"}
              </button>
            </div>
          )}

          {micHint && (
            <div
              className={`shrink-0 px-3 py-1.5 text-[11px] font-bold flex items-center justify-center gap-2 ${
                listening
                  ? "bg-rose-600 text-white keep-white-text"
                  : transcribing
                    ? "bg-sky-100 text-sky-900 dark:bg-sky-900/60 dark:text-sky-100"
                    : "bg-amber-50 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200"
              }`}
            >
              {(listening || transcribing) && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
              <span>{micHint}</span>
            </div>
          )}

          {/* Zone de saisie texte + micro vocal */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="shrink-0 p-3 bg-white dark:bg-[#0b192c] border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={startVoiceInput}
              aria-label="Parler à Coumba au microphone"
              title="Poser une question à la voix"
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                listening
                  ? "keep-white-text bg-rose-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-100"
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                langMode === "wo"
                  ? "Laaj Coumba ci Wolof..."
                  : "Posez votre question (Français ou Wolof)..."
              }
              className="flex-1 min-w-0 rounded-full bg-slate-100 dark:bg-[#06101e] border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-[#006837] focus:outline-none"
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
