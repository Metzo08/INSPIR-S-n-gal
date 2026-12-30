"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Compass,
  MapPin,
  Clock,
  Users,
  Plus,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";
import {
  SENEGAL_REGIONS,
  YouthOpportunity,
  loadYouthOpportunities,
  saveYouthOpportunities,
} from "@/lib/synergyStore";

const YOUTH_PROFILES = [
  {
    id: "diplome",
    label: "Jeune diplômé(e) en recherche d'expérience",
    recommendation:
      "Priorisez nos stages d'immersion au sein des 25 organisations membres d'INSP!R Sénégal et nos formations numériques pour renforcer votre employabilité immédiate.",
    suggestedType: "Stage & Apprentissage",
  },
  {
    id: "informel",
    label: "Jeune artisan / travailleur du secteur informel",
    recommendation:
      "Rejoignez nos parcours de formalisation (GIE/NINEA), sécurité au travail et affiliation mutuelle de santé pour sécuriser votre activité et accéder aux marchés.",
    suggestedType: "Insertion Emploi",
  },
  {
    id: "porteur",
    label: "Porteur de projet / entrepreneur vert ou social",
    recommendation:
      "Intégrez notre incubateur agroécologie & ESS pour structurer votre business plan, obtenir un mentorat terrain et accéder à la finance solidaire.",
    suggestedType: "Mentorat & Entrepreneuriat",
  },
  {
    id: "reconversion",
    label: "En reconversion vers un métier porteur",
    recommendation:
      "Choisissez une formation qualifiante courte (6 à 8 semaines) avec stage garanti et couverture santé mutuelle incluse.",
    suggestedType: "Formation qualifiante",
  },
] as const;

export default function EmployabiliteJeunesPage() {
  const [items, setItems] = useState<YouthOpportunity[]>([]);
  const [sectorFilter, setSectorFilter] = useState<string>("ALL");
  const [regionFilter, setRegionFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [profileId, setProfileId] = useState<string>("diplome");
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Formulaire nouvelle opportunité Jeunes
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [isInspirMember, setIsInspirMember] = useState(true);
  const [type, setType] = useState<YouthOpportunity["type"]>("Formation qualifiante");
  const [sector, setSector] = useState<YouthOpportunity["sector"]>("Numérique & Tech");
  const [region, setRegion] = useState<string>("Dakar");
  const [duration, setDuration] = useState("");
  const [spots, setSpots] = useState("30");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");

  useEffect(() => {
    setItems(loadYouthOpportunities());
  }, []);

  const activeProfile = YOUTH_PROFILES.find((p) => p.id === profileId) || YOUTH_PROFILES[0];

  const filtered = useMemo(() => {
    return items.filter((o) => {
      if (sectorFilter !== "ALL" && o.sector !== sectorFilter) return false;
      if (regionFilter !== "ALL" && o.region !== regionFilter) return false;
      if (typeFilter !== "ALL" && o.type !== typeFilter) return false;
      return true;
    });
  }, [items, sectorFilter, regionFilter, typeFilter]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim() || !description.trim()) return;
    const created: YouthOpportunity = {
      id: `y-${Date.now()}`,
      title: title.trim(),
      organization: organization.trim(),
      isInspirMember,
      type,
      sector,
      region,
      duration: duration.trim() || "À définir",
      deadline: "Candidatures ouvertes",
      spots: Math.max(1, Number(spots) || 20),
      description: description.trim(),
      benefits: ["Accompagnement terrain", "Réseau INSP!R Sénégal"],
      contact: contact.trim() || "coordination@inspir.sn",
    };
    const next = [created, ...items];
    setItems(next);
    saveYouthOpportunities(next);
    setModalOpen(false);
    setTitle("");
    setOrganization("");
    setDuration("");
    setDescription("");
    setContact("");
    setToast("Opportunité jeunesse ajoutée au portail !");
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
      <section className="bg-gradient-to-br from-[#0b4f7c] via-[#1b76b0] to-[#006837] text-white py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wide mb-5">
            <GraduationCap className="w-4 h-4" />
            <span>Axe Stratégique 2027-2031 · Jeunesse &amp; Travail Décent</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Employabilité &amp; Insertion des Jeunes
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
                Former, accompagner et insérer durablement les jeunes Sénégalais vers des <strong>emplois décents</strong>, avec une <strong>protection sociale intégrée</strong> grâce aux synergies entre les organisations membres d&apos;INSP!R et nos partenaires externes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="keep-white-text inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0b4f7c] hover:bg-sky-50 font-bold text-sm shadow-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publier un dispositif jeune</span>
              </button>
              <Link
                href="/synergies"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm"
              >
                <span>Synergies Inter-Organisations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
            {[
              { label: "Dispositifs actifs", value: items.length, icon: Briefcase },
              { label: "Places ouvertes", value: items.reduce((a, b) => a + b.spots, 0), icon: Users },
              { label: "Couverture santé liée", value: "100 % CSU", icon: CheckCircle2 },
              { label: "Couverture territoriale", value: "14 régions", icon: MapPin },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl bg-white/12 border border-white/20 p-4 sm:p-5">
                <k.icon className="w-5 h-5 text-sky-200 mb-2" />
                <div className="text-2xl sm:text-3xl font-black">{k.value}</div>
                <div className="text-xs sm:text-sm text-white/85 font-medium mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 space-y-10">
        {/* ORIENTEUR INTELLIGENT PARCOURS JEUNE */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2b99d6]">
            <Sparkles className="w-4 h-4" />
            <span>Orienteur Intelligent · Parcours Jeune</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 mb-5">
            Sélectionnez votre profil pour identifier le meilleur dispositif
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            {YOUTH_PROFILES.map((p) => {
              const active = p.id === profileId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setProfileId(p.id);
                    setTypeFilter(p.suggestedType);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? "bg-[#2b99d6]/12 border-[#2b99d6] ring-2 ring-[#2b99d6]/25"
                      : "bg-slate-50 dark:bg-[#081528] border-slate-200 dark:border-slate-700 hover:border-[#2b99d6]/50"
                  }`}
                >
                  <Compass className={`w-5 h-5 mb-2 ${active ? "text-[#2b99d6]" : "text-slate-400"}`} />
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{p.label}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#006837]/8 dark:bg-emerald-500/10 border border-[#006837]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="text-[#006837] dark:text-emerald-300">Parcours recommandé : </strong>
              {activeProfile.recommendation}
            </div>
            <button
              type="button"
              onClick={() => setTypeFilter("ALL")}
              className="text-xs font-bold text-[#2b99d6] hover:underline shrink-0 cursor-pointer"
            >
              Afficher tous les dispositifs
            </button>
          </div>
        </section>

        {/* FILTRES + CATALOGUE */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#0b192c] p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Programmes, formations &amp; passerelles emploi ({filtered.length})
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Tous types</option>
                <option value="Formation qualifiante">Formation qualifiante</option>
                <option value="Stage & Apprentissage">Stage &amp; Apprentissage</option>
                <option value="Mentorat & Entrepreneuriat">Mentorat &amp; Entrepreneuriat</option>
                <option value="Insertion Emploi">Insertion Emploi</option>
              </select>
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Toutes filières</option>
                <option value="Numérique & Tech">Numérique &amp; Tech</option>
                <option value="Agroécologie & Métiers verts">Agroécologie &amp; Métiers verts</option>
                <option value="Artisanat & BTP">Artisanat &amp; BTP</option>
                <option value="ESS & Mutuelles">ESS &amp; Mutuelles</option>
                <option value="Services & Gestion">Services &amp; Gestion</option>
              </select>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="ALL">Toutes zones</option>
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
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#2b99d6]/15 text-[#0369a1] dark:text-sky-300">
                      {item.type}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {item.sector}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#006837] dark:text-emerald-400">
                    Porté par : {item.organization} ({item.isInspirMember ? "Membre INSP!R" : "Partenaire externe"})
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#006837]" /> {item.region}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#2b99d6]" /> {item.duration}</span>
                    <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5 text-amber-500" /> {item.spots} places</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.benefits.map((b, i) => (
                      <span key={i} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                        ✓ {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500">{item.deadline}</span>
                  <div className="flex gap-2">
                    <Link
                      href="/contact"
                      className="keep-white-text inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-xs font-bold"
                    >
                      <span>Postuler / S&apos;inscrire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* MODAL AJOUT DISPOSITIF JEUNE */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#0b192c] rounded-3xl border border-slate-200 dark:border-slate-700 max-w-xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Publier une formation, un stage ou un mentorat
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePublish} className="space-y-3.5 mt-4">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Intitulé du programme / stage *"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Organisation porteuse (membre INSP!R ou externe) *"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
              />
              <label className="flex items-center gap-2 text-xs font-semibold">
                <input type="checkbox" checked={isInspirMember} onChange={(e) => setIsInspirMember(e.target.checked)} />
                <span>Organisation membre ou alliée d&apos;INSP!R Sénégal</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select value={type} onChange={(e) => setType(e.target.value as YouthOpportunity["type"])} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm">
                  <option value="Formation qualifiante">Formation qualifiante</option>
                  <option value="Stage & Apprentissage">Stage &amp; Apprentissage</option>
                  <option value="Mentorat & Entrepreneuriat">Mentorat &amp; Entrepreneuriat</option>
                  <option value="Insertion Emploi">Insertion Emploi</option>
                </select>
                <select value={sector} onChange={(e) => setSector(e.target.value as YouthOpportunity["sector"])} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm">
                  <option value="Numérique & Tech">Numérique &amp; Tech</option>
                  <option value="Agroécologie & Métiers verts">Agroécologie &amp; Métiers verts</option>
                  <option value="Artisanat & BTP">Artisanat &amp; BTP</option>
                  <option value="ESS & Mutuelles">ESS &amp; Mutuelles</option>
                  <option value="Services & Gestion">Services &amp; Gestion</option>
                </select>
                <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm">
                  {SENEGAL_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Durée (ex. 8 semaines)" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" min="1" value={spots} onChange={(e) => setSpots(e.target.value)} placeholder="Places" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm" />
                <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email ou téléphone" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3 py-2 text-sm" />
              </div>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description du programme, prérequis et débouchés *"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081528] px-3.5 py-2.5 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer">Annuler</button>
                <button type="submit" className="keep-white-text px-5 py-2 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white text-sm font-bold cursor-pointer">Publier</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
