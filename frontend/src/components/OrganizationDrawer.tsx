"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CATEGORY_LABELS,
  ORGANIZATIONS,
  type Organization,
} from "@/lib/organizations";
import { ACTIVITIES_ARTICLES } from "@/lib/bulletinsData";

interface OrganizationDrawerProps {
  org: Organization | null;
  onClose: () => void;
  onSelectOrg?: (org: Organization) => void;
}

export default function OrganizationDrawer({
  org,
  onClose,
  onSelectOrg,
}: OrganizationDrawerProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setContactOpen(false);
    setSent(false);
  }, [org]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (org) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [org, onClose]);

  if (!org) return null;

  const relatedOrgs = ORGANIZATIONS.filter((o) => org.relatedSlugs.includes(o.slug));
  const relatedActivities = ACTIVITIES_ARTICLES.filter((a) =>
    a.orgsInvolved.includes(org.slug)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white dark:bg-[#0b192e] text-slate-900 dark:text-white border-l border-slate-200 dark:border-white/20 h-full overflow-y-auto p-4 sm:p-7 shadow-2xl"
        aria-label={`Fiche détaillée de ${org.name}`}
      >
        {/* En-tête fiche */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/15">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-[#f4f7f9] dark:bg-[#1b3554] border border-slate-200 dark:border-white/25 flex items-center justify-center p-2 shrink-0">
              {org.logoUrl ? (
                <img
                  src={org.logoUrl}
                  alt={org.name}
                  className="max-h-14 max-w-16 object-contain bg-white rounded px-1.5 py-1"
                />
              ) : (
                <div className="w-14 h-14 rounded-full border-2 border-[#006837]/40 dark:border-white/90 bg-white dark:bg-[#122b46] flex items-center justify-center">
                  <span className="text-[#006837] dark:text-[#2dd4bf] font-black text-lg">
                    {org.initials}
                  </span>
                </div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#006837]/10 text-[#006837] dark:bg-[#0d5c46] dark:text-[#4ade80] border border-[#006837]/25">
                  {CATEGORY_LABELS[org.category]}
                </span>
                {org.shortName && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#f4f7f9] dark:bg-white/10 text-slate-700 dark:text-teal-200">
                    Sigle : {org.shortName}
                  </span>
                )}
                {org.joinedYear && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    • Réseau depuis {org.joinedYear}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                {org.name}
              </h2>
              <p className="text-xs text-[#006837] dark:text-teal-300 mt-1 font-medium">
                {org.region}, {org.thematic}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full w-9 h-9 bg-[#f4f7f9] dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 flex items-center justify-center text-slate-700 dark:text-slate-200"
            aria-label="Fermer la fiche"
          >
            ✕
          </button>
        </div>

        {/* Statut validation si applicable */}
        {org.needsValidation && (
          <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-400/40 px-4 py-3 text-xs text-amber-800 dark:text-amber-200">
            <strong>Note du cahier des charges :</strong> Organisme recensé dans les activités du réseau ; catégorie finale (allié ou partenaire) et logo officiel à faire confirmer par la coordination d&apos;INSP!R Sénégal.
          </div>
        )}

        {/* Contenu principal */}
        <div className="space-y-6 mt-6">
          <div>
            <h3 className="text-xs font-bold text-[#006837] dark:text-teal-400 mb-2">
              Présentation et rôle dans le réseau
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
              {org.description}
            </p>
          </div>

          <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#132946] border border-slate-200/80 dark:border-white/15 p-4">
            <h3 className="text-xs font-bold text-[#006837] dark:text-emerald-400 mb-1.5">
              Mission principale
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
              {org.mission}
            </p>
            {org.thematicGroup && (
              <p className="text-xs text-[#2b99d6] dark:text-teal-300 mt-2">
                <strong>Groupe thématique INSP!R :</strong> {org.thematicGroup}
              </p>
            )}
          </div>

          {/* Présidence / Direction de l'organisation */}
          {org.president && (
            <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#132946]/90 border border-slate-200/80 dark:border-white/15 p-4 flex items-center gap-4">
              {org.president.photoUrl ? (
                <img
                  src={org.president.photoUrl}
                  alt={org.president.name}
                  className="w-14 h-14 rounded-full object-cover object-top border-2 border-[#006837] shrink-0 shadow-sm"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#006837]/15 text-[#006837] dark:text-emerald-400 font-black text-xl flex items-center justify-center shrink-0 border border-[#006837]/30">
                  {org.president.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="text-xs text-[#006837] dark:text-emerald-400 font-bold uppercase tracking-wider">
                  Présidence / Direction générale
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {org.president.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300">{org.president.role}</p>
              </div>
            </div>
          )}

          {/* Personne focale / Représentation INSP!R si renseignée */}
          {org.focalPoint && (
            <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#132946]/80 border border-slate-200/80 dark:border-white/15 p-4 flex items-center gap-4">
              {org.focalPoint.photoUrl ? (
                <img
                  src={org.focalPoint.photoUrl}
                  alt={org.focalPoint.name}
                  className="w-14 h-14 rounded-full object-cover object-top border-2 border-[#2b99d6] shrink-0 shadow-sm"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#2b99d6]/15 text-[#2b99d6] dark:text-sky-400 font-black text-xl flex items-center justify-center shrink-0 border border-[#2b99d6]/30">
                  {org.focalPoint.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="text-xs text-[#2b99d6] dark:text-sky-400 font-bold uppercase tracking-wider">
                  Représentation &amp; Point focal INSP!R
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {org.focalPoint.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300">{org.focalPoint.role}</p>
              </div>
            </div>
          )}

          {/* Sources officielles, liens & coordonnées */}
          <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#10223b] border border-slate-200/80 dark:border-white/15 p-4 space-y-2.5 text-sm">
            <h3 className="text-xs font-bold text-[#006837] dark:text-teal-400 mb-2">
              Liens officiels, source du logo et coordonnées
            </h3>
            {org.address && (
              <p className="text-slate-600 dark:text-slate-300 text-xs">
                <strong className="text-slate-900 dark:text-white">Adresse :</strong> {org.address}
              </p>
            )}
            {org.phone && (
              <p className="text-slate-600 dark:text-slate-300 text-xs">
                <strong className="text-slate-900 dark:text-white">Téléphone :</strong> {org.phone}
              </p>
            )}
            {org.email && (
              <p className="text-slate-600 dark:text-slate-300 text-xs">
                <strong className="text-slate-900 dark:text-white">Courriel :</strong> {org.email}
              </p>
            )}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {org.website && (
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="keep-white-text inline-flex items-center gap-1.5 rounded-full bg-[#006837] hover:bg-[#00542c] text-white px-4 py-2 text-xs font-bold transition-colors"
                >
                  <span>{org.sourceLabel}</span>
                  <span>↗</span>
                </a>
              )}
              {org.secondaryUrl && (
                <a
                  href={org.secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-white/10 hover:bg-slate-100 text-slate-700 dark:text-teal-200 border border-slate-200 dark:border-white/20 px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <span>{org.secondaryLabel || "Document officiel"}</span>
                  <span>↗</span>
                </a>
              )}
              <Link
                href={org.slug === "inspir-senegal" ? "/mot-du-president" : `/partenaires/${org.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#006837]/10 hover:bg-[#006837]/20 text-[#006837] dark:text-teal-200 border border-[#006837]/25 px-4 py-2 text-xs font-semibold transition-colors"
              >
                {org.slug === "inspir-senegal"
                  ? "Voir la présidence et l'équipe"
                  : "Ouvrir la page dédiée complète"}
              </Link>
              <Link
                href={`/carte?org=${org.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2b99d6]/12 hover:bg-[#2b99d6]/20 text-[#1d7fb8] dark:text-sky-200 border border-[#2b99d6]/30 px-4 py-2 text-xs font-semibold transition-colors"
              >
                Voir sur la carte du réseau
              </Link>
            </div>
          </div>

          {/* Activités & Bulletins liés */}
          {relatedActivities.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-[#006837] dark:text-teal-400 mb-3">
                Activités et bulletins impliquant {org.shortName || org.name} ({relatedActivities.length})
              </h3>
              <div className="space-y-2.5">
                {relatedActivities.slice(0, 4).map((act) => (
                  <Link
                    key={act.id}
                    href={`/actualites?article=${act.slug}`}
                    onClick={onClose}
                    className="block rounded-xl bg-[#f4f7f9] dark:bg-[#132946]/70 hover:bg-slate-200/70 dark:hover:bg-[#19355a] border border-slate-200/80 dark:border-white/10 p-3 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#006837] dark:text-emerald-300 font-semibold mb-1">
                      <span>{act.dateLabel}</span>
                      <span>{act.bulletinSource}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                      {act.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Interconnexions dans le réseau */}
          {relatedOrgs.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-[#006837] dark:text-teal-400 mb-2.5">
                Organismes interconnectés dans le réseau
              </h3>
              <div className="flex flex-wrap gap-2">
                {relatedOrgs.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => onSelectOrg?.(rel)}
                    className="rounded-full bg-[#f4f7f9] dark:bg-white/10 hover:bg-[#006837]/15 border border-slate-200 dark:border-white/15 hover:border-[#006837] px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {rel.shortName || rel.displayName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Bouton et formulaire « Contacter cette organisation » */}
          <div className="pt-4 border-t border-slate-200 dark:border-white/15">
            {!contactOpen ? (
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3 px-5 text-sm shadow-xs transition-all"
              >
                Contacter cette organisation via INSP!R Sénégal
              </button>
            ) : sent ? (
              <div className="rounded-xl bg-[#006837]/10 border border-[#006837]/30 p-4 text-center text-sm text-[#006837] dark:text-emerald-200">
                ✓ Votre message destiné à <strong>{org.name}</strong> a bien été transmis au secrétariat d&apos;INSP!R Sénégal.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-3 bg-[#f4f7f9] dark:bg-[#132946] p-4 rounded-xl border border-slate-200 dark:border-white/15"
              >
                <p className="text-xs font-bold text-[#006837] dark:text-teal-300">
                  Message adressé au point focal de {org.shortName || org.name}
                </p>
                <input
                  type="text"
                  required
                  placeholder="Votre nom et prénom"
                  className="w-full rounded-lg bg-white dark:bg-[#0b192e] border border-slate-200 dark:border-white/20 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
                <input
                  type="email"
                  required
                  placeholder="Votre adresse courriel"
                  className="w-full rounded-lg bg-white dark:bg-[#0b192e] border border-slate-200 dark:border-white/20 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
                <textarea
                  rows={3}
                  required
                  placeholder={`Votre message ou demande de partenariat pour ${org.shortName || org.name}…`}
                  className="w-full rounded-lg bg-white dark:bg-[#0b192e] border border-slate-200 dark:border-white/20 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="keep-white-text rounded-lg bg-[#006837] hover:bg-[#00542c] text-white px-4 py-2 text-xs font-bold"
                  >
                    Envoyer
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    className="rounded-lg bg-white dark:bg-white/10 hover:bg-slate-200 text-slate-700 dark:text-slate-300 px-4 py-2 text-xs border border-slate-200 dark:border-transparent"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
