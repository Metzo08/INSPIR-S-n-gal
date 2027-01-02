"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Handshake, GraduationCap, Sprout, Scale, MessageSquare } from "lucide-react";
import { getToken, getStoredUser, clearSession, AuthUser } from "@/lib/api";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Menu principal à 2 rangées, fidèle aux captures d'écran et à l'identité visuelle du logo INSP!R Sénégal
 * Palette du logo : Vert forêt (#006837), Bleu ciel (#2B99D6) et Blanc (#FFFFFF)
 */
const NAV_ITEMS = [
  { href: "/", label: "Accueil", aliases: ["/"] },
  { href: "/mot-du-president", label: "Présidence", aliases: ["/mot-du-president", "/president"] },
  { href: "/actualites", label: "Actualités", aliases: ["/actualites", "/activities", "/agenda"] },
  { href: "/publications", label: "Publications", aliases: ["/publications", "/blog"] },
  { href: "/mediatheque", label: "Médiathèque", aliases: ["/mediatheque", "/media"] },
  { href: "/plaidoyers", label: "Plaidoyer", aliases: ["/plaidoyers", "/resources", "/about"] },
  { href: "/carte", label: "Carte", aliases: ["/carte"] },
  { href: "/mobilisation", label: "Mobilisation", aliases: ["/mobilisation", "/petitions", "/donate"] },
  { href: "/partenaires", label: "Membres", aliases: ["/partenaires", "/members"] },
];

const POLE_ITEMS = [
  {
    href: "/synergies",
    label: "Synergie Inter-Organisations",
    desc: "Co-construire entre 2+ organisations (membres INSP!R ou externes) sur un ou plusieurs domaines",
    badge: "Coalitions",
    icon: "handshake" as const,
  },
  {
    href: "/employabilite-jeunes",
    label: "Employabilité des Jeunes",
    desc: "Formations qualifiantes, stages, mentorat & passerelles vers le travail décent",
    badge: "Jeunesse",
    icon: "graduation" as const,
  },
  {
    href: "/economie-sociale-solidaire",
    label: "Économie Sociale & Solidaire",
    desc: "Mutuelles, coopératives, GIE, formalisation de l'informel & diagnostic ESS",
    badge: "ESS",
    icon: "sprout" as const,
  },
  {
    href: "/cadre-juridique-protection-sociale",
    label: "Cadre juridique de la protection sociale",
    desc: "Constitution, lois nationales, CSS, IPRES, SEN-CSU, règlement UEMOA et normes OIT",
    badge: "Juridique",
    icon: "scale" as const,
  },
  {
    href: "/forum",
    label: "Forum de discussion",
    desc: "Débats ouverts entre organisations membres et non-membres sur la protection sociale",
    badge: "Forum",
    icon: "forum" as const,
  },
];

export default function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [polesOpen, setPolesOpen] = useState(false);
  const [mobilePolesOpen, setMobilePolesOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const token = getToken();
    const storedUser = getStoredUser();
    if (token && storedUser) setUser(storedUser);
    else setUser(null);
    setPolesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPolesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPolesOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isPoleActive = POLE_ITEMS.some(
    (p) => pathname === p.href || pathname.startsWith(`${p.href}/`)
  );

  const handleLogout = () => {
    clearSession();
    setUser(null);
    window.location.href = "/";
  };

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.href === "/") return pathname === "/";
    return item.aliases.some((alias) => pathname === alias || pathname.startsWith(`${alias}/`));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#081528]/95 backdrop-blur-md text-slate-800 dark:text-slate-100 border-b border-slate-200/80 dark:border-slate-800 shadow-2xs transition-colors">
      {/* Ligne supérieure fine : dégradé officiel Vert INSP!R (#006837) → Bleu ciel INSP!R (#2B99D6) */}
      <div className="h-1 w-full bg-gradient-to-r from-[#006837] via-[#058247] to-[#2b99d6]" />

      <div className="max-w-[1360px] mx-auto px-3 sm:px-8">
        {/* LIGNE 1 : Logo officiel INSP!R Sénégal à gauche | Mode Clair/Sombre & Espace membre unifié à droite */}
        <div className="flex items-center justify-between py-2 sm:py-2.5 gap-1.5 sm:gap-2">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-3.5 group shrink min-w-0 overflow-hidden">
            {/* Cartouche officiel du logo INSP!R Sénégal (fond vert #006837, INSP!R blanc/bleu ciel) */}
            <div className="keep-white-text px-2 sm:px-3.5 py-1 sm:py-2 rounded-lg sm:rounded-xl bg-[#006837] flex items-center gap-1 shadow-sm group-hover:scale-[1.02] transition-transform shrink-0">
              <span className="text-xs sm:text-xl font-black tracking-tight text-white">
                INSP<span className="text-[#38b6ff]">!</span>R
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-baseline gap-1 sm:gap-1.5 tracking-tight leading-none whitespace-nowrap">
                <span className="text-[15px] sm:text-[23px] font-black text-[#006837] dark:text-white">
                  INSP<span className="text-[#2b99d6]">!</span>R
                </span>
                <span className="text-[15px] sm:text-[23px] font-black text-[#2b99d6]">
                  Sénégal
                </span>
              </div>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:inline mt-0.5 truncate">
                Réseau national pour le droit à la protection sociale
              </span>
            </div>
          </Link>

          {/* Actions haut-droite */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <Link
              href="/recherche"
              className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-100/90 dark:bg-[#10223b] hover:bg-[#006837] hover:text-white text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700 w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 text-xs font-semibold transition-colors"
              title="Rechercher sur toute la plateforme INSP!R Sénégal"
            >
              <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span className="hidden md:inline">Recherche</span>
            </Link>
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  href="/admin"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#006837]/10 dark:bg-[#10223b] hover:bg-[#006837] text-[#006837] hover:text-white dark:text-slate-100 border border-[#006837]/25 dark:border-slate-700 px-2.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="hidden sm:inline">{user.firstName || "Espace membre"}</span>
                  <span className="sm:hidden text-xs">Espace</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-tactile text-xs text-slate-500 hover:text-red-600 font-medium px-2 py-1 rounded-lg"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-100/90 dark:bg-[#10223b] hover:bg-[#006837] hover:text-white dark:hover:bg-[#006837] text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700 w-8 h-8 sm:w-auto sm:h-auto sm:px-4 sm:py-1.5 text-xs sm:text-[13px] font-semibold"
                title="Accéder à l'espace membre et administration"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="hidden sm:inline">Espace membre</span>
              </Link>
            )}

            {/* Bouton menu mobile */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* LIGNE 2 : Menu horizontal principal sur une seule ligne propre */}
        <div className="hidden lg:flex items-center justify-between gap-4 pb-2.5 pt-1.5 border-t border-slate-100 dark:border-slate-800/80 text-[13px]">
          <nav className="flex items-center gap-0.5 flex-nowrap" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "keep-white-text whitespace-nowrap px-3 py-1.5 rounded-full bg-[#006837] text-white font-semibold shadow-2xs transition-all"
                      : "whitespace-nowrap px-2.5 py-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#006837] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Rubrique intelligente déroulante : Synergies, Employabilité Jeunes & ESS */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setPolesOpen((o) => !o)}
                aria-expanded={polesOpen}
                aria-haspopup="menu"
                className={
                  isPoleActive || polesOpen
                    ? "keep-white-text whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#006837] to-[#2b99d6] text-white font-semibold shadow-2xs transition-all cursor-pointer"
                    : "whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#006837] dark:text-emerald-300 bg-[#006837]/8 dark:bg-emerald-500/10 hover:bg-[#006837]/15 dark:hover:bg-emerald-500/20 font-semibold transition-colors cursor-pointer"
                }
              >
                <span>Synergies &amp; Pôles</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    polesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {polesOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-[620px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-slate-700/80 shadow-xl p-2.5 z-50"
                >
                  <div className="px-2.5 py-1.5 mb-1.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#006837] dark:text-emerald-400">
                      Dynamiques Stratégiques 2027-2031
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2b99d6]/12 text-[#2b99d6]">
                      5 pôles actifs
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {POLE_ITEMS.map((pole, idx) => {
                      const active = pathname === pole.href || pathname.startsWith(`${pole.href}/`);
                      const isLastOdd = POLE_ITEMS.length % 2 === 1 && idx === POLE_ITEMS.length - 1;
                      return (
                        <Link
                          key={pole.href}
                          href={pole.href}
                          role="menuitem"
                          onClick={() => setPolesOpen(false)}
                          className={`group flex items-start gap-2.5 p-2.5 rounded-xl transition-all ${
                            isLastOdd ? "col-span-2" : ""
                          } ${
                            active
                              ? "bg-[#006837]/10 dark:bg-[#006837]/25 border border-[#006837]/25"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-transparent"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              pole.icon === "handshake"
                                ? "bg-[#006837]/12 text-[#006837] dark:text-emerald-400"
                                : pole.icon === "graduation"
                                  ? "bg-[#2b99d6]/15 text-[#2b99d6]"
                                  : pole.icon === "scale"
                                    ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                                    : pole.icon === "forum"
                                      ? "bg-teal-500/15 text-teal-600 dark:text-teal-400"
                                      : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                            }`}
                          >
                            {pole.icon === "handshake" && <Handshake className="w-4 h-4" />}
                            {pole.icon === "graduation" && <GraduationCap className="w-4 h-4" />}
                            {pole.icon === "sprout" && <Sprout className="w-4 h-4" />}
                            {pole.icon === "scale" && <Scale className="w-4 h-4" />}
                            {pole.icon === "forum" && <MessageSquare className="w-4 h-4" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-[12.5px] font-bold text-slate-900 dark:text-white group-hover:text-[#006837] dark:group-hover:text-emerald-300 leading-tight">
                                {pole.label}
                              </span>
                              <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                {pole.badge}
                              </span>
                            </div>
                            <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                              {pole.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-4 text-[12.5px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">
            <Link
              href="/contact"
              className={`whitespace-nowrap inline-flex items-center gap-1.5 hover:text-[#006837] transition-colors ${
                pathname === "/contact" ? "text-[#006837] font-bold" : ""
              }`}
            >
              <svg className="w-3.5 h-3.5 text-[#006837] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Contact</span>
            </Link>

            <a
              href="https://www.inspir.global/fr"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-1.5 hover:text-[#2b99d6] transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-[#2b99d6] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>INSP!R international</span>
            </a>
          </div>
        </div>

        {/* Menu déroulant mobile */}
        {mobileOpen && (
          <div className="lg:hidden py-3 border-t border-slate-200 dark:border-slate-800 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "keep-white-text bg-[#006837] text-white shadow-2xs"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs opacity-50">→</span>
                </Link>
              );
            })}

            {/* Accordéon mobile : Synergies & Pôles */}
            <div className="rounded-xl border border-[#006837]/20 dark:border-emerald-500/20 bg-[#006837]/5 dark:bg-emerald-500/5 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobilePolesOpen((o) => !o)}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-[#006837] dark:text-emerald-300"
              >
                <span className="inline-flex items-center gap-2">
                  Synergies &amp; Pôles
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobilePolesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobilePolesOpen && (
                <div className="px-2 pb-2 space-y-1">
                  {POLE_ITEMS.map((pole) => {
                    const active = pathname === pole.href || pathname.startsWith(`${pole.href}/`);
                    return (
                      <Link
                        key={pole.href}
                        href={pole.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setMobilePolesOpen(false);
                        }}
                        className={`block px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          active
                            ? "keep-white-text bg-[#006837] text-white"
                            : "text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800"
                        }`}
                      >
                        <div>{pole.label}</div>
                        <div className={`text-[11px] font-normal mt-0.5 ${active ? "text-white/85" : "text-slate-500 dark:text-slate-400"}`}>
                          {pole.desc}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            {/* Raccourcis Espace membre & Super admin en mobile */}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5 pb-2">
              <div className="grid grid-cols-2 gap-2 px-1">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="keep-white-text flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#006837] text-white text-xs font-bold text-center shadow-xs active:scale-[0.98] transition-transform"
                >
                  Espace membre
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-slate-100 dark:bg-[#10223b] text-slate-800 dark:text-slate-100 text-xs font-bold text-center border border-slate-200 dark:border-slate-700 active:scale-[0.98] transition-transform"
                >
                  Super admin
                </Link>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2 text-xs font-semibold bg-slate-50 dark:bg-[#0b192c] rounded-xl border border-slate-200/60 dark:border-slate-800">
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-[#006837] dark:text-emerald-400 font-bold">
                  Nous contacter
                </Link>
                <a href="https://www.inspir.global/fr" target="_blank" rel="noopener noreferrer" className="text-[#2b99d6] font-bold">
                  INSP!R international ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
