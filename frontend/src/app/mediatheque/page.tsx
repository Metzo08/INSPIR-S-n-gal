"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, FileText, Video, Maximize2, ExternalLink } from "lucide-react";
import { ACTIVITIES_ARTICLES, BULLETINS_LIST, CVC_REGIONS } from "@/lib/bulletinsData";
import OfficialVideoCard from "@/components/OfficialVideoCard";
import PublishedMemberContributions from "@/components/PublishedMemberContributions";

type MediaTab = "ALL" | "PHOTOS" | "VIDEOS" | "DOCUMENTS";

export default function MediathequePage() {
  const [tab, setTab] = useState<MediaTab>("ALL");
  const [lightbox, setLightbox] = useState<{ src: string; title: string; subtitle: string } | null>(
    null
  );

  const photos = [
    ...CVC_REGIONS.filter((c) => !c.image.startsWith("/bulletins/b3/p4_")).map((c) => ({
      src: c.image,
      title: c.name,
      subtitle: `${c.status}${c.radioPartner ? ` • ${c.radioPartner}` : ""}`,
    })),
    ...ACTIVITIES_ARTICLES.slice(0, 10).map((a) => ({
      src: a.image,
      title: a.title,
      subtitle: `${a.dateLabel} • ${a.bulletinSource}`,
    })),
  ];

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white pb-20">
      <section className="keep-white-text bg-gradient-to-r from-[#0b2545] via-[#0d335c] to-[#006837] py-12 px-4 sm:px-8 text-white">
        <div className="max-w-5xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-white/15 border border-white/25 px-4 py-1 text-xs font-bold">
            Médiathèque officielle • INSP!R Sénégal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            Médiathèque photos, vidéos et supports documentaires
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Retrouvez l&apos;ensemble des contenus multimédias d&apos;INSP!R Sénégal : galeries photographiques des ateliers et des CVC, vidéos officielles et bulletins téléchargeables.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {(
              [
                ["ALL", "Tout afficher"],
                ["PHOTOS", `Photos (${photos.length})`],
                ["VIDEOS", "Vidéos & chaîne YouTube"],
                ["DOCUMENTS", `Bulletins & supports (${BULLETINS_LIST.length})`],
              ] as [MediaTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  tab === id
                    ? "bg-white text-[#006837]"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 mt-8 space-y-10">
        <PublishedMemberContributions mode="mediatheque" />

        {(tab === "ALL" || tab === "VIDEOS") && (
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <Video className="w-5 h-5" /> Vidéos officielles et sensibilisation
            </h2>
            <OfficialVideoCard />
          </section>
        )}

        {(tab === "ALL" || tab === "PHOTOS") && (
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <Camera className="w-5 h-5" /> Galerie photo officielle (ateliers et CVC)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {photos.map((p, idx) => (
                <div
                  key={`${p.src}-${idx}`}
                  onClick={() => setLightbox(p)}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer hover:border-[#006837] transition-all"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={p.src}
                      alt={p.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-950/80 text-white text-[10px] font-bold px-2.5 py-1 inline-flex items-center gap-1">
                      <Maximize2 className="w-3 h-3" /> Agrandir
                    </span>
                  </div>
                  <div className="p-3.5 space-y-1">
                    <p className="text-[11px] font-bold text-[#006837] dark:text-emerald-400 truncate">
                      {p.subtitle}
                    </p>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                      {p.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {(tab === "ALL" || tab === "DOCUMENTS") && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
                <FileText className="w-5 h-5" /> Bulletins et supports PDF
              </h2>
              <Link
                href="/publications"
                className="text-xs font-bold text-[#006837] dark:text-emerald-400 hover:underline"
              >
                Accéder aux archives des bulletins →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BULLETINS_LIST.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-[#2b99d6]">
                      {b.number} • {b.period} • {b.pages} pages
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {b.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                  <a
                    href={b.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="keep-white-text inline-flex items-center justify-center gap-2 rounded-full bg-[#006837] hover:bg-[#00542c] text-white text-xs font-bold px-4 py-2.5 self-start"
                  >
                    Télécharger le PDF <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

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
                {lightbox.subtitle}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="shrink-0 px-3 py-1 rounded-full text-xs font-bold cursor-pointer"
                style={{ backgroundColor: "#006837", color: "#ffffff" }}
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
