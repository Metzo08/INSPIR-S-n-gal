"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";

interface LivePetition {
  id: number;
  title: string;
  summary?: string | null;
  goal: number;
  signatureCount: number;
}

export default function LivePetitionBanner() {
  const [petition, setPetition] = useState<LivePetition | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/petitions`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.petitions) || !data.petitions.length) return;
        setPetition(data.petitions[0]);
      })
      .catch(() => {
        // Fallback silencieux si backend hors-ligne
      });
    return () => {
      active = false;
    };
  }, []);

  if (!petition) return null;

  const pct = Math.min(100, Math.max(4, Math.round((petition.signatureCount / Math.max(1, petition.goal)) * 100)));

  const handleQuickSign = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!name.trim() || !email.trim()) {
      setFeedback({ type: "err", text: "Veuillez indiquer votre nom complet et votre email." });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/petitions/${petition.id}/sign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: "err", text: json.error || "Impossible d'enregistrer votre signature." });
        return;
      }
      setPetition((prev) =>
        prev
          ? { ...prev, signatureCount: json.signatureCount ?? prev.signatureCount + 1 }
          : prev
      );
      setName("");
      setEmail("");
      setFeedback({ type: "ok", text: "Merci ! Votre signature citoyenne a bien été enregistrée." });
    } catch {
      setFeedback({ type: "err", text: "Connexion au serveur indisponible. Réessayez." });
    } finally {
      setSubmitting(false);
    }
  };

  const shareText = encodeURIComponent(
    `Je viens de soutenir la pétition d'INSP!R Sénégal : "${petition.title}". Rejoignez la mobilisation pour la protection sociale universelle !`
  );

  return (
    <section className="py-10 sm:py-14 bg-[#f8fafc] dark:bg-[#06101e]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="card-lift rounded-3xl bg-gradient-to-br from-[#006837] via-[#045c32] to-[#0a3c59] text-white p-6 sm:p-10 shadow-xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Présentation & jauge en direct */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-[#99f6e4]">
                <span className="w-2 h-2 rounded-full bg-[#5eead4] animate-pulse" />
                Mobilisation citoyenne en direct
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white">
                {petition.title}
              </h2>

              {petition.summary && (
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {petition.summary}
                </p>
              )}

              {/* Jauge de signatures */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="text-[#5eead4] tabular-nums">
                    {petition.signatureCount.toLocaleString("fr-FR")} signature{petition.signatureCount > 1 ? "s" : ""}
                  </span>
                  <span className="text-white/80 tabular-nums">
                    Objectif : {petition.goal.toLocaleString("fr-FR")}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5eead4] to-[#38b6ff] transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <Link
                  href="/petitions"
                  className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 font-semibold text-white"
                >
                  Voir toutes les pétitions →
                </Link>
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/35 border border-[#25D366]/40 font-semibold text-white"
                >
                  Partager sur WhatsApp
                </a>
              </div>
            </div>

            {/* Signature rapide en 15 secondes */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleQuickSign}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 space-y-3.5"
              >
                <h3 className="text-base font-bold text-white">
                  Signer cet appel en 15 secondes
                </h3>
                <div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom complet *"
                    className="w-full rounded-xl bg-white/95 text-slate-900 placeholder:text-slate-500 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#38b6ff]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse email *"
                    className="w-full rounded-xl bg-white/95 text-slate-900 placeholder:text-slate-500 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#38b6ff]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-tactile w-full rounded-xl bg-[#38b6ff] hover:bg-[#2b99d6] disabled:opacity-60 text-[#041827] font-extrabold py-3 text-sm shadow-lg"
                >
                  {submitting ? "Enregistrement..." : "Je signe pour la protection sociale"}
                </button>
                {feedback && (
                  <p
                    className={`animate-drawer-enter text-xs font-semibold rounded-xl px-3.5 py-2.5 ${
                      feedback.type === "ok"
                        ? "bg-emerald-500/25 border border-emerald-300/40 text-emerald-100"
                        : "bg-rose-500/25 border border-rose-300/40 text-rose-100"
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
