"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Handshake,
  Plus,
  Users,
  Globe,
  Sparkles,
  CheckCircle2,
  Building2,
  MapPin,
  Search,
  Share2,
  X,
  UserPlus,
  ArrowRight,
  Layers,
} from "lucide-react";
import { ORGANIZATIONS } from "@/lib/organizations";
import {
  SYNERGY_DOMAINS,
  SENEGAL_REGIONS,
  InterOrgSynergy,
  PartnerOrgType,
  SynergyDomain,
  SynergyParticipant,
  SynergyStatus,
  loadSynergies,
  saveSynergies,
} from "@/lib/synergyStore";

const ORG_TYPES: PartnerOrgType[] = [
  "ONG / Association",
  "Syndicat / Centrale",
  "Mutuelle de santé",
  "GIE / Coopérative",
  "Collectivité territoriale",
  "Entreprise / Startup",
  "Institution / Bailleur",
];

const STATUS_META: Record<SynergyStatus, { label: string; cls: string }> = {
  ACTIVE: {
    label: "Synergie active",
    cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  APPEL_PARTENAIRES: {
    label: "Appel à partenaires",
    cls: "bg-[#2b99d6]/15 text-[#0369a1] dark:text-sky-300 border-[#2b99d6]/30",
  },
  EN_CONSTITUTION: {
    label: "En constitution",
    cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
};

export default function SynergiesPage() {
  const [synergies, setSynergies] = useState<InterOrgSynergy[]>([]);
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState<string>("ALL");
  const [coalitionFilter, setCoalitionFilter] = useState<"ALL" | "MIXTE" | "MEMBRES">("ALL");
  const [regionFilter, setRegionFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Assistant intelligent de recommandation de coalition
  const [matchDomain, setMatchDomain] = useState<SynergyDomain>(SYNERGY_DOMAINS[0]);
  const [matchRegion, setMatchRegion] = useState<string>("National (Tout le Sénégal)");

  // Modal création d'une nouvelle synergie
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newRegion, setNewRegion] = useState<string>("National (Tout le Sénégal)");
  const [newDomains, setNewDomains] = useState<SynergyDomain[]>(["Protection sociale universelle"]);
  const [newBeneficiaries, setNewBeneficiaries] = useState("");
  const [newObjectives, setNewObjectives] = useState("");
  const [newNeededSupport, setNewNeededSupport] = useState("");
  const [selectedMemberSlugs, setSelectedMemberSlugs] = useState<string[]>([]);
  const [externalPartners, setExternalPartners] = useState<SynergyParticipant[]>([]);
  const [extName, setExtName] = useState("");
  const [extType, setExtType] = useState<PartnerOrgType>("ONG / Association");
  const [extRole, setExtRole] = useState("");
  const [extEmail, setExtEmail] = useState("");
  const [formError, setFormError] = useState("");

  // Modal "Rejoindre cette synergie" (membre INSP!R ou non-membre)
  const [joinTarget, setJoinTarget] = useState<InterOrgSynergy | null>(null);
  const [joinIsMember, setJoinIsMember] = useState<boolean>(true);
  const [joinMemberSlug, setJoinMemberSlug] = useState<string>(ORGANIZATIONS[0]?.slug || "");
  const [joinExtName, setJoinExtName] = useState("");
  const [joinOrgType, setJoinOrgType] = useState<PartnerOrgType>("ONG / Association");
  const [joinRole, setJoinRole] = useState("");
  const [joinEmail, setJoinEmail] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setSynergies(loadSynergies());
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // Organisations membres INSP!R recommandées par l'assistant intelligent
  const recommendedOrgs = useMemo(() => {
    const kw = matchDomain.toLowerCase();
    return ORGANIZATIONS.filter((org) => {
      const text = `${org.thematic} ${org.thematicGroup || ""} ${org.description} ${org.mission}`.toLowerCase();
      const regionMatch =
        matchRegion === "National (Tout le Sénégal)" ||
        org.region.toLowerCase().includes(matchRegion.toLowerCase());
      const topicMatch =
        (kw.includes("jeune") && (text.includes("jeune") || text.includes("emploi") || text.includes("formation"))) ||
        (kw.includes("solidaire") && (text.includes("mutuelle") || text.includes("informel") || text.includes("coop") || text.includes("travail"))) ||
        (kw.includes("santé") && (text.includes("santé") || text.includes("mutuelle") || text.includes("csu"))) ||
        (kw.includes("genre") && (text.includes("femme") || text.includes("genre") || text.includes("handicap") || text.includes("inclusion"))) ||
        (kw.includes("climat") && (text.includes("climat") || text.includes("environnement") || text.includes("transition"))) ||
        (kw.includes("informel") && (text.includes("informel") || text.includes("syndicat") || text.includes("travailleur"))) ||
        (kw.includes("cvc") && (text.includes("plaidoyer") || text.includes("citoyen") || text.includes("veille"))) ||
        text.includes("protection sociale");
      return regionMatch && topicMatch;
    }).slice(0, 4);
  }, [matchDomain, matchRegion]);

  const filteredSynergies = useMemo(() => {
    return synergies.filter((s) => {
      const q = search.trim().toLowerCase();
      if (q) {
        const hay = `${s.title} ${s.summary} ${s.domains.join(" ")} ${s.participants.map((p) => `${p.name} ${p.shortName || ""}`).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (domainFilter !== "ALL" && !s.domains.includes(domainFilter as SynergyDomain)) return false;
      if (regionFilter !== "ALL" && s.region !== regionFilter) return false;
      const hasExternal = s.participants.some((p) => !p.isInspirMember);
      if (coalitionFilter === "MIXTE" && !hasExternal) return false;
      if (coalitionFilter === "MEMBRES" && hasExternal) return false;
      return true;
    });
  }, [synergies, search, domainFilter, coalitionFilter, regionFilter]);

  const stats = useMemo(() => {
    const allParticipants = synergies.flatMap((s) => s.participants);
    const externalCount = allParticipants.filter((p) => !p.isInspirMember).length;
    const uniqueDomains = new Set(synergies.flatMap((s) => s.domains)).size;
    return {
      total: synergies.length,
      orgs: allParticipants.length,
      externals: externalCount,
      domains: uniqueDomains,
    };
  }, [synergies]);

  const toggleDomain = (d: SynergyDomain) => {
    setNewDomains((prev) =>
      prev.includes(d) ? (prev.length > 1 ? prev.filter((x) => x !== d) : prev) : [...prev, d]
    );
  };

  const toggleMemberSlug = (slug: string) => {
    setSelectedMemberSlugs((prev) =>
      prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]
    );
  };

  const addExternalPartner = () => {
    if (!extName.trim()) return;
    setExternalPartners((prev) => [
      ...prev,
      {
        id: `ext-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: extName.trim(),
        isInspirMember: false,
        orgType: extType,
        role: extRole.trim() || "Organisation partenaire externe",
        contactEmail: extEmail.trim() || undefined,
      },
    ]);
    setExtName("");
    setExtRole("");
    setExtEmail("");
  };

  const handleLaunchFromAssistant = () => {
    setNewDomains([matchDomain]);
    setNewRegion(matchRegion);
    setSelectedMemberSlugs(recommendedOrgs.slice(0, 2).map((o) => o.slug));
    setCreateOpen(true);
  };

  const handleCreateSynergy = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const memberParticipants: SynergyParticipant[] = selectedMemberSlugs
      .map((slug) => ORGANIZATIONS.find((o) => o.slug === slug))
      .filter(Boolean)
      .map((org) => ({
        id: `mem-${org!.slug}-${Date.now()}`,
        name: org!.displayName,
        shortName: org!.shortName || org!.initials,
        isInspirMember: true,
        orgSlug: org!.slug,
        orgType: org!.thematic.toLowerCase().includes("mutuelle")
          ? "Mutuelle de santé"
          : org!.thematic.toLowerCase().includes("syndic")
            ? "Syndicat / Centrale"
            : "ONG / Association",
        role: `Membre INSP!R — ${org!.thematic}`,
      }));

    const participants = [...memberParticipants, ...externalPartners];
    if (!newTitle.trim() || !newSummary.trim()) {
      setFormError("Veuillez renseigner un titre et une présentation claire de la synergie.");
      return;
    }
    if (participants.length < 2) {
      setFormError(
        "Une synergie inter-organisations doit regrouper au moins 2 organisations (membres INSP!R et/ou partenaires externes non membres)."
      );
      return;
    }

    const created: InterOrgSynergy = {
      id: `syn-${Date.now()}`,
      title: newTitle.trim(),
      summary: newSummary.trim(),
      domains: newDomains,
      region: newRegion,
      status: "APPEL_PARTENAIRES",
      startDate: new Date().toISOString().slice(0, 7),
      targetBeneficiaries: newBeneficiaries.trim() || "Communautés et travailleurs ciblés",
      objectives: newObjectives
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean),
      neededSupport: newNeededSupport.trim() || undefined,
      participants,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const next = [created, ...synergies];
    setSynergies(next);
    saveSynergies(next);
    setCreateOpen(false);
    setNewTitle("");
    setNewSummary("");
    setNewBeneficiaries("");
    setNewObjectives("");
    setNewNeededSupport("");
    setSelectedMemberSlugs([]);
    setExternalPartners([]);
    showToast("Synergie inter-organisations créée et publiée dans le hub !");
  };

  const handleJoinSynergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinTarget) return;

    let newPart: SynergyParticipant | null = null;
    if (joinIsMember) {
      const org = ORGANIZATIONS.find((o) => o.slug === joinMemberSlug);
      if (!org) return;
      newPart = {
        id: `join-mem-${Date.now()}`,
        name: org.displayName,
        shortName: org.shortName || org.initials,
        isInspirMember: true,
        orgSlug: org.slug,
        orgType: joinOrgType,
        role: joinRole.trim() || `Membre INSP!R — ${org.thematic}`,
        contactEmail: joinEmail.trim() || undefined,
      };
    } else {
      if (!joinExtName.trim()) return;
      newPart = {
        id: `join-ext-${Date.now()}`,
        name: joinExtName.trim(),
        isInspirMember: false,
        orgType: joinOrgType,
        role: joinRole.trim() || "Partenaire externe rejoint sur la synergie",
        contactEmail: joinEmail.trim() || undefined,
      };
    }

    const next = synergies.map((s) =>
      s.id === joinTarget.id
        ? { ...s, status: "ACTIVE" as SynergyStatus, participants: [...s.participants, newPart!] }
        : s
    );
    setSynergies(next);
    saveSynergies(next);
    setJoinTarget(null);
    setJoinExtName("");
    setJoinRole("");
    setJoinEmail("");
    showToast(`Organisation ajoutée avec succès à « ${joinTarget.title} » !`);
  };

  const handleCopyShare = async (s: InterOrgSynergy) => {
    const text = `SYNERGIE INSP!R SÉNÉGAL : ${s.title}\nDomaines : ${s.domains.join(", ")}\nZone : ${s.region}\nOrganisations (${s.participants.length}) : ${s.participants.map((p) => `${p.shortName || p.name} (${p.isInspirMember ? "Membre INSP!R" : "Externe"})`).join(", ")}\nRésumé : ${s.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(s.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f9fb] dark:bg-[#050d1a] text-slate-800 dark:text-slate-100 pb-20">
      {/* Toast confirmation */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#006837] text-white text-sm font-semibold shadow-xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero Institutionnel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#00522b] via-[#006837] to-[#1a73a8] text-white py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold tracking-wide uppercase mb-5">
            <Handshake className="w-4 h-4" />
            <span>Hub Collaboratif Ouvert · Membres INSP!R &amp; Organisations Externes</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Synergie Inter-Organisations
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Un espace intelligent permettant à <strong>deux ou plusieurs organisations</strong> — membres d&apos;INSP!R Sénégal ou structures externes (ONG, collectivités, GIE, syndicats, entreprises, bailleurs) — de <strong>co-construire des actions communes</strong> sur un ou plusieurs domaines stratégiques.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#006837] hover:bg-emerald-50 font-bold text-sm shadow-lg transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Initier une synergie</span>
              </button>
              <Link
                href="/employabilite-jeunes"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition-colors"
              >
                <span>Pôle Jeunes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/economie-sociale-solidaire"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition-colors"
              >
                <span>Pôle ESS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 4 KPIs dynamiques */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
            {[
              { label: "Synergies actives", value: stats.total, icon: Handshake },
              { label: "Organisations engagées", value: stats.orgs, icon: Users },
              { label: "Partenaires externes (non-membres)", value: stats.externals, icon: Globe },
              { label: "Domaines d'action couverts", value: stats.domains, icon: Layers },
            ].map((k) => (
              <div
                key={k.label}
                className="rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4 sm:p-5"
              >
                <k.icon className="w-5 h-5 text-emerald-200 mb-2" />
                <div className="text-2xl sm:text-3xl font-black">{k.value}</div>
                <div className="text-xs sm:text-sm text-white/85 font-medium mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-10">
        {/* ASSISTANT INTELLIGENT DE COALITION */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2b99d6]">
                <Sparkles className="w-4 h-4" />
                <span>Assistant Intelligent de Matching</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                Trouver des organisations complémentaires pour bâtir une coalition
              </h2>
            </div>
            <button
              type="button"
              onClick={handleLaunchFromAssistant}
              className="keep-white-text inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Créer une synergie sur ce thème</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                Domaine de travail ciblé
              </label>
              <select
                value={matchDomain}
                onChange={(e) => setMatchDomain(e.target.value as SynergyDomain)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm font-medium"
              >
                {SYNERGY_DOMAINS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                Zone géographique
              </label>
              <select
                value={matchRegion}
                onChange={(e) => setMatchRegion(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm font-medium"
              >
                {SENEGAL_REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {recommendedOrgs.length > 0 ? (
              recommendedOrgs.map((org) => (
                <div
                  key={org.slug}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/70 dark:bg-[#081528] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#006837]/12 text-[#006837] dark:text-emerald-300">
                        Membre INSP!R
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{org.region}</span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {org.shortName ? `${org.shortName} — ` : ""}{org.displayName}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                      {org.thematic}
                    </p>
                  </div>
                  <Link
                    href="/partenaires"
                    className="mt-3 text-xs font-bold text-[#2b99d6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Voir la fiche</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full text-sm text-slate-500 dark:text-slate-400 py-3">
                Aucun membre unique dans cette région précise : c&apos;est l&apos;occasion idéale d&apos;associer un membre national INSP!R et une organisation externe locale !
              </div>
            )}
          </div>
        </section>

        {/* FILTRES DU CATALOGUE DE SYNERGIES */}
        <section className="space-y-5">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between bg-white dark:bg-[#0b192c] p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une synergie, une organisation, un domaine..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2.5">
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Tous les domaines</option>
                {SYNERGY_DOMAINS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Toutes les zones</option>
                {SENEGAL_REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <select
                value={coalitionFilter}
                onChange={(e) => setCoalitionFilter(e.target.value as "ALL" | "MIXTE" | "MEMBRES")}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Toutes coalitions</option>
                <option value="MIXTE">Mixtes (Membres + Externes)</option>
                <option value="MEMBRES">Membres INSP!R uniquement</option>
              </select>
            </div>
          </div>

          {/* CARTES SYNERGIES */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSynergies.map((s) => {
              const st = STATUS_META[s.status];
              return (
                <article
                  key={s.id}
                  className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${st.cls}`}>
                        {st.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#006837]" />
                        {s.region}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug">
                        {s.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                        {s.summary}
                      </p>
                    </div>

                    {/* Domaines multiples */}
                    <div className="flex flex-wrap gap-1.5">
                      {s.domains.map((d) => (
                        <span
                          key={d}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#006837]/10 dark:bg-emerald-500/15 text-[#006837] dark:text-emerald-300"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    {/* Organisations membres & externes */}
                    <div className="rounded-2xl bg-slate-50 dark:bg-[#081528] border border-slate-200/70 dark:border-slate-800 p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center justify-between">
                        <span>Organisations réunies ({s.participants.length})</span>
                        <span className="text-[11px] text-[#2b99d6]">Membres &amp; Externes</span>
                      </div>
                      <div className="space-y-2">
                        {s.participants.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-start justify-between gap-2 text-xs bg-white dark:bg-[#0b192c] p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 flex-wrap">
                                <Building2 className="w-3.5 h-3.5 text-[#006837] shrink-0" />
                                <span>{p.shortName ? `${p.shortName} — ` : ""}{p.name}</span>
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {p.role}
                              </div>
                            </div>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                p.isInspirMember
                                  ? "bg-[#006837]/12 text-[#006837] dark:text-emerald-300"
                                  : "bg-[#2b99d6]/15 text-[#0369a1] dark:text-sky-300"
                              }`}
                            >
                              {p.isInspirMember ? "Membre INSP!R" : "Externe"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Objectifs */}
                    {s.objectives.length > 0 && (
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {s.objectives.map((obj, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#006837] shrink-0 mt-0.5" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {s.neededSupport && (
                      <div className="text-xs rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 text-amber-900 dark:text-amber-200 px-3.5 py-2.5">
                        <strong>Besoin de synergie :</strong> {s.neededSupport}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setJoinTarget(s)}
                      className="keep-white-text flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Rejoindre cette synergie</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyShare(s)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{copiedId === s.id ? "Copié !" : "Partager"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {/* MODAL CRÉATION D'UNE SYNERGIE INTER-ORGANISATIONS */}
      {createOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#0b192c] rounded-3xl border border-slate-200 dark:border-slate-700 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Initier une Synergie Inter-Organisations
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Associez 2+ organisations (membres INSP!R et/ou partenaires externes) sur 1 ou plusieurs domaines.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSynergy} className="space-y-5 mt-5">
              {formError && (
                <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 px-4 py-3 text-xs font-semibold">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">Titre du projet de synergie *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex. Coalition Jeunesse, Mutuelles & Agroécologie — Thiès"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">Résumé &amp; vision commune *</label>
                  <textarea
                    rows={3}
                    required
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Décrivez comment les organisations vont travailler ensemble et quel impact est visé..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Zone géographique</label>
                  <select
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
                  >
                    {SENEGAL_REGIONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Public bénéficiaire ciblé</label>
                  <input
                    type="text"
                    value={newBeneficiaries}
                    onChange={(e) => setNewBeneficiaries(e.target.value)}
                    placeholder="Ex. 500 jeunes & 20 GIE féminins"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Domaines multiples */}
              <div>
                <label className="block text-xs font-bold mb-2">
                  Domaines de collaboration (1 ou plusieurs) *
                </label>
                <div className="flex flex-wrap gap-2">
                  {SYNERGY_DOMAINS.map((d) => {
                    const active = newDomains.includes(d);
                    return (
                      <button
                        type="button"
                        key={d}
                        onClick={() => toggleDomain(d)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                          active
                            ? "keep-white-text bg-[#006837] text-white border-[#006837]"
                            : "bg-slate-50 dark:bg-[#081528] border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {active ? "✓ " : "+ "}{d}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sélection organisations MEMBRES INSP!R */}
              <div>
                <label className="block text-xs font-bold mb-2">
                  1. Organisations membres / alliées INSP!R Sénégal ({selectedMemberSlugs.length} sélectionnée(s))
                </label>
                <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50 dark:bg-[#081528]">
                  {ORGANIZATIONS.map((org) => {
                    const checked = selectedMemberSlugs.includes(org.slug);
                    return (
                      <label
                        key={org.slug}
                        className={`flex items-center gap-2 p-2 rounded-lg text-xs cursor-pointer ${
                          checked ? "bg-[#006837]/15 font-bold text-[#006837] dark:text-emerald-300" : "hover:bg-white dark:hover:bg-slate-800"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMemberSlug(org.slug)}
                        />
                        <span className="truncate">{org.shortName || org.displayName}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Ajout organisations EXTERNES / NON MEMBRES */}
              <div className="rounded-2xl border border-[#2b99d6]/30 bg-[#2b99d6]/5 p-4 space-y-3">
                <div className="text-xs font-bold text-[#0369a1] dark:text-sky-300">
                  2. Ajouter une ou plusieurs organisations externes (non membres d&apos;INSP!R Sénégal)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    value={extName}
                    onChange={(e) => setExtName(e.target.value)}
                    placeholder="Nom de l'organisation externe"
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#081528] px-3 py-2 text-xs"
                  />
                  <select
                    value={extType}
                    onChange={(e) => setExtType(e.target.value as PartnerOrgType)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#081528] px-3 py-2 text-xs"
                  >
                    {ORG_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={extRole}
                    onChange={(e) => setExtRole(e.target.value)}
                    placeholder="Rôle / apport dans la synergie"
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#081528] px-3 py-2 text-xs"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="email"
                    value={extEmail}
                    onChange={(e) => setExtEmail(e.target.value)}
                    placeholder="Email / contact (optionnel)"
                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#081528] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={addExternalPartner}
                    className="keep-white-text px-3.5 py-2 rounded-xl bg-[#2b99d6] hover:bg-[#1f82ba] text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    + Ajouter cette organisation
                  </button>
                </div>

                {externalPartners.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {externalPartners.map((ep) => (
                      <span
                        key={ep.id}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-[#081528] border border-[#2b99d6]/40"
                      >
                        <span>{ep.name} ({ep.orgType})</span>
                        <button
                          type="button"
                          onClick={() => setExternalPartners((prev) => prev.filter((x) => x.id !== ep.id))}
                          className="text-red-500 font-bold cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Objectifs clés (1 par ligne)</label>
                <textarea
                  rows={2}
                  value={newObjectives}
                  onChange={(e) => setNewObjectives(e.target.value)}
                  placeholder={"Former 200 jeunes...\nAffilier 100 % des participants à une mutuelle..."}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Appel à partenaires / besoins complémentaires</label>
                <input
                  type="text"
                  value={newNeededSupport}
                  onChange={(e) => setNewNeededSupport(e.target.value)}
                  placeholder="Ex. Recherche d'une collectivité territoriale ou d'un partenaire financier..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="keep-white-text px-5 py-2.5 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-sm font-bold cursor-pointer"
                >
                  Publier la synergie
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL REJOINDRE UNE SYNERGIE */}
      {joinTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0b192c] rounded-3xl border border-slate-200 dark:border-slate-700 max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Rejoindre la synergie</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{joinTarget.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setJoinTarget(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleJoinSynergy} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setJoinIsMember(true)}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    joinIsMember
                      ? "keep-white-text bg-[#006837] text-white border-[#006837]"
                      : "bg-slate-50 dark:bg-[#081528] border-slate-200 dark:border-slate-700"
                  }`}
                >
                  Membre INSP!R Sénégal
                </button>
                <button
                  type="button"
                  onClick={() => setJoinIsMember(false)}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    !joinIsMember
                      ? "keep-white-text bg-[#2b99d6] text-white border-[#2b99d6]"
                      : "bg-slate-50 dark:bg-[#081528] border-slate-200 dark:border-slate-700"
                  }`}
                >
                  Organisation externe (non membre)
                </button>
              </div>

              {joinIsMember ? (
                <div>
                  <label className="block text-xs font-bold mb-1">Choisir votre organisation membre</label>
                  <select
                    value={joinMemberSlug}
                    onChange={(e) => setJoinMemberSlug(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-sm"
                  >
                    {ORGANIZATIONS.map((o) => (
                      <option key={o.slug} value={o.slug}>
                        {o.shortName ? `${o.shortName} — ` : ""}{o.displayName}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Nom de votre organisation *</label>
                    <input
                      type="text"
                      required
                      value={joinExtName}
                      onChange={(e) => setJoinExtName(e.target.value)}
                      placeholder="Ex. Association Jeunesse & Climat de Ziguinchor"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Type d&apos;organisation</label>
                    <select
                      value={joinOrgType}
                      onChange={(e) => setJoinOrgType(e.target.value as PartnerOrgType)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-sm"
                    >
                      {ORG_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">Rôle / contribution proposée *</label>
                <input
                  type="text"
                  required
                  value={joinRole}
                  onChange={(e) => setJoinRole(e.target.value)}
                  placeholder="Ex. Mobilisation communautaire, co-formation, appui logistique..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Email ou téléphone de contact</label>
                <input
                  type="text"
                  value={joinEmail}
                  onChange={(e) => setJoinEmail(e.target.value)}
                  placeholder="contact@organisation.sn / +221 ..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2.5 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setJoinTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="keep-white-text px-5 py-2 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-sm font-bold cursor-pointer"
                >
                  Confirmer l&apos;adhésion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
