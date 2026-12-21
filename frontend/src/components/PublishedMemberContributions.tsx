"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  getPublishedSubmissions,
  subscribeStore,
  SUBMISSION_TYPE_LABELS,
  formatDate,
  type Submission,
} from "@/lib/memberStore";

interface Props {
  mode: "plaidoyers" | "actualites" | "mediatheque" | "petitions";
}

export default function PublishedMemberContributions({ mode }: Props) {
  const [items, setItems] = useState<Submission[]>([]);
  const [signedIds, setSignedIds] = useState<Record<string, number>>({});
  const [signerName, setSignerName] = useState("");
  const [signerEmail, setSignerEmail] = useState("");
  const [signingId, setSigningId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const all = getPublishedSubmissions();
      if (mode === "plaidoyers") {
        setItems(all.filter((s) => s.type === "PLAIDOYER" || s.type === "TRIBUNE"));
      } else if (mode === "petitions") {
        setItems(all.filter((s) => s.type === "PETITION"));
      } else if (mode === "mediatheque") {
        setItems(all.filter((s) => (s.images && s.images.length > 0) || Boolean(s.videoUrl)));
      } else {
        setItems(
          all.filter(
            (s) =>
              s.type === "ACTUALITE" ||
              s.type === "EVENEMENT" ||
              s.type === "ARTICLE" ||
              s.type === "RAPPORT_CVC"
          )
        );
      }
    };
    sync();
    return subscribeStore(sync);
  }, [mode]);

  if (items.length === 0) return null;

  if (mode === "mediatheque") {
    return (
      <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-emerald-200 dark:border-emerald-800/70 p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006837] dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> Médias terrain validés par le Super Administrateur
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              Photos et vidéos publiées par les organisations membres ({items.length})
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((sub) => (
            <article
              key={sub.id}
              className="rounded-2xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {sub.images && sub.images[0] && (
                  <img
                    src={sub.images[0]}
                    alt={sub.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4 space-y-2">
                  <p className="text-[11px] font-bold text-[#006837] dark:text-emerald-400">
                    {sub.organization} • {sub.location || formatDate(sub.decidedAt || sub.submittedAt)}
                  </p>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                    {sub.title}
                  </h3>
                  {sub.images && sub.images.length > 1 && (
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {sub.images.slice(1, 4).map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt={`${sub.title} photo ${i + 2}`}
                          className="w-full h-16 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="px-4 pb-4 flex flex-wrap gap-2">
                {sub.videoUrl && (
                  <a
                    href={sub.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="keep-white-text inline-flex items-center gap-1.5 rounded-full bg-[#006837] text-white px-3 py-1.5 text-xs font-bold"
                  >
                    <PlayCircle className="w-3.5 h-3.5" /> Voir la vidéo ↗
                  </a>
                )}
                {sub.eventLink && (
                  <a
                    href={sub.eventLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    Lien événement <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (mode === "petitions") {
    return (
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006837] dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> Pétitions d&apos;organisations membres validées par le Super Admin
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              Campagnes citoyennes lancées par les membres ({items.length})
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {items.map((sub) => {
            const count = 1 + (signedIds[sub.id] || 0);
            const goal = sub.petitionGoal || 2000;
            const pct = Math.min(100, Math.round((count / goal) * 100));
            return (
              <article
                key={sub.id}
                className="rounded-3xl bg-white dark:bg-[#0b192c] border-2 border-[#006837]/30 p-6 space-y-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#006837] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-1 font-bold">
                    {sub.organization}
                  </span>
                  {sub.targetInstitution && (
                    <span className="text-slate-500 dark:text-slate-400 font-semibold">
                      Cible : {sub.targetInstitution}
                    </span>
                  )}
                </div>

                {sub.images && sub.images[0] && (
                  <img
                    src={sub.images[0]}
                    alt={sub.title}
                    className="w-full h-44 object-cover rounded-2xl"
                  />
                )}

                <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug">
                  {sub.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {sub.content}
                </p>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#006837] dark:text-emerald-400 inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {count} signature(s)
                    </span>
                    <span className="text-slate-500">Objectif : {goal.toLocaleString("fr-FR")}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full bg-[#006837] rounded-full" style={{ width: `${Math.max(4, pct)}%` }} />
                  </div>
                </div>

                {signingId === sub.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!signerName.trim()) return;
                      setSignedIds((prev) => ({ ...prev, [sub.id]: (prev[sub.id] || 0) + 1 }));
                      setSignerName("");
                      setSignerEmail("");
                      setSigningId(null);
                    }}
                    className="rounded-2xl bg-slate-50 dark:bg-[#06101e] border border-slate-200 dark:border-slate-700 p-4 space-y-2.5"
                  >
                    <input
                      type="text"
                      required
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder="Votre prénom et nom *"
                      className="w-full rounded-xl bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                    />
                    <input
                      type="email"
                      value={signerEmail}
                      onChange={(e) => setSignerEmail(e.target.value)}
                      placeholder="Votre courriel (optionnel)"
                      className="w-full rounded-xl bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="keep-white-text rounded-xl bg-[#006837] text-white font-bold px-4 py-2 text-xs cursor-pointer"
                      >
                        Confirmer ma signature
                      </button>
                      <button
                        type="button"
                        onClick={() => setSigningId(null)}
                        className="rounded-xl bg-slate-200 dark:bg-slate-700 px-3 py-2 text-xs font-bold cursor-pointer"
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSigningId(sub.id)}
                      className="keep-white-text inline-flex items-center gap-1.5 rounded-full bg-[#006837] hover:bg-[#004d29] text-white font-bold px-5 py-2 text-xs cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Signer cette pétition
                    </button>
                    {sub.videoUrl && (
                      <a href={sub.videoUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#2b99d6] hover:underline">
                        Vidéo de campagne ↗
                      </a>
                    )}
                    {sub.eventLink && (
                      <a href={sub.eventLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#006837] hover:underline">
                        En savoir plus ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006837] dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4" /> Validé par le Super Administrateur • Espace membres
        </span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
          {mode === "plaidoyers"
            ? `Plaidoyers publiés par les organisations membres (${items.length})`
            : `Événements et actualités de terrain des membres (${items.length})`}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {items.map((sub) => (
          <article
            key={sub.id}
            className="rounded-3xl bg-white dark:bg-[#0b192c] border border-emerald-200/90 dark:border-emerald-800/60 overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div>
              {sub.images && sub.images.length > 0 && (
                <div className="bg-slate-950">
                  <img
                    src={sub.images[0]}
                    alt={sub.title}
                    className="w-full h-56 object-cover"
                  />
                  {sub.images.length > 1 && (
                    <div className="grid grid-cols-3 gap-1 p-1.5 bg-slate-900">
                      {sub.images.slice(1, 4).map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`${sub.title} ${i + 2}`}
                          className="w-full h-20 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#006837] text-white keep-white-text px-3 py-0.5 font-bold">
                    {SUBMISSION_TYPE_LABELS[sub.type]}
                  </span>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-0.5 font-bold">
                    {sub.organization}
                  </span>
                  {sub.location && (
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#006837]" /> {sub.location}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" /> {sub.eventDate || formatDate(sub.decidedAt || sub.submittedAt)}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
                  {sub.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {sub.content}
                </p>

                {sub.summary && sub.summary.length > 0 && (
                  <ul className="rounded-2xl bg-slate-50 dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-200 list-disc list-inside">
                    {sub.summary.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {(sub.videoUrl || sub.eventLink) && (
              <div className="px-6 pb-5 pt-2 flex flex-wrap gap-2.5 border-t border-slate-100 dark:border-slate-800">
                {sub.videoUrl && (
                  <a
                    href={sub.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="keep-white-text inline-flex items-center gap-1.5 rounded-full bg-[#006837] text-white px-4 py-2 text-xs font-bold"
                  >
                    <PlayCircle className="w-4 h-4" /> Regarder la vidéo ↗
                  </a>
                )}
                {sub.eventLink && (
                  <a
                    href={sub.eventLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-[#0284c7] dark:text-sky-300 border border-sky-200 dark:border-sky-800 px-4 py-2 text-xs font-bold"
                  >
                    Lien de l&apos;événement <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
