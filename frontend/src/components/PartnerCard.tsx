"use client";

import { CATEGORY_LABELS, type Organization } from "@/lib/organizations";

interface PartnerCardProps {
  org: Organization;
  onSelect?: (org: Organization) => void;
  showDetailsFooter?: boolean;
}

const BADGE_STYLES: Record<Organization["category"], string> = {
  ALLIE: "bg-[#006837]/10 text-[#006837] border-[#006837]/25 dark:bg-[#0d5c46] dark:text-[#4ade80] dark:border-[#10b981]/40",
  MEMBRE_ACTIF: "bg-[#006837] text-white border-[#006837] keep-white-text",
  PARTENAIRE: "bg-[#2b99d6]/12 text-[#1d7fb8] border-[#2b99d6]/30 dark:bg-[#0c4a6e] dark:text-[#7dd3fc] dark:border-[#38bdf8]/40",
  INSTITUTIONNEL: "bg-slate-100 text-slate-700 border-slate-300 dark:bg-[#1e3a5f] dark:text-[#93c5fd] dark:border-[#60a5fa]/40",
};

export default function PartnerCard({ org, onSelect, showDetailsFooter = true }: PartnerCardProps) {
  return (
    <div
      onClick={() => onSelect?.(org)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(e) => {
        if (onSelect && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect(org);
        }
      }}
      className="group relative rounded-2xl border border-slate-200/90 dark:border-white/25 bg-white dark:bg-[#0e2038] p-5 shadow-2xs hover:shadow-md hover:border-[#006837]/50 dark:hover:border-teal-400 transition-all duration-200 flex flex-col justify-between min-h-[230px] cursor-pointer text-left"
    >
      {/* Zone supérieure : bandeau logo ou cercle d'initiales */}
      <div className="w-full h-28 rounded-xl bg-[#f4f7f9] dark:bg-[#18314d]/90 border border-slate-200/70 dark:border-white/10 flex items-center justify-center px-5 py-3 mb-4 overflow-hidden">
        {org.logoUrl ? (
          <div className="bg-white rounded-lg px-3.5 py-2 max-h-[76px] max-w-[240px] w-auto flex items-center justify-center shadow-2xs group-hover:scale-[1.03] transition-transform">
            <img
              src={org.logoUrl}
              alt={org.name}
              className="max-h-[60px] max-w-[215px] w-auto object-contain"
            />
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full border-2 border-[#006837]/35 dark:border-white/90 bg-white dark:bg-[#10243d] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
            <span className="text-xl font-extrabold tracking-tight text-[#006837] dark:text-[#38bdf8]">
              {org.initials}
            </span>
          </div>
        )}
      </div>

      {/* Zone inférieure : Nom de l'organisme et badge catégorie */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3 pt-1">
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#006837] dark:group-hover:text-teal-200 transition-colors">
            {org.displayName}
          </h3>
          {showDetailsFooter && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-slate-500 dark:text-slate-300">
              {org.website ? (
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[#2b99d6] hover:text-[#006837] underline underline-offset-2 font-semibold"
                >
                  <span>{org.sourceLabel}</span>
                  <span aria-hidden>↗</span>
                </a>
              ) : (
                <span className="text-slate-400 italic">{org.sourceLabel}</span>
              )}
            </div>
          )}
        </div>

        <span
          className={`self-start sm:self-end shrink-0 inline-flex items-center px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold border ${BADGE_STYLES[org.category]}`}
        >
          {CATEGORY_LABELS[org.category]}
        </span>
      </div>
    </div>
  );
}
