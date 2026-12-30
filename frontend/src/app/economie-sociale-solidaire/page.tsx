"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Sprout,
  ShieldCheck,
  Users,
  MapPin,
  Plus,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Scale,
  X,
} from "lucide-react";
import {
  SENEGAL_REGIONS,
  EssInitiative,
  loadEssInitiatives,
  saveEssInitiatives,
} from "@/lib/synergyStore";

const ESS_PILLARS: EssInitiative["pillar"][] = [
  "Mutuelles & Protection sociale",
  "Coopératives & GIE",
  "Formalisation économie informelle",
  "Finance solidaire & Tontines",
  "Économie verte & circulaire",
];

const DIAGNOSTIC_CRITERIA = [
  { id: "statut", label: "Statut juridique reconnu (Récépissé, GIE, Coopérative ou Mutuelle)", weight: 20 },
  { id: "ninea", label: "Immatriculation NINEA / Registre de commerce à jour", weight: 20 },
  { id: "mutuelle", label: "Membres affiliés à une mutuelle de santé (CSU) ou prévoyance", weight: 25 },
  { id: "compta", label: "Tenue d'une comptabilité simplifiée et gouvernance démocratique", weight: 20 },
  { id: "marche", label: "Accès à un circuit de commercialisation ou financement solidaire", weight: 15 },
] as const;

export default function EconomieSocialeSolidairePage() {
  const [initiatives, setInitiatives] = useState<EssInitiative[]>([]);
  const [pillarFilter, setPillarFilter] = useState<string>("ALL");
  const [regionFilter, setRegionFilter] = useState<string>("ALL");
  const [checkedCriteria, setCheckedCriteria] = useState<string[]>(["statut", "compta"]);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Formulaire nouvelle initiative ESS
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [isInspirMember, setIsInspirMember] = useState(false);
  const [pillar, setPillar] = useState<EssInitiative["pillar"]>("Coopératives & GIE");
  const [region, setRegion] = useState<string>("Thiès");
  const [membersCount, setMembersCount] = useState("");
  const [impact, setImpact] = useState("");
  const [description, setDescription] = useState("");
  const [needs, setNeeds] = useState("");
  const [contact, setContact] = useState("");

  useEffect(() => {
    setInitiatives(loadEssInitiatives());
  }, []);

  const maturityScore = useMemo(() => {
    return DIAGNOSTIC_CRITERIA.reduce(
      (sum, c) => (checkedCriteria.includes(c.id) ? sum + c.weight : sum),
      0
    );
  }, [checkedCriteria]);

  const maturityAdvice = useMemo(() => {
    if (maturityScore >= 80) {
      return "Structure ESS mature : prête pour les marchés publics, les cofinancements internationaux et le rôle de mentor dans une Synergie Inter-Organisations INSP!R.";
    }
    if (maturityScore >= 45) {
      return "Structure en consolidation : priorisez l'affiliation de vos membres à une mutuelle de santé (CSU) et la formalisation NINEA via les guichets d'INSP!R Sénégal.";
    }
    return "Structure émergente : rapprochez-vous de la Coordination INSP!R Sénégal ou d'un CVC local pour un accompagnement en formalisation GIE/Coopérative et gestion simplifiée.";
  }, [maturityScore]);

  const filtered = useMemo(() => {
    return initiatives.filter((i) => {
      if (pillarFilter !== "ALL" && i.pillar !== pillarFilter) return false;
      if (regionFilter !== "ALL" && i.region !== regionFilter) return false;
      return true;
    });
  }, [initiatives, pillarFilter, regionFilter]);

  const toggleCriteria = (id: string) => {
    setCheckedCriteria((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddEss = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organization.trim() || !description.trim()) return;
    const created: EssInitiative = {
      id: `ess-${Date.now()}`,
      name: name.trim(),
      organization: organization.trim(),
      isInspirMember,
      pillar,
      region,
      membersCount: membersCount.trim() || "Collectif local",
      impact: impact.trim() || "Création de valeur sociale et solidarité territoriale",
      description: description.trim(),
      needs: needs.trim() || undefined,
      contact: contact.trim() || "coordination@inspir.sn",
    };
    const next = [created, ...initiatives];
    setInitiatives(next);
    saveEssInitiatives(next);
    setModalOpen(false);
    setName("");
    setOrganization("");
    setMembersCount("");
    setImpact("");
    setDescription("");
    setNeeds("");
    setContact("");
    setToast("Initiative ESS référencée dans l'observatoire INSP!R Sénégal !");
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="min-h-screen bg-[#f6f9fb] dark:bg-[#050d1a] text-slate-800 dark:text-slate-100 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#006837] text-white text-sm font-semibold shadow-xl">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#005a30] via-[#067a44] to-[#1e6d99] text-white py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wide mb-5">
            <Sprout className="w-4 h-4" />
            <span>Pôle ESS · Solidarité, Formalisation &amp; Transition Juste</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Économie Sociale &amp; Solidaire (ESS)
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Mettre l&apos;humain et la solidarité au cœur de l&apos;économie sénégalaise : <strong>mutuelles de santé</strong>, <strong>coopératives et GIE</strong>, <strong>formalisation de l&apos;économie informelle</strong>, finance solidaire et emplois verts durables.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#006837] hover:bg-emerald-50 font-bold text-sm shadow-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Référencer une initiative ESS</span>
              </button>
              <Link
                href="/synergies"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm"
              >
                <span>Créer une synergie ESS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
            {[
              { label: "Initiatives ESS référencées", value: initiatives.length, icon: Sprout },
              { label: "Piliers ESS couverts", value: ESS_PILLARS.length, icon: Scale },
              { label: "Gouvernance démocratique", value: "1 membre = 1 voix", icon: Users },
              { label: "Cadre juridique Sénégal", value: "Loi d'orientation ESS", icon: ShieldCheck },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl bg-white/12 border border-white/20 p-4 sm:p-5">
                <k.icon className="w-5 h-5 text-emerald-200 mb-2" />
                <div className="text-xl sm:text-2xl font-black">{k.value}</div>
                <div className="text-xs sm:text-sm text-white/85 font-medium mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-10">
        {/* DIAGNOSTIC INTELLIGENT MATURITÉ & FORMALISATION ESS */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#006837] dark:text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>Auto-Diagnostic Intelligent · GIE, Coopérative ou Mutuelle</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Évaluez le niveau de formalisation et de protection sociale de votre structure ESS
              </h2>
              <div className="space-y-2.5">
                {DIAGNOSTIC_CRITERIA.map((c) => {
                  const checked = checkedCriteria.includes(c.id);
                  return (
                    <label
                      key={c.id}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? "bg-[#006837]/10 border-[#006837]/40"
                          : "bg-slate-50 dark:bg-[#081528] border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCriteria(c.id)}
                        />
                        <span>{c.label}</span>
                      </span>
                      <span className="text-xs font-bold text-[#006837] dark:text-emerald-400 shrink-0">
                        +{c.weight} pts
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-[#081528] border border-slate-200 dark:border-slate-700 p-6 text-center space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Score de maturité ESS
              </div>
              <div className="text-5xl font-black text-[#006837] dark:text-emerald-400">
                {maturityScore} <span className="text-xl text-slate-400">/ 100</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#006837] to-[#2b99d6] transition-all duration-300"
                  style={{ width: `${maturityScore}%` }}
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-left">
                {maturityAdvice}
              </p>
              <Link
                href="/synergies"
                className="keep-white-text w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-xs sm:text-sm font-bold"
              >
                <span>Rejoindre une synergie d&apos;accompagnement</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* OBSERVATOIRE DES INITIATIVES ESS */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#0b192c] p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Initiatives &amp; modèles ESS au Sénégal ({filtered.length})
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <select
                value={pillarFilter}
                onChange={(e) => setPillarFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Tous les piliers ESS</option>
                {ESS_PILLARS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Toutes les régions</option>
                {SENEGAL_REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#006837]/12 text-[#006837] dark:text-emerald-300">
                      {item.pillar}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#2b99d6]" />
                      {item.region}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug">
                    {item.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#2b99d6]">
                    {item.organization} · {item.membersCount}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/30 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                    <strong>Impact social :</strong> {item.impact}
                  </div>
                  {item.needs && (
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/30 p-3 text-xs text-amber-900 dark:text-amber-200">
                      <strong>Besoins de partenariat :</strong> {item.needs}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.isInspirMember ? "Membre INSP!R" : "Acteur ESS externe"}
                  </span>
                  <Link
                    href="/synergies"
                    className="text-xs font-bold text-[#006837] dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Proposer une synergie</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* MODAL RÉFÉRENCER UNE INITIATIVE ESS */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#0b192c] rounded-3xl border border-slate-200 dark:border-slate-700 max-w-xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Référencer une initiative ESS
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddEss} className="space-y-3.5 mt-4">
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom de l'initiative / coopérative / mutuelle *" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm" />
              <input type="text" required value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Structure porteuse *" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm" />
              <label className="flex items-center gap-2 text-xs font-semibold">
                <input type="checkbox" checked={isInspirMember} onChange={(e) => setIsInspirMember(e.target.checked)} />
                <span>Organisation membre ou alliée d&apos;INSP!R Sénégal</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select value={pillar} onChange={(e) => setPillar(e.target.value as EssInitiative["pillar"])} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm">
                  {ESS_PILLARS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
                <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm">
                  {SENEGAL_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="text" value={membersCount} onChange={(e) => setMembersCount(e.target.value)} placeholder="Effectif (ex. 120 membres)" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm" />
                <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Contact / Email" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm" />
              </div>
              <input type="text" value={impact} onChange={(e) => setImpact(e.target.value)} placeholder="Impact social clé" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2 text-sm" />
              <textarea rows={3} required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Présentation de l'initiative ESS *" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm" />
              <input type="text" value={needs} onChange={(e) => setNeeds(e.target.value)} placeholder="Besoins d'appui ou de synergie (optionnel)" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2 text-sm" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer">Annuler</button>
                <button type="submit" className="keep-white-text px-5 py-2 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-sm font-bold cursor-pointer">Référencer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
