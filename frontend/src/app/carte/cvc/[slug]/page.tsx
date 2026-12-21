import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Radio, Calendar, Users } from "lucide-react";
import { ACTIVITIES_ARTICLES, CVC_REGIONS } from "@/lib/bulletinsData";
import { ALL_ORGANIZATIONS } from "@/lib/organizations";

export function generateStaticParams() {
  return CVC_REGIONS.map((cvc) => ({ slug: cvc.id }));
}

export default async function CvcDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cvc = CVC_REGIONS.find((c) => c.id === slug);
  if (!cvc) {
    notFound();
  }

  const relatedActivities = ACTIVITIES_ARTICLES.filter(
    (a) =>
      a.region.toLowerCase().includes(cvc.region.toLowerCase()) ||
      a.location.toLowerCase().includes(cvc.region.toLowerCase()) ||
      a.title.toLowerCase().includes(cvc.region.toLowerCase()) ||
      a.category === "Veille citoyenne"
  ).slice(0, 6);

  const regionalOrgs = ALL_ORGANIZATIONS.filter((o) =>
    o.region.toLowerCase().includes(cvc.region.toLowerCase())
  );

  const otherCvcs = CVC_REGIONS.filter((c) => c.id !== cvc.id);

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white pb-20">
      <section className="keep-white-text bg-gradient-to-br from-[#06182c] via-[#0b2545] to-[#006837] text-white py-10 sm:py-14 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-5">
          <Link
            href="/carte"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 px-4 py-1.5 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Retour à la carte des CVC
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-[#006837] border border-white/25 px-3 py-1">
                  {cvc.status}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-300" /> Région de {cvc.region}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black leading-tight">{cvc.name}</h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{cvc.summary}</p>
              {cvc.radioPartner && (
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold text-emerald-200">
                  <Radio className="w-4 h-4" /> Partenaire radio citoyen : {cvc.radioPartner}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-950">
                <img
                  src={cvc.image}
                  alt={cvc.name}
                  className="w-full h-60 sm:h-64 object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 mt-8 space-y-8">
        {/* Actions clés */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Actions clés et résultats de la {cvc.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {cvc.highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-2xl bg-[#f8fafc] dark:bg-[#06101e] border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-[#006837] dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Synthèse écrite accessible pour personnes sourdes et malentendantes */}
        <section
          aria-labelledby="transcription-cvc"
          className="rounded-3xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 p-6 sm:p-7 space-y-2.5"
        >
          <h2 id="transcription-cvc" className="text-base sm:text-lg font-extrabold text-[#0b2545] dark:text-sky-200">
            Synthèse écrite accessible (personnes sourdes et malentendantes)
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            <strong>Région couverte :</strong> {cvc.region} ({cvc.status}).{' '}
            {cvc.radioPartner ? (
              <>
                <strong>Émissions radio citoyennes ({cvc.radioPartner}) :</strong> les échanges radiophoniques de la {cvc.name} portent sur l&apos;accès effectif aux soins de santé, le fonctionnement des mutuelles communautaires, la Couverture sanitaire universelle (CSU) et la prise en compte des personnes vulnérables et en situation de handicap.
              </>
            ) : (
              <>
                La {cvc.name} assure le suivi participatif de la protection sociale, des mutuelles de santé et des programmes de solidarité dans la région de {cvc.region}.
              </>
            )}{" "}
            Pour écouter cette page à voix haute, utilisez le bouton <strong>Accessibilité</strong> en bas à gauche (raccourci <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[11px] font-bold">Alt+A</kbd>).
          </p>
        </section>

        {/* Organisations présentes dans la région */}
        {regionalOrgs.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[#006837]" /> Organisations actives dans la région de {cvc.region}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {regionalOrgs.map((org) => (
                <Link
                  key={org.slug}
                  href={`/partenaires/${org.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-[#006837] transition-colors bg-[#f8fafc] dark:bg-[#06101e]"
                >
                  {org.logoUrl ? (
                    <img
                      src={org.logoUrl}
                      alt={org.shortName}
                      className="w-11 h-11 rounded-xl object-contain bg-white p-1 border border-slate-200 shrink-0"
                    />
                  ) : (
                    <span className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[#006837] dark:text-emerald-300 font-black text-xs flex items-center justify-center shrink-0">
                      {org.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                      {org.displayName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {org.thematic}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Activités et bulletins liés */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#006837]" /> Activités et veille citoyenne liées
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedActivities.map((art) => (
              <Link
                key={art.id}
                href={`/actualites?article=${art.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-[#006837] transition-colors bg-[#f8fafc] dark:bg-[#06101e] flex flex-col"
              >
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-36 object-cover object-top"
                />
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] font-bold text-[#006837] dark:text-emerald-400">
                    {art.dateLabel} • {art.bulletinSource}
                  </p>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {art.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Navigation vers les autres CVC */}
        <section className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            Explorer les autres Cellules de veille citoyenne (CVC)
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherCvcs.map((other) => (
              <Link
                key={other.id}
                href={`/carte/cvc/${other.id}`}
                className="rounded-full bg-slate-100 dark:bg-[#10223b] hover:bg-[#006837] hover:text-white text-slate-700 dark:text-slate-200 px-3.5 py-1.5 text-xs font-bold transition-colors"
              >
                {other.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
