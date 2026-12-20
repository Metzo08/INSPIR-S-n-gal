"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Users, MapPin, Newspaper, FileText, ShieldCheck } from "lucide-react";
import { ALL_ORGANIZATIONS } from "@/lib/organizations";
import {
  ACTIVITIES_ARTICLES,
  BULLETINS_LIST,
  CVC_REGIONS,
  FOUR_STRATEGIC_MISSIONS,
  THEMATIC_GROUPS,
} from "@/lib/bulletinsData";

type Scope = "ALL" | "ORGS" | "CVC" | "ACTUS" | "PUBS" | "PLAIDOYER";

export default function RecherchePage() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>("ALL");

  const q = query.trim().toLowerCase();

  const orgResults = useMemo(() => {
    if (!q) return ALL_ORGANIZATIONS.slice(0, 6);
    return ALL_ORGANIZATIONS.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        (o.shortName || "").toLowerCase().includes(q) ||
        o.thematic.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.region.toLowerCase().includes(q) ||
        (o.focalPoint?.name || "").toLowerCase().includes(q) ||
        (o.president?.name || "").toLowerCase().includes(q)
    );
  }, [q]);

  const cvcResults = useMemo(() => {
    if (!q) return CVC_REGIONS.slice(0, 4);
    return CVC_REGIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        (c.radioPartner || "").toLowerCase().includes(q)
    );
  }, [q]);

  const articleResults = useMemo(() => {
    if (!q) return ACTIVITIES_ARTICLES.slice(0, 4);
    return ACTIVITIES_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.content.some((p) => p.toLowerCase().includes(q))
    );
  }, [q]);

  const pubResults = useMemo(() => {
    if (!q) return BULLETINS_LIST;
    return BULLETINS_LIST.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.highlights.some((h) => h.toLowerCase().includes(q))
    );
  }, [q]);

  const advocacyResults = useMemo(() => {
    const groups = THEMATIC_GROUPS.filter(
      (g) =>
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.priorities.some((p) => p.toLowerCase().includes(q))
    );
    const missions = FOUR_STRATEGIC_MISSIONS.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.mission.toLowerCase().includes(q) ||
        m.objectives.some((o) => o.toLowerCase().includes(q))
    );
    return { groups, missions };
  }, [q]);

  const totalMatches =
    orgResults.length +
    cvcResults.length +
    articleResults.length +
    pubResults.length +
    advocacyResults.groups.length +
    advocacyResults.missions.length;

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white pb-20">
      <section className="keep-white-text bg-gradient-to-r from-[#0b2545] via-[#0d335c] to-[#006837] py-12 px-4 sm:px-8 text-white">
        <div className="max-w-4xl mx-auto space-y-5 text-center">
          <span className="inline-block rounded-full bg-white/15 border border-white/25 px-4 py-1 text-xs font-bold">
            Moteur de recherche global • INSP!R Sénégal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            Rechercher sur toute la plateforme
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Retrouvez instantanément un membre actif, un allié, un partenaire (Union européenne, SEN-CSU, WSM...), une CVC régionale, une actualité, un bulletin ou un groupe de plaidoyer.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex. CNTS, AJE, Union européenne, SEN-CSU, Thiès, Bulletin n°4, maternité..."
              className="w-full rounded-full bg-white text-slate-900 pl-12 pr-5 py-3.5 text-sm sm:text-base shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {(
              [
                ["ALL", `Tout (${totalMatches})`],
                ["ORGS", `Organisations (${orgResults.length})`],
                ["CVC", `CVC (${cvcResults.length})`],
                ["ACTUS", `Actualités (${articleResults.length})`],
                ["PUBS", `Bulletins (${pubResults.length})`],
                ["PLAIDOYER", `Plaidoyer & missions (${advocacyResults.groups.length + advocacyResults.missions.length})`],
              ] as [Scope, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setScope(id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  scope === id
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

      <main className="max-w-5xl mx-auto px-4 sm:px-8 mt-8 space-y-8">
        {(scope === "ALL" || scope === "ORGS") && orgResults.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <Users className="w-5 h-5" /> Membres, alliés, partenaires et institutions ({orgResults.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {orgResults.map((org) => (
                <Link
                  key={org.slug}
                  href={`/partenaires/${org.slug}`}
                  className="flex items-center gap-3 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors"
                >
                  {org.logoUrl ? (
                    <img
                      src={org.logoUrl}
                      alt={org.shortName}
                      className="w-12 h-12 rounded-xl object-contain bg-white p-1 border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[#006837] dark:text-emerald-300 shrink-0">
                      {org.initials || (org.shortName || org.displayName).slice(0, 4)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                      {org.displayName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {org.thematic} • {org.region}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(scope === "ALL" || scope === "CVC") && cvcResults.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <MapPin className="w-5 h-5" /> Cellules de veille citoyenne (CVC) ({cvcResults.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cvcResults.map((cvc) => (
                <Link
                  key={cvc.id}
                  href={`/carte/cvc/${cvc.id}`}
                  className="flex items-center gap-3 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors"
                >
                  <img
                    src={cvc.image}
                    alt={cvc.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {cvc.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {cvc.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(scope === "ALL" || scope === "ACTUS") && articleResults.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <Newspaper className="w-5 h-5" /> Actualités et activités ({articleResults.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {articleResults.map((a) => (
                <Link
                  key={a.id}
                  href={`/actualites?article=${a.slug}`}
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors space-y-1"
                >
                  <p className="text-[11px] font-bold text-[#006837] dark:text-emerald-400">
                    {a.dateLabel} • {a.location}
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                    {a.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {a.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(scope === "ALL" || scope === "PUBS") && pubResults.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
              <FileText className="w-5 h-5" /> Bulletins et archives ({pubResults.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pubResults.map((b) => (
                <Link
                  key={b.id}
                  href="/publications"
                  className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors space-y-1"
                >
                  <p className="text-xs font-bold text-[#2b99d6]">
                    {b.number} • {b.period}
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">{b.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {b.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(scope === "ALL" || scope === "PLAIDOYER") &&
          (advocacyResults.groups.length > 0 || advocacyResults.missions.length > 0) && (
            <section className="space-y-3">
              <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#006837] dark:text-emerald-400">
                <ShieldCheck className="w-5 h-5" /> Groupes de plaidoyer et missions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {advocacyResults.missions.map((m) => (
                  <Link
                    key={m.number}
                    href="/plaidoyers"
                    className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors space-y-1"
                  >
                    <p className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                      Mission {m.number}
                    </p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">{m.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {m.mission}
                    </p>
                  </Link>
                ))}
                {advocacyResults.groups.map((g) => (
                  <Link
                    key={g.number}
                    href="/plaidoyers"
                    className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-4 hover:border-[#006837] transition-colors space-y-1"
                  >
                    <p className="text-xs font-bold text-[#2b99d6]">
                      Groupe de plaidoyer n°{g.number}
                    </p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">{g.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {g.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

        {totalMatches === 0 && (
          <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
            <p className="text-base font-extrabold">Aucun résultat trouvé pour « {query} »</p>
            <p className="text-xs text-slate-500">
              Essayez avec un autre mot-clé (ex. CNTS, AJE, Union européenne, SEN-CSU, Thiès, Kaolack, bulletin).
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
