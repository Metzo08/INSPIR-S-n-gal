"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Plus,
  Search,
  ThumbsUp,
  Send,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  ArrowRight,
  Building2,
} from "lucide-react";

type ForumTheme =
  | "Couverture Sanitaire Universelle (CSU)"
  | "Cadre juridique et plaidoyer"
  | "Économie informelle et formalisation"
  | "Employabilité des jeunes"
  | "Économie sociale et solidaire (ESS)"
  | "Handicap, genre et inclusion"
  | "Veille citoyenne (CVC)";

interface ForumReply {
  id: string;
  author: string;
  organization: string;
  isInspirMember: boolean;
  message: string;
  createdAt: string;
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
  createdAt: string;
  votes: number;
  replies: ForumReply[];
}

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

const STORAGE_KEY = "inspir_senegal_forum_topics_v1";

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
      "Plusieurs mutuelles communautaires et départementales signalent des délais de remboursement qui fragilisent l'accueil des adhérents dans les postes et centres de santé. Quelles bonnes pratiques de dialogue avec SEN-CSU et les districts sanitaires proposez-vous pour sécuriser la continuité des soins ?",
    createdAt: "Il y a 2 jours",
    votes: 18,
    replies: [
      {
        id: "rep-101",
        author: "Point focal CVC",
        organization: "CVC de Saint-Louis",
        isInspirMember: true,
        message:
          "À Saint-Louis, les cadres de concertation trimestriels entre gestionnaires de mutuelles, médecins-chefs et collectivités territoriales ont permis de réduire nettement les litiges de facturation.",
        createdAt: "Il y a 1 jour",
      },
      {
        id: "rep-102",
        author: "Direction technique",
        organization: "Mutuelle des Artisans de Pikine (Organisation externe)",
        isInspirMember: false,
        message:
          "Nous ne sommes pas encore membres d'INSP!R mais nous rencontrons exactement le même défi. La digitalisation des lettres de garantie et un suivi mensuel partagé aideraient beaucoup nos adhérents.",
        createdAt: "Il y a 14 heures",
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
    votes: 24,
    replies: [
      {
        id: "rep-201",
        author: "Cellule Juridique",
        organization: "GRAIM (Groupe de recherche et d'appui aux initiatives mutualistes)",
        isInspirMember: true,
        message:
          "Il est essentiel que la loi reconnaisse explicitement le rôle des mutuelles sociales régies par le Règlement UEMOA 07/2009 et garantisse leur représentation au conseil de gouvernance.",
        createdAt: "Il y a 2 jours",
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
      "De nombreuses personnes vivant avec un handicap en zone rurale attendent encore leur Carte d'Égalité des Chances prévue par la Loi d'Orientation Sociale 2010-15. Partageons nos retours de terrain pour préparer un plaidoyer commun auprès des services départementaux de l'Action sociale.",
    createdAt: "Il y a 4 jours",
    votes: 15,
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
    votes: 12,
    replies: [
      {
        id: "rep-401",
        author: "Pôle Jeunesse",
        organization: "AJE (Action Jeunesse et Environnement)",
        isInspirMember: true,
        message:
          "Très belle initiative. Nous pouvons organiser une session commune via le pôle Synergie Inter-Organisations pour coupler vos formations GIE avec l'enrôlement CSU.",
        createdAt: "Il y a 3 jours",
      },
    ],
  },
];

export default function ForumProtectionSocialePage() {
  const [topics, setTopics] = useState<ForumTopic[]>(SEED_TOPICS);
  const [themeFilter, setThemeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "MEMBER" | "EXTERNAL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(SEED_TOPICS[0].id);
  const [votedIds, setVotedIds] = useState<string[]>([]);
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

  // Formulaire réponse par sujet
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyOrg, setReplyOrg] = useState("");
  const [replyIsMember, setReplyIsMember] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTopics(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistTopics = (next: ForumTopic[]) => {
    setTopics(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter((t) => {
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
  }, [topics, themeFilter, statusFilter, searchQuery]);

  const totalReplies = useMemo(
    () => topics.reduce((sum, t) => sum + t.replies.length, 0),
    [topics]
  );

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOrg.trim() || !newContent.trim()) return;
    const created: ForumTopic = {
      id: `topic-${Date.now()}`,
      title: newTitle.trim(),
      theme: newTheme,
      author: newAuthor.trim() || "Représentant d'organisation",
      organization: newOrg.trim(),
      isInspirMember: newIsMember,
      region: newRegion,
      content: newContent.trim(),
      createdAt: "À l'instant",
      votes: 1,
      replies: [],
    };
    persistTopics([created, ...topics]);
    setExpandedId(created.id);
    setModalOpen(false);
    setNewTitle("");
    setNewAuthor("");
    setNewOrg("");
    setNewContent("");
    showToast("Votre sujet de discussion a été publié sur le forum INSP!R Sénégal.");
  };

  const handleAddReply = (topicId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyOrg.trim() || !replyMessage.trim()) return;
    const reply: ForumReply = {
      id: `rep-${Date.now()}`,
      author: replyAuthor.trim() || "Participant",
      organization: replyOrg.trim(),
      isInspirMember: replyIsMember,
      message: replyMessage.trim(),
      createdAt: "À l'instant",
    };
    const next = topics.map((t) =>
      t.id === topicId ? { ...t, replies: [...t.replies, reply] } : t
    );
    persistTopics(next);
    setReplyMessage("");
    showToast("Votre réponse a été ajoutée à la discussion.");
  };

  const handleVote = (topicId: string) => {
    if (votedIds.includes(topicId)) return;
    setVotedIds((prev) => [...prev, topicId]);
    const next = topics.map((t) =>
      t.id === topicId ? { ...t, votes: t.votes + 1 } : t
    );
    persistTopics(next);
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
            <span>Espace de dialogue ouvert · Membres INSP!R et organisations externes</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Forum de la protection sociale
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Un espace ouvert à toutes les organisations, <strong>membres d&apos;INSP!R Sénégal ou non-membres</strong> (mutuelles, syndicats, associations, GIE, chercheurs, collectivités et citoyens), pour débattre, partager des expériences de terrain et co-construire des solutions pour la protection sociale.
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
              <div className="text-xs text-white/80 font-semibold">Contributions et réponses</div>
              <div className="text-2xl font-black mt-1">{totalReplies}</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Accès</div>
              <div className="text-xl font-black mt-1">Membres et externes</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 p-4">
              <div className="text-xs text-white/80 font-semibold">Thématiques couvertes</div>
              <div className="text-2xl font-black mt-1">{FORUM_THEMES.length}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-8">
        {/* Barre de recherche & filtres */}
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

            <div className="flex flex-wrap gap-2">
              {[
                { id: "ALL", label: "Toutes les organisations" },
                { id: "MEMBER", label: "Membres INSP!R" },
                { id: "EXTERNAL", label: "Organisations externes" },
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
              const hasVoted = votedIds.includes(topic.id);
              return (
                <article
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

                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                      {topic.content}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleVote(topic.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            hasVoted
                              ? "keep-white-text bg-[#006837] text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#006837]/15 hover:text-[#006837]"
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>Soutenir ({topic.votes})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#2b99d6]/12 text-[#2b99d6] hover:bg-[#2b99d6]/20 transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>
                            {topic.replies.length} réponse{topic.replies.length > 1 ? "s" : ""} ·{" "}
                            {isExpanded ? "Masquer" : "Participer"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Fil des réponses + formulaire de réponse */}
                  {isExpanded && (
                    <div className="bg-[#f6f9fb] dark:bg-[#081528] border-t border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
                      <div className="space-y-3">
                        {topic.replies.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                            Aucune réponse pour le moment. Apportez la première contribution ci-dessous.
                          </p>
                        ) : (
                          topic.replies.map((rep) => (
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
                              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                                {rep.message}
                              </p>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Formulaire répondre */}
                      <form
                        onSubmit={(e) => handleAddReply(topic.id, e)}
                        className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 p-4 space-y-3"
                      >
                        <div className="text-xs font-extrabold uppercase tracking-wide text-[#006837] dark:text-emerald-400">
                          Ajouter une contribution à cette discussion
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
                          required
                          rows={3}
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="Partagez votre analyse, proposition ou retour de terrain *"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                        />
                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="keep-white-text inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006837] hover:bg-[#058247] text-white text-xs font-bold cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Publier la réponse</span>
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

        {/* Bandeau charte de dialogue */}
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

      {/* Modal Nouveau sujet */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Lancer un nouveau sujet de discussion
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Ouvert aux organisations membres d&apos;INSP!R Sénégal et aux organisations externes.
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
                  Message et contexte du débat *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Exposez clairement votre question, proposition ou retour d'expérience..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f9fb] dark:bg-[#081528] border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-[#006837]"
                />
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
