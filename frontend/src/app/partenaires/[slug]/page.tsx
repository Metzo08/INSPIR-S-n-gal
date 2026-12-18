'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CATEGORY_LABELS,
  getOrganizationBySlug,
} from '@/lib/organizations';
import { ACTIVITIES_ARTICLES } from '@/lib/bulletinsData';
import PartnerCard from '@/components/PartnerCard';
import {
  ArrowLeft,
  ExternalLink,
  Send,
  CheckCircle2,
} from 'lucide-react';

export default function OrganizationDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || '';
  const org = getOrganizationBySlug(slug);
  const [contactSent, setContactSent] = useState(false);

  if (!org) {
    return (
      <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white py-20 px-4 text-center space-y-4">
        <h1 className="text-3xl font-extrabold">Organisme introuvable</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Cet organisme n&apos;existe pas ou a été déplacé.
        </p>
        <Link
          href="/partenaires"
          className="keep-white-text inline-flex items-center gap-2 rounded-xl bg-[#006837] text-white font-bold px-5 py-2.5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l&apos;annuaire des 21 organismes
        </Link>
      </div>
    );
  }

  const relatedActivities = ACTIVITIES_ARTICLES.filter((a) =>
    a.orgsInvolved.includes(org.slug)
  );
  const relatedOrgs = org.relatedSlugs
    .map((s) => getOrganizationBySlug(s))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white py-12">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/partenaires"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#006837] dark:text-[#19c37d] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux 21 organismes (partenaires, membres actifs et alliés)
          </Link>
          <Link
            href="/carte"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#006837]/50"
          >
            Voir sur la carte interactive →
          </Link>
        </div>

        {/* Hero Fiche Dédiée */}
        <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#243f66] p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Logo / Initials Box */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-[#f4f7f9] dark:bg-[#18314d]/90 border border-slate-200/70 dark:border-white/15 p-8 min-h-[210px]">
              {org.logoUrl ? (
                <div className="bg-white rounded-xl p-4 max-h-36 max-w-full flex items-center justify-center shadow-xs">
                  <img
                    src={org.logoUrl}
                    alt={org.name}
                    className="max-h-28 max-w-[260px] object-contain"
                  />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full border-2 border-[#006837]/40 dark:border-white bg-white dark:bg-[#10243d] flex items-center justify-center shadow-2xs">
                  <span className="text-3xl font-extrabold tracking-tight text-[#006837] dark:text-[#38bdf8]">
                    {org.initials}
                  </span>
                </div>
              )}

              <div className="mt-4 text-center">
                <span className="inline-block rounded-full bg-[#006837]/10 text-[#006837] dark:bg-[#0d5c46] dark:text-[#4ade80] border border-[#006837]/20 px-4 py-1 text-xs font-extrabold">
                  {CATEGORY_LABELS[org.category]}
                </span>
              </div>
            </div>

            {/* Identity & Links */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[#006837]/10 text-[#006837] dark:text-[#19c37d] font-bold px-3 py-1">
                  {org.thematicGroup || 'Réseau INSP!R Sénégal'}
                </span>
                <span className="rounded-full bg-[#f4f7f9] dark:bg-[#06101e] text-slate-700 dark:text-slate-300 font-semibold px-3 py-1 border border-slate-200 dark:border-[#1e3557]">
                  {org.region}
                </span>
                {org.joinedYear && (
                  <span className="text-slate-500 dark:text-slate-400">Membre ou allié depuis {org.joinedYear}</span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {org.displayName}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 leading-relaxed">
                {org.description}
              </p>

              {/* Official Source Links */}
              <div className="pt-2 flex flex-wrap gap-3">
                {org.website && (
                  <a
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="keep-white-text inline-flex items-center gap-2 rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    {org.sourceLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {org.secondaryUrl && (
                  <a
                    href={org.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#f4f7f9] dark:bg-[#10223b] hover:bg-slate-200/70 dark:hover:bg-[#173052] border border-slate-200 dark:border-[#244169] text-slate-800 dark:text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors"
                  >
                    {org.secondaryLabel || 'Document officiel'} ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Mission, Thematic & Related Activities */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Mission et domaines d&apos;intervention au sein d&apos;INSP!R Sénégal
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">{org.mission}</p>
              <div className="rounded-xl bg-[#f4f7f9] dark:bg-[#071222] border border-slate-200/70 dark:border-[#192e4b] p-4">
                <div className="text-xs font-bold text-[#006837] dark:text-[#19c37d] mb-1">
                  Axe thématique principal
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{org.thematic}</div>
              </div>
            </div>

            {/* Activités conjointes dans les Bulletins N°3 et N°4 */}
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Activités et projets menés avec INSP!R Sénégal ({relatedActivities.length})
              </h2>
              {relatedActivities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedActivities.map((act) => (
                    <Link
                      key={act.id}
                      href="/actualites"
                      className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] hover:border-[#006837]/50 overflow-hidden flex flex-col transition-all shadow-2xs"
                    >
                      <img
                        src={act.image}
                        alt={act.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center gap-2 text-[11px] text-[#006837] dark:text-[#19c37d] font-bold">
                          {act.dateLabel} • {act.bulletinSource}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                          {act.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{act.excerpt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Participation aux ateliers nationaux de concertation et aux groupes thématiques d&apos;INSP!R Sénégal.
                </p>
              )}
            </div>

            {/* Organismes reliés */}
            {relatedOrgs.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Synergies dans l&apos;écosystème ({relatedOrgs.length} organismes connectés)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedOrgs.slice(0, 4).map((ro) => (
                    <PartnerCard key={ro.slug} org={ro} showDetailsFooter={true} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: President, Focal Point & Contact Form */}
          <div className="lg:col-span-4 space-y-6">
            {org.president && (
              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-5 flex items-center gap-4 shadow-2xs">
                {org.president.photoUrl ? (
                  <img
                    src={org.president.photoUrl}
                    alt={org.president.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#006837] shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-[#006837]/15 text-[#006837] dark:text-emerald-400 font-black text-2xl flex items-center justify-center shrink-0 border border-[#006837]/30">
                    {org.president.name.charAt(0)}
                  </div>
                )}
                <div>
                  <span className="text-[11px] font-bold text-[#006837] dark:text-[#19c37d] uppercase tracking-wider">
                    Présidence / Direction
                  </span>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{org.president.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{org.president.role}</div>
                </div>
              </div>
            )}

            {org.focalPoint && (
              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-5 flex items-center gap-4 shadow-2xs">
                {org.focalPoint.photoUrl ? (
                  <img
                    src={org.focalPoint.photoUrl}
                    alt={org.focalPoint.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#2b99d6] shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-[#2b99d6]/15 text-[#2b99d6] dark:text-sky-400 font-black text-2xl flex items-center justify-center shrink-0 border border-[#2b99d6]/30">
                    {org.focalPoint.name.charAt(0)}
                  </div>
                )}
                <div>
                  <span className="text-[11px] font-bold text-[#2b99d6] dark:text-sky-400 uppercase tracking-wider">
                    Représentant &amp; Point focal
                  </span>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{org.focalPoint.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{org.focalPoint.role}</div>
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Coordonnées et contact direct
              </h3>
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {org.address && (
                  <div>
                    <strong className="text-slate-900 dark:text-white">Adresse : </strong>
                    <span>{org.address}</span>
                  </div>
                )}
                {org.phone && (
                  <div>
                    <strong className="text-slate-900 dark:text-white">Téléphone : </strong>
                    <span>{org.phone}</span>
                  </div>
                )}
                {org.email && (
                  <div>
                    <strong className="text-slate-900 dark:text-white">Courriel : </strong>
                    <span>{org.email}</span>
                  </div>
                )}
              </div>

              {contactSent ? (
                <div className="rounded-xl bg-[#006837]/10 border border-[#006837]/30 p-4 text-center space-y-1">
                  <CheckCircle2 className="w-6 h-6 text-[#006837] mx-auto" />
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Message transmis</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    La coordination d&apos;INSP!R Sénégal a bien reçu votre demande concernant {org.shortName || org.name}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                  }}
                  className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-[#162944]"
                >
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Écrire à {org.shortName || org.displayName}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Votre nom"
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Votre courriel"
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Votre message ou proposition de partenariat..."
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-2.5 text-xs flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Envoyer
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
