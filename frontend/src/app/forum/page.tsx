"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Plus,
  Search,
  ThumbsUp,
  ThumbsDown,
  Send,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  ArrowRight,
  Building2,
  Mic,
  Square,
  Image as ImageIcon,
  Video,
  Volume2,
  Share2,
  Flag,
  Reply,
  Link2,
  Trash2,
} from "lucide-react";

type ForumTheme =
  | "Couverture Sanitaire Universelle (CSU)"
  | "Cadre juridique et plaidoyer"
  | "Économie informelle et formalisation"
  | "Employabilité des jeunes"
  | "Économie sociale et solidaire (ESS)"
  | "Handicap, genre et inclusion"
  | "Veille citoyenne (CVC)";

type MediaKind = "audio" | "image" | "video" | "youtube";

interface ForumMedia {
  kind: MediaKind;
  url: string;
  label?: string;
}

interface ForumReply {
  id: string;
  author: string;
  organization: string;
  isInspirMember: boolean;
  message: string;
  media?: ForumMedia[];
  createdAt: string;
  likes: number;
  dislikes: number;
  reported?: boolean;
}

interface ForumTopic {
  id: string;
  title: string;
  theme: ForumTheme;
  author: string;
  organization: string;
  isInspirMember: boolean;
  region: string;
  content: string;
  media?: ForumMedia[];
  createdAt: string;
  likes: number;
  dislikes: number;
  replies: ForumReply[];
}

type VoteChoice = "like" | "dislike";

const FORUM_THEMES: ForumTheme[] = [
  "Couverture Sanitaire Universelle (CSU)",
  "Cadre juridique et plaidoyer",
  "Économie informelle et formalisation",
  "Employabilité des jeunes",
  "Économie sociale et solidaire (ESS)",
  "Handicap, genre et inclusion",
  "Veille citoyenne (CVC)",
];

const REGIONS = [
  "National (Sénégal)",
  "Dakar",
  "Thiès",
  "Saint-Louis",
  "Kaolack",
  "Diourbel",
  "Ziguinchor",
  "Louga",
  "Fatick",
  "Kolda",
  "Tambacounda",
  "Matam",
  "Kaffrine",
  "Kédougou",
  "Sédhiou",
];

const STORAGE_KEY = "inspir_senegal_forum_topics_v2";
const VOTES_KEY = "inspir_senegal_forum_votes_v2";

const SEED_TOPICS: ForumTopic[] = [
  {
    id: "topic-1",
    title: "Accélérer le remboursement des factures des mutuelles de santé auprès des structures sanitaires",
    theme: "Couverture Sanitaire Universelle (CSU)",
    author: "Coordination mutualiste",
    organization: "UNAMUSC (Union nationale des mutuelles de santé communautaires)",
    isInspirMember: true,
    region: "Thiès",
    content:
      "Plusieurs mutuelles communautaires et départementales signalent des délais de remboursement qui fragilisent l'accueil des adhérents dans les postes et centres de santé. Quelles bonnes pratiques de dialogue avec SEN-CSU et les districts sanitaires proposez-vous pour sécuriser la continuité des soins ? Vous pouvez répondre par texte, note vocale (français ou wolof), photo ou vidéo.",
    createdAt: "Il y a 2 jours",
    likes: 18,
    dislikes: 1,
    replies: [
      {
        id: "rep-101",
        author: "Point focal CVC",
        organization: "CVC de Saint-Louis",
        isInspirMember: true,
        message:
          "À Saint-Louis, les cadres de concertation trimestriels entre gestionnaires de mutuelles, médecins-chefs et collectivités territoriales ont permis de réduire nettement les litiges de facturation.",
        createdAt: "Il y a 1 jour",
        likes: 9,
        dislikes: 0,
      },
      {
        id: "rep-102",
        author: "Direction technique",
        organization: "Mutuelle des Artisans de Pikine (Organisation externe)",
        isInspirMember: false,
        message:
          "Nous ne sommes pas encore membres d'INSP!R mais nous rencontrons exactement le même défi. La digitalisation des lettres de garantie et un suivi mensuel partagé aideraient beaucoup nos adhérents.",
        createdAt: "Il y a 14 heures",
        likes: 6,
        dislikes: 0,
      },
    ],
  },
  {
    id: "topic-2",
    title: "Contributions conjointes sur l'avant-projet de loi sur la protection sociale au Sénégal",
    theme: "Cadre juridique et plaidoyer",
    author: "Commission Plaidoyer",
    organization: "CNTS (Confédération nationale des travailleurs du Sénégal)",
    isInspirMember: true,
    region: "Dakar",
    content:
      "Suite aux ateliers de relecture critique de l'avant-projet de loi sur la protection sociale, ce fil est ouvert aux organisations membres et non-membres souhaitant soumettre des amendements concrets sur l'inclusion du secteur informel, le financement domestique et la gouvernance participative.",
    createdAt: "Il y a 3 jours",
    likes: 24,
    dislikes: 0,
    replies: [
      {
        id: "rep-201",
        author: "Cellule Juridique",
        organization: "GRAIM (Groupe de recherche et d'appui aux initiatives mutualistes)",
        isInspirMember: true,
        message:
          "Il est essentiel que la loi reconnaisse explicitement le rôle des mutuelles sociales régies par le Règlement UEMOA 07/2009 et garantisse leur représentation au conseil de gouvernance.",
        createdAt: "Il y a 2 jours",
        likes: 11,
        dislikes: 0,
      },
    ],
  },
  {
    id: "topic-3",
    title: "Faciliter la délivrance et le renouvellement de la Carte d'Égalité des Chances (CEC) en région",
    theme: "Handicap, genre et inclusion",
    author: "Bureau exécutif",
    organization: "Association nationale des handicapés moteurs du Sénégal (ANHM)",
    isInspirMember: true,
    region: "Kaolack",
    content:
      "De nombreuses personnes vivant avec un handicap en zone rurale attendent encore leur Carte d'Égalité des Chances prévue par la Loi d'Orientation Sociale 2010-15. Partageons nos retours de terrain (en texte ou en audio) pour préparer un plaidoyer commun auprès des services départementaux de l'Action sociale.",
    createdAt: "Il y a 4 jours",
    likes: 15,
    dislikes: 0,
    replies: [],
  },
  {
    id: "topic-4",
    title: "Comment articuler formalisation des GIE de jeunes et accès direct à la CSU ?",
    theme: "Économie sociale et solidaire (ESS)",
    author: "Collectif Jeunesse et Entrepreneuriat",
    organization: "Réseau des GIE de Rufisque (Organisation non-membre)",
    isInspirMember: false,
    region: "Dakar",
    content:
      "Nous accompagnons 14 GIE de jeunes dans la transformation agroalimentaire et les métiers numériques. Nous souhaitons échanger avec les membres d'INSP!R sur les modalités d'adhésion groupée à une mutuelle de santé et d'immatriculation simplifiée.",
    createdAt: "Il y a 5 jours",
    likes: 12,
    dislikes: 0,
    replies: [
      {
        id: "rep-401",
        author: "Pôle Jeunesse",
        organization: "AJE (Action Jeunesse et Environnement)",
        isInspirMember: true,
        message:
          "Très belle initiative. Nous pouvons organiser une session commune via le pôle Synergie Inter-Organisations pour coupler vos formations GIE avec l'enrôlement CSU.",
        createdAt: "Il y a 3 jours",
        likes: 7,
        dislikes: 0,
      },
    ],
  },
];

function extractYoutubeEmbed(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl.trim());
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "").trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/shorts/")) {
        const id = u.pathname.split("/shorts/")[1]?.split("/")[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (u.pathname.startsWith("/embed/")) return rawUrl.trim();
    }
  } catch {
    return null;
  }
  return null;
}

function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadOrReadMedia(file: File, kind: "image" | "audio" | "video"): Promise<ForumMedia> {
  // Pour les images, tenter l'upload persistant Cloudflare R2 (/api/media/upload) avec fallback local
  if (kind === "image" && file.size <= 5 * 1024 * 1024) {
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "forum");
      const res = await fetch("/api/media/upload", { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        if (data?.url) {
          return { kind: "image", url: data.url, label: file.name };
        }
      }
    } catch {
      // Fallback en Data URL local
    }
  }

  // Audio court / image / petite video <= 3 Mo : Data URL persistable
  if (file.size <= 3 * 1024 * 1024) {
    const dataUrl = await fileToDataUrl(file);
    return { kind, url: dataUrl, label: file.name };
  }

  // Fichier video / audio plus volumineux : Object URL instantane pour lecture fluide
  return { kind, url: URL.createObjectURL(file), label: file.name };
}

function MediaGallery({ items }: { items?: ForumMedia[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((m, idx) => (
        <div
          key={`${m.kind}-${idx}`}
          className="rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] p-2.5 overflow-hidden"
        >
          {m.kind === "image" && (
            <a href={m.url} target="_blank" rel="noopener noreferrer" className="block">
              <img
                src={m.url}
                alt={m.label || "Image partagée sur le forum"}
                className="w-full max-h-64 object-cover rounded-lg"
              />
            </a>
          )}
          {m.kind === "audio" && (
            <div className="space-y-1.5 p-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#006837] dark:text-emerald-400">
                <Volume2 className="w-4 h-4 shrink-0" />
                <span className="truncate">{m.label || "Note vocale"}</span>
              </div>
              <audio controls src={m.url} className="w-full h-9" />
            </div>
          )}
          {m.kind === "video" && (
            <div className="space-y-1.5">
              <video controls src={m.url} className="w-full max-h-64 rounded-lg bg-black" />
              {m.label && <div className="text-[11px] text-slate-500 truncate px-1">{m.label}</div>}
            </div>
          )}
          {m.kind === "youtube" && (
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
              <iframe
                src={m.url}
                title={m.label || "Vidéo partagée"}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

interface MediaComposerProps {
  attachments: ForumMedia[];
  onChange: (next: ForumMedia[]) => void;
  compact?: boolean;
}

function MediaComposer({ attachments, onChange, compact = false }: MediaComposerProps) {
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [videoLink, setVideoLink] = useState("");
  const [uploading, setUploading] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = async () => {
    setMicError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setMicError("Votre navigateur ne prend pas en charge l'enregistrement micro.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const dataUrl = await fileToDataUrl(blob);
        const mins = Math.floor(recSeconds / 60);
        const secs = String(recSeconds % 60).padStart(2, "0");
        onChange([
          ...attachments,
          { kind: "audio", url: dataUrl, label: `Note vocale (${mins}:${secs})` },
        ]);
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setRecSeconds(0);
      timerRef.current = setInterval(() => {
        setRecSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setMicError("Accès au microphone refusé. Autorisez le micro dans votre navigateur.");
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setRecording(false);
  };

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>, kind: "image" | "audio" | "video") => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const media = await uploadOrReadMedia(file, kind);
      onChange([...attachments, media]);
    } finally {
      setUploading(false);
    }
  };

  const handleAddVideoLink = () => {
    const raw = videoLink.trim();
    if (!raw) return;
    const yt = extractYoutubeEmbed(raw);
    if (yt) {
      onChange([...attachments, { kind: "youtube", url: yt, label: "Vidéo YouTube" }]);
    } else {
      onChange([...attachments, { kind: "video", url: raw, label: "Vidéo externe" }]);
    }
    setVideoLink("");
    setShowLinkInput(false);
  };

  const removeAt = (idx: number) => {
    onChange(attachments.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#006837]/10 hover:bg-[#006837]/20 text-[#006837] dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{compact ? "Vocal" : "Enregistrer un vocal"}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="keep-white-text inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold animate-pulse cursor-pointer"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>
              Arrêter ({Math.floor(recSeconds / 60)}:{String(recSeconds % 60).padStart(2, "0")})
            </span>
          </button>
        )}

        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors">
          <Volume2 className="w-3.5 h-3.5 text-[#006837]" />
          <span>Audio</span>
          <input
            type="file"
            accept="audio/*"
            hidden
            onChange={(e) => handleFilePick(e, "audio")}
          />
        </label>

        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors">
          <ImageIcon className="w-3.5 h-3.5 text-[#2b99d6]" />
          <span>Image</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(e) => handleFilePick(e, "image")}
          />
        </label>

        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors">
          <Video className="w-3.5 h-3.5 text-amber-600" />
          <span>Vidéo</span>
          <input
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            hidden
            onChange={(e) => handleFilePick(e, "video")}
          />
        </label>

        <button
          type="button"
          onClick={() => setShowLinkInput((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors"
        >
          <Link2 className="w-3.5 h-3.5 text-indigo-500" />
          <span>Lien YouTube</span>
        </button>

        {uploading && (
          <span className="text-xs text-[#2b99d6] font-semibold">Traitement du fichier...</span>
        )}
      </div>

      {micError && (
        <div className="text-xs text-red-600 dark:text-red-400 font-medium">{micError}</div>
      )}

      {showLinkInput && (
        <div className="flex gap-2">
          <input
            type="url"
            value={videoLink}
            onChange={(e) => setVideoLink(e.target.value)}
            placeholder="Collez un lien YouTube ou MP4 (ex : https://youtu.be/...)"
            className="flex-1 px-3 py-1.5 rounded-lg bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-[#006837]"
          />
          <button
            type="button"
            onClick={handleAddVideoLink}
            className="keep-white-text px-3 py-1.5 rounded-lg bg-[#2b99d6] text-white text-xs font-bold cursor-pointer"
          >
            Ajouter
          </button>
        </div>
      )}

      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {attachments.map((att, idx) => (
            <div
              key={`${att.kind}-${idx}`}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#006837]/10 dark:bg-emerald-500/15 border border-[#006837]/25 text-xs font-semibold text-slate-800 dark:text-slate-100"
            >
              {att.kind === "audio" && <Volume2 className="w-3.5 h-3.5 text-[#006837]" />}
              {att.kind === "image" && <ImageIcon className="w-3.5 h-3.5 text-[#2b99d6]" />}
              {(att.kind === "video" || att.kind === "youtube") && (
                <Video className="w-3.5 h-3.5 text-amber-600" />
              )}
              <span className="max-w-[180px] truncate">{att.label || att.kind}</span>
              <button
                type="button"
                onClick={() => removeAt(idx)}
                className="text-slate-500 hover:text-red-600 cursor-pointer"
                aria-label="Supprimer la pièce jointe"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ForumProtectionSocialePage() {
  const [topics, setTopics] = useState<ForumTopic[]>(SEED_TOPICS);
  const [votesMap, setVotesMap] = useState<Record<string, VoteChoice>>({});
  const [themeFilter, setThemeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "MEMBER" | "EXTERNAL">("ALL");
  const [sortBy, setSortBy] = useState<"recent" | "liked" | "discussed">("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(SEED_TOPICS[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Formulaire nouveau sujet
  const [newTitle, setNewTitle] = useState("");
  const [newTheme, setNewTheme] = useState<ForumTheme>(FORUM_THEMES[0]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newOrg, setNewOrg] = useState("");
  const [newIsMember, setNewIsMember] = useState(false);
  const [newRegion, setNewRegion] = useState(REGIONS[0]);
  const [newContent, setNewContent] = useState("");
  const [newMedia, setNewMedia] = useState<ForumMedia[]>([]);

  // Formulaire réponse par sujet
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyOrg, setReplyOrg] = useState("");
  const [replyIsMember, setReplyIsMember] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [replyMedia, setReplyMedia] = useState<ForumMedia[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setTopics(parsed);
      }
      const savedVotes = localStorage.getItem(VOTES_KEY);
      if (savedVotes) setVotesMap(JSON.parse(savedVotes));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistTopics = (next: ForumTopic[]) => {
    setTopics(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota exceeded for large inline media
    }
  };

  const persistVotes = (next: Record<string, VoteChoice>) => {
    setVotesMap(next);
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = topics.filter((t) => {
      if (themeFilter !== "ALL" && t.theme !== themeFilter) return false;
      if (statusFilter === "MEMBER" && !t.isInspirMember) return false;
      if (statusFilter === "EXTERNAL" && t.isInspirMember) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q) ||
        t.organization.toLowerCase().includes(q) ||
        t.theme.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q)
      );
    });

    if (sortBy === "liked") {
      return [...list].sort((a, b) => b.likes - b.dislikes - (a.likes - a.dislikes));
    }
    if (sortBy === "discussed") {
      return [...list].sort((a, b) => b.replies.length - a.replies.length);
    }
    return list;
  }, [topics, themeFilter, statusFilter, searchQuery, sortBy]);

  const totalReplies = useMemo(
    () => topics.reduce((sum, t) => sum + t.replies.length, 0),
    [topics]
  );

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOrg.trim() || (!newContent.trim() && newMedia.length === 0)) {
      showToast("Ajoutez un titre, votre organisation et au moins un texte ou un média.");
      return;
    }
    const created: ForumTopic = {
      id: `topic-${Date.now()}`,
      title: newTitle.trim(),
      theme: newTheme,
      author: newAuthor.trim() || "Représentant d'organisation",
      organization: newOrg.trim(),
      isInspirMember: newIsMember,
      region: newRegion,
      content: newContent.trim(),
      media: newMedia.length > 0 ? newMedia : undefined,
      createdAt: "À l'instant",
      likes: 1,
      dislikes: 0,
      replies: [],
    };
    persistTopics([created, ...topics]);
    setExpandedId(created.id);
    setModalOpen(false);
    setNewTitle("");
    setNewAuthor("");
    setNewOrg("");
    setNewContent("");
    setNewMedia([]);
    showToast("Votre sujet a été publié sur le forum INSP!R Sénégal.");
  };

  const handleAddReply = (topicId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyOrg.trim() || (!replyMessage.trim() && replyMedia.length === 0)) {
      showToast("Indiquez votre organisation et ajoutez un texte, un audio, une image ou une vidéo.");
      return;
    }
    const reply: ForumReply = {
      id: `rep-${Date.now()}`,
      author: replyAuthor.trim() || "Participant",
      organization: replyOrg.trim(),
      isInspirMember: replyIsMember,
      message: replyMessage.trim(),
      media: replyMedia.length > 0 ? replyMedia : undefined,
      createdAt: "À l'instant",
      likes: 0,
      dislikes: 0,
    };
    const next = topics.map((t) =>
      t.id === topicId ? { ...t, replies: [...t.replies, reply] } : t
    );
    persistTopics(next);
    setReplyMessage("");
    setReplyMedia([]);
    showToast("Votre avis a été publié dans la discussion.");
  };

  const handleTopicVote = (topicId: string, choice: VoteChoice) => {
    const key = `topic:${topicId}`;
    const prevChoice = votesMap[key];
    const nextVotes = { ...votesMap };

    let likeDelta = 0;
    let dislikeDelta = 0;

    if (prevChoice === choice) {
      delete nextVotes[key];
      if (choice === "like") likeDelta = -1;
      else dislikeDelta = -1;
    } else {
      nextVotes[key] = choice;
      if (choice === "like") {
        likeDelta = 1;
        if (prevChoice === "dislike") dislikeDelta = -1;
      } else {
        dislikeDelta = 1;
        if (prevChoice === "like") likeDelta = -1;
      }
    }

    persistVotes(nextVotes);
    persistTopics(
      topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              likes: Math.max(0, t.likes + likeDelta),
              dislikes: Math.max(0, t.dislikes + dislikeDelta),
            }
          : t
      )
    );
  };

  const handleReplyVote = (topicId: string, replyId: string, choice: VoteChoice) => {
    const key = `reply:${replyId}`;
    const prevChoice = votesMap[key];
    const nextVotes = { ...votesMap };

    let likeDelta = 0;
    let dislikeDelta = 0;

    if (prevChoice === choice) {
      delete nextVotes[key];
      if (choice === "like") likeDelta = -1;
      else dislikeDelta = -1;
    } else {
      nextVotes[key] = choice;
      if (choice === "like") {
        likeDelta = 1;
        if (prevChoice === "dislike") dislikeDelta = -1;
      } else {
        dislikeDelta = 1;
        if (prevChoice === "like") likeDelta = -1;
      }
    }

    persistVotes(nextVotes);
    persistTopics(
      topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              replies: t.replies.map((r) =>
                r.id === replyId
                  ? {
                      ...r,
                      likes: Math.max(0, r.likes + likeDelta),
                      dislikes: Math.max(0, r.dislikes + dislikeDelta),
                    }
                  : r
              ),
            }
          : t
      )
    );
  };

  const handleReportReply = (topicId: string, replyId: string) => {
    persistTopics(
      topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              replies: t.replies.map((r) =>
                r.id === replyId ? { ...r, reported: true } : r
              ),
            }
          : t
      )
    );
    showToast("Signalement transmis à la modération d'INSP!R Sénégal.");
  };

  const handleShareTopic = (topic: ForumTopic) => {
    const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/forum#${topic.id}` : "";
    const text = `Forum INSP!R Sénégal : ${topic.title} — ${shareUrl}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast("Lien du débat copié pour partage.");
  };

  return (
    <div className="min-h-screen bg-[#f6f9fb] dark:bg-[#050d1a] text-slate-800 dark:text-slate-100 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#006837] text-white text-sm font-semibold shadow-xl">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero institutionnel */}
      <section className="bg-gradient-to-br from-[#005a30] via-[#067a44] to-[#1e6d99] text-white py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wide mb-5">
            <MessageSquare className="w-4 h-4" />
            <span>Dialogue multimédia ouvert · Texte, Audio, Image et Vidéo</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Forum de la protection sociale
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Un espace ouvert aux organisations <strong>membres d&apos;INSP!R Sénégal et non-membres</strong> pour débattre librement en <strong>texte, note vocale audio, image ou vidéo</strong>, réagir aux avis (J&apos;aime / Je n&apos;aime pas) et co-construire des solutions pour la protection sociale.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#006837] font-bold text-sm shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Lancer un sujet de discussion</span>
              </button>
              <Link
                href="/cadre-juridique-protection-sociale"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-colors"
              >
                <span>Cadre juridique</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Statistiques en direct */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Sujets ouverts</div>
              <div className="text-2xl font-black mt-1">{topics.length}</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Avis et commentaires</div>
              <div className="text-2xl font-black mt-1">{totalReplies}</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Formats acceptés</div>
              <div className="text-lg font-black mt-1">Texte · Audio · Image · Vidéo</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Accès</div>
              <div className="text-lg font-black mt-1">Membres et externes</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-8">
        {/* Barre de recherche, filtres et tri */}
        <section className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-5 shadow-2xs space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un sujet, une organisation, une région, CSU, loi..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "ALL", label: "Toutes" },
                { id: "MEMBER", label: "Membres INSP!R" },
                { id: "EXTERNAL", label: "Externes" },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id as "ALL" | "MEMBER" | "EXTERNAL")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    statusFilter === st.id
                      ? "keep-white-text bg-[#006837] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#006837]"
                  }`}
                >
                  {st.label}
                </button>
              ))}

              <select
                aria-label="Trier les discussions"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recent" | "liked" | "discussed")}
                className="px-3 py-2 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#006837]"
              >
                <option value="recent">Plus récents</option>
                <option value="liked">Les plus aimés</option>
                <option value="discussed">Les plus commentés</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setThemeFilter("ALL")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                themeFilter === "ALL"
                  ? "keep-white-text bg-[#2b99d6] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#2b99d6]"
              }`}
            >
              Tous les thèmes
            </button>
            {FORUM_THEMES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setThemeFilter(theme)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  themeFilter === theme
                    ? "keep-white-text bg-[#2b99d6] text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#2b99d6]"
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </section>

        {/* Liste des discussions */}
        <section className="space-y-4">
          {filteredTopics.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-10 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Aucune discussion ne correspond à vos filtres. Soyez le premier à ouvrir ce sujet.
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="keep-white-text mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#006837] text-white text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Créer un sujet</span>
              </button>
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isExpanded = expandedId === topic.id;
              const topicVote = votesMap[`topic:${topic.id}`];

              return (
                <article
                  id={topic.id}
                  key={topic.id}
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#2b99d6]/12 text-[#2b99d6]">
                          {topic.theme}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                            topic.isInspirMember
                              ? "bg-[#006837]/12 text-[#006837] dark:text-emerald-300"
                              : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {topic.isInspirMember ? "Membre INSP!R" : "Organisation externe"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {topic.region}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {topic.createdAt}
                        </span>
                      </div>
                    </div>

                    <h2
                      onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                      className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white hover:text-[#006837] dark:hover:text-emerald-300 cursor-pointer transition-colors"
                    >
                      {topic.title}
                    </h2>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#006837]" />
                      <span>{topic.organization}</span>
                      <span className="text-slate-400">·</span>
                      <span>Par {topic.author}</span>
                    </div>

                    {topic.content && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed whitespace-pre-line">
                        {topic.content}
                      </p>
                    )}

                    <MediaGallery items={topic.media} />

                    {/* Barre de réactions du sujet : J'aime / Je n'aime pas / Commentaires / Partager */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTopicVote(topic.id, "like")}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            topicVote === "like"
                              ? "keep-white-text bg-[#006837] text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#006837]/15 hover:text-[#006837]"
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>J&apos;aime ({topic.likes})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTopicVote(topic.id, "dislike")}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            topicVote === "dislike"
                              ? "keep-white-text bg-red-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-red-500/15 hover:text-red-600"
                          }`}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                          <span>Je n&apos;aime pas ({topic.dislikes})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#2b99d6]/12 text-[#2b99d6] hover:bg-[#2b99d6]/20 transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>
                            {topic.replies.length} avis · {isExpanded ? "Masquer" : "Donner mon avis"}
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleShareTopic(topic)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 hover:text-[#006837] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Partager</span>
                      </button>
                    </div>
                  </div>

                  {/* Fil des réponses multimédia + formulaire de contribution */}
                  {isExpanded && (
                    <div className="bg-[#f6f9fb] dark:bg-[#081528] border-t border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
                      <div className="space-y-3">
                        {topic.replies.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                            Aucun avis pour le moment. Partagez la première contribution (texte, vocal, image ou vidéo) ci-dessous.
                          </p>
                        ) : (
                          topic.replies.map((rep) => {
                            const repVote = votesMap[`reply:${rep.id}`];
                            return (
                              <div
                                key={rep.id}
                                className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200/80 dark:border-slate-800 p-4"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                  <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <strong className="text-slate-900 dark:text-white">{rep.organization}</strong>
                                    <span className="text-slate-500">({rep.author})</span>
                                    <span
                                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                        rep.isInspirMember
                                          ? "bg-[#006837]/12 text-[#006837] dark:text-emerald-300"
                                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                      }`}
                                    >
                                      {rep.isInspirMember ? "Membre INSP!R" : "Externe"}
                                    </span>
                                  </div>
                                  <span className="text-[11px] text-slate-400">{rep.createdAt}</span>
                                </div>

                                {rep.message && (
                                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                                    {rep.message}
                                  </p>
                                )}

                                <MediaGallery items={rep.media} />

                                {/* Actions sur chaque commentaire : Aimer / Ne pas aimer / Répondre / Signaler */}
                                <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleReplyVote(topic.id, rep.id, "like")}
                                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-colors cursor-pointer ${
                                        repVote === "like"
                                          ? "keep-white-text bg-[#006837] text-white"
                                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#006837]"
                                      }`}
                                    >
                                      <ThumbsUp className="w-3 h-3" />
                                      <span>Aimer ({rep.likes})</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleReplyVote(topic.id, rep.id, "dislike")}
                                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-colors cursor-pointer ${
                                        repVote === "dislike"
                                          ? "keep-white-text bg-red-600 text-white"
                                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-600"
                                      }`}
                                    >
                                      <ThumbsDown className="w-3 h-3" />
                                      <span>Ne pas aimer ({rep.dislikes})</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setReplyMessage((prev) =>
                                          prev.startsWith(`@${rep.organization}`)
                                            ? prev
                                            : `@${rep.organization} : ${prev}`
                                        )
                                      }
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold text-[#2b99d6] hover:bg-[#2b99d6]/10 transition-colors cursor-pointer"
                                    >
                                      <Reply className="w-3 h-3" />
                                      <span>Répondre</span>
                                    </button>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={rep.reported}
                                    onClick={() => handleReportReply(topic.id, rep.id)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-red-500 disabled:opacity-60 cursor-pointer"
                                  >
                                    <Flag className="w-3 h-3" />
                                    <span>{rep.reported ? "Signalé" : "Signaler"}</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Formulaire répondre (Texte + Audio + Image + Vidéo) */}
                      <form
                        onSubmit={(e) => handleAddReply(topic.id, e)}
                        className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 p-4 space-y-3"
                      >
                        <div className="text-xs font-extrabold uppercase tracking-wide text-[#006837] dark:text-emerald-400">
                          Donner votre avis (texte, note vocale audio, image ou vidéo)
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            value={replyOrg}
                            onChange={(e) => setReplyOrg(e.target.value)}
                            placeholder="Nom de votre organisation *"
                            className="px-3.5 py-2 rounded-lg bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                          />
                          <input
                            type="text"
                            value={replyAuthor}
                            onChange={(e) => setReplyAuthor(e.target.value)}
                            placeholder="Votre nom ou fonction"
                            className="px-3.5 py-2 rounded-lg bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                          />
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={replyIsMember}
                            onChange={(e) => setReplyIsMember(e.target.checked)}
                            className="rounded accent-[#006837]"
                          />
                          <span>Mon organisation est membre ou alliée d&apos;INSP!R Sénégal</span>
                        </label>

                        <textarea
                          rows={3}
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="Écrivez votre avis ici, ou enregistrez directement une note vocale / joignez une photo ou une vidéo ci-dessous..."
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                        />

                        <MediaComposer attachments={replyMedia} onChange={setReplyMedia} compact />

                        <div className="flex justify-end pt-1">
                          <button
                            type="submit"
                            className="keep-white-text inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006837] hover:bg-[#058247] text-white text-xs font-bold cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Publier mon avis</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>

        {/* Bandeau passerelle Synergies */}
        <section className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#006837]/12 text-[#006837] dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Transformer un débat en action concrète ?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Créez directement une coalition entre deux ou plusieurs organisations (membres ou non-membres) sur le pôle Synergie Inter-Organisations.
              </p>
            </div>
          </div>
          <Link
            href="/synergies"
            className="keep-white-text px-4 py-2.5 rounded-xl bg-[#006837] hover:bg-[#058247] text-white text-xs font-bold shrink-0"
          >
            Ouvrir Synergie Inter-Organisations
          </Link>
        </section>
      </div>

      {/* Modal Nouveau sujet (Texte + Audio + Image + Vidéo) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Lancer un nouveau sujet de discussion
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Publiez en texte, note vocale audio, image ou vidéo (ouvert aux membres et externes).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTopic} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  Titre du sujet *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex : Extension de la CSU aux femmes transformatrices de Mbour"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Thématique protection sociale *
                  </label>
                  <select
                    value={newTheme}
                    onChange={(e) => setNewTheme(e.target.value as ForumTheme)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                  >
                    {FORUM_THEMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Région concernée
                  </label>
                  <select
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                  >
                    {REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Votre organisation *
                  </label>
                  <input
                    type="text"
                    required
                    value={newOrg}
                    onChange={(e) => setNewOrg(e.target.value)}
                    placeholder="Ex : Mutuelle, Syndicat, Association ou GIE"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Votre nom ou fonction
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Ex : Mamadou Diallo, Coordinateur"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsMember}
                  onChange={(e) => setNewIsMember(e.target.checked)}
                  className="rounded accent-[#006837]"
                />
                <span>Mon organisation est membre ou alliée d&apos;INSP!R Sénégal</span>
              </label>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  Message écrit (ou joignez un vocal, une image ou une vidéo ci-dessous)
                </label>
                <textarea
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Exposez votre question, proposition ou témoignage de terrain..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                />
              </div>

              <div className="rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 p-3.5">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                  Joindre un média (Audio vocal, Image ou Vidéo)
                </div>
                <MediaComposer attachments={newMedia} onChange={setNewMedia} />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="keep-white-text px-5 py-2.5 rounded-xl bg-[#006837] hover:bg-[#058247] text-white text-sm font-bold cursor-pointer"
                >
                  Publier le sujet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
