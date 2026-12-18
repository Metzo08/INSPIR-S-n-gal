'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  ArrowRight,
  PenSquare,
  Send,
  CheckCircle2,
  Sparkles,
  LogOut,
  Clock,
  XCircle,
  AlertTriangle,
  RotateCcw,
  FileText,
  ShieldCheck,
  User,
  Building2,
  Phone,
  Eye,
  Check,
} from 'lucide-react';
import { API_URL, saveSession, clearSession } from '@/lib/api';
import { THEMATIC_GROUPS } from '@/lib/bulletinsData';
import {
  MemberAccount,
  Submission,
  SubmissionType,
  SUBMISSION_TYPE_LABELS,
  SUBMISSION_STATUS_LABELS,
  authenticateMember,
  verifySuperAdmin,
  getMembers,
  getMemberSubmissions,
  submitContribution,
  resubmitContribution,
  subscribeStore,
  formatDate,
} from '@/lib/memberStore';

const MEMBER_SESSION_KEY = 'inspir_member_session';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'draft' | 'my_submissions'>('draft');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Membre connecté (uniquement s'il a été accepté par le Super Admin)
  const [member, setMember] = useState<MemberAccount | null>(null);
  const [mySubmissions, setMySubmissions] = useState<Submission[]>([]);

  // Formulaire de rédaction pour le membre
  const [draftType, setDraftType] = useState<SubmissionType>('ARTICLE');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftThematic, setDraftThematic] = useState(THEMATIC_GROUPS[0].shortTitle);
  const [draftContent, setDraftContent] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftSent, setDraftSent] = useState(false);

  // Mode révision lorsqu'une correction est demandée par le Super Admin
  const [revisingId, setRevisingId] = useState<string | null>(null);
  const [revTitle, setRevTitle] = useState('');
  const [revContent, setRevContent] = useState('');
  const [revSummary, setRevSummary] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  // Restauration de session + synchronisation réactive avec les décisions du Super Admin
  useEffect(() => {
    const sync = () => {
      const id = window.localStorage.getItem(MEMBER_SESSION_KEY);
      if (!id) {
        setMember(null);
        return;
      }
      const current = getMembers().find((m) => m.id === id);
      if (!current || current.status !== 'APPROUVE') {
        // Si le Super Admin suspend ou refuse le compte, déconnexion immédiate
        window.localStorage.removeItem(MEMBER_SESSION_KEY);
        clearSession();
        setMember(null);
        if (current?.status === 'SUSPENDU') {
          setError('Votre compte a été suspendu par le Super Administrateur.');
        } else if (current?.status === 'REFUSE') {
          setError(`Votre accès a été refusé par le Super Administrateur. Motif : ${current.decisionNote || 'Non spécifié'}`);
        }
        return;
      }
      setMember(current);
      setMySubmissions(getMemberSubmissions(current.id));
    };
    sync();
    return subscribeStore(sync);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Veuillez renseigner vos identifiants.');
      return;
    }
    setLoading(true);
    try {
      // 0. Authentification prioritaire via Backend PostgreSQL (JWT + Cookie HttpOnly)
      try {
        const res = await fetch(`${API_URL}/api/auth/login`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.token && data?.user) {
            saveSession(data.token, data.user);
            if (['SUPER_ADMIN', 'PRESIDENCE', 'ADMIN_EDITION', 'MODERATEUR'].includes(data.user.role)) {
              router.push('/admin');
              return;
            }
          }
        }
      } catch {
        // Fallback silencieux sur le registre local si backend indisponible
      }

      // 1. Vérification si Super Admin (fallback local)
      if (await verifySuperAdmin(email, password)) {
        saveSession(`inspir-admin-${Date.now()}`, {
          id: 0,
          email: email.trim().toLowerCase(),
          firstName: 'Super Administrateur',
          name: 'Coordination nationale INSP!R Sénégal',
          role: 'SUPER_ADMIN',
        });
        router.push('/admin');
        return;
      }

      // 2. Vérification compte membre standard
      const result = await authenticateMember(email, password);
      if (!result.ok) {
        setError(result.reason);
        return;
      }

      // Connexion validée
      window.localStorage.setItem(MEMBER_SESSION_KEY, result.member.id);
      saveSession(`inspir-member-${Date.now()}`, {
        id: 1,
        email: result.member.email,
        firstName: result.member.firstName,
        lastName: result.member.lastName,
        name: `${result.member.firstName} ${result.member.lastName}`,
        role: 'CONTRIBUTEUR',
      });
      setMember(result.member);
      setMySubmissions(getMemberSubmissions(result.member.id));
      setPassword('');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem(MEMBER_SESSION_KEY);
    clearSession();
    setMember(null);
    setMySubmissions([]);
    setRevisingId(null);
  };

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!member || !draftTitle.trim() || !draftContent.trim()) return;
    try {
      submitContribution(member, {
        type: draftType,
        title: draftTitle,
        content: draftContent,
        summary: draftSummary,
        thematic: draftThematic,
      });
      setDraftSent(true);
      setDraftTitle('');
      setDraftContent('');
      setDraftSummary('');
      setTimeout(() => setDraftSent(false), 5000);
      setActiveTab('my_submissions');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Soumission impossible.');
    }
  };

  const startRevision = (s: Submission) => {
    setRevisingId(s.id);
    setRevTitle(s.title);
    setRevContent(s.content);
    setRevSummary(s.summary.join('\n'));
    setRevSuccess(false);
  };

  const handleResubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!member || !revisingId || !revTitle.trim() || !revContent.trim()) return;
    try {
      resubmitContribution(member.id, revisingId, {
        title: revTitle,
        content: revContent,
        summary: revSummary,
      });
      setRevisingId(null);
      setRevSuccess(true);
      setTimeout(() => setRevSuccess(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de renvoyer la contribution.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white py-6 sm:py-10 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto space-y-6 sm:space-y-10">
        {/* BANNIÈRE D'ACCUEIL AVEC VISUELS INSP!R SÉNÉGAL */}
        <section className="keep-white-text relative rounded-2xl sm:rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
          <div className="absolute inset-0">
            <img
              src="/bulletins/b10_44.png"
              alt="Espace membre INSP!R Sénégal"
              className="w-full h-full object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#04101f]/95 via-[#071c35]/88 to-[#04101f]/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04101f] via-transparent to-[#04101f]/40" />
          </div>

          <div className="relative z-10 p-4 sm:p-8 lg:p-12 grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold tracking-wide uppercase shadow-md"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  Portail extranet collaboratif
                </span>
                <span
                  className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(11, 37, 69, 0.85)',
                    color: '#7dd3fc',
                  }}
                >
                  21 organisations • 14 cellules de veille citoyenne (CVC)
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-black tracking-tight text-white leading-tight">
                Espace membre &amp; points focaux INSP!R Sénégal
              </h1>

              <p className="text-xs sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Accédez à l&apos;espace collaboratif réservé aux organisations membres (GRAIM, CNTS, AJE, UNAMUSC, ROP, FAFS, UDTS, etc.), aux cellules de veille citoyenne et aux partenaires officiels.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="rounded-xl sm:rounded-2xl bg-black/40 border border-white/20 backdrop-blur-md p-3.5 sm:p-4 text-xs text-white/90 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-emerald-300">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Règle de gouvernance exclusive
                </div>
                <p className="text-[11px] leading-relaxed text-slate-200">
                  Le Super Administrateur dispose du contrôle souverain : création des membres, acceptation des adhésions et validation préalable obligatoire de tout article avant publication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ÉCRAN 1 : CONNEXION (si aucun membre connecté) */}
        {!member ? (
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 dark:border-[#1d3354] bg-white dark:bg-[#0b192c] shadow-xl">
            {/* Colonne gauche : Contexte & Rappel des règles */}
            <div className="keep-white-text relative lg:col-span-5 p-6 sm:p-10 text-white flex flex-col justify-between space-y-6 overflow-hidden">
              <img
                src="/bulletins/b3_14.jpg"
                alt="Coordination nationale"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#006837]/95 via-[#045d34]/90 to-[#081b33]/95" />

              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-bold text-white">
                  <Lock className="w-3.5 h-3.5" />
                  Accès restreint aux membres validés
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
                  Connexion à votre espace membre
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Connectez-vous pour rédiger vos articles, rapports de terrain et tribunes de plaidoyer.
                </p>

                <div className="rounded-2xl bg-black/25 border border-white/20 p-4 space-y-2 text-xs text-white/95">
                  <div className="font-bold text-emerald-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Validation requise
                  </div>
                  <p className="text-[11px] text-white/85 leading-relaxed">
                    Si vous venez de vous inscrire, votre compte doit être préalablement accepté par le Super Administrateur avant de pouvoir vous connecter.
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/20 text-xs text-white/85">
                Coordination nationale, Siège du GRAIM, Thiès (Sénégal)
              </div>
            </div>

            {/* Colonne droite : Formulaire de connexion grand confort */}
            <div className="lg:col-span-7 p-5 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 sm:space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Identifiez-vous
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Saisissez l&apos;adresse courriel associée à votre compte membre.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Adresse courriel professionnelle *
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="pointfocal@organisation.sn ou contact@graim.sn"
                      className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Mot de passe *
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-xs font-bold text-red-600 dark:text-red-400 leading-relaxed">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="keep-white-text w-full rounded-2xl font-black py-4 text-base flex items-center justify-center gap-2 transition-all shadow-md hover:opacity-95 cursor-pointer disabled:opacity-60"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  {loading ? 'Vérification…' : "Se connecter à l'espace membre"}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>

              {/* Accès rapides pré-configurés conformes aux identifiants officiels */}
              <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1d3354] p-4 space-y-2.5">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Identifiants officiels configurés :</span>
                  <span className="text-[11px] text-[#006837] dark:text-emerald-400 font-semibold">1 clic pour remplir</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {[
                    { label: 'Super Admin', email: 'admin@inspir-senegal.org', pass: 'InspirAdmin2026!' },
                    { label: 'Présidence', email: 'moustapha.mbengue@inspir.sn' },
                    { label: 'Point focal CNTS', email: 'pointfocal@cnts.sn' },
                    { label: 'Point focal GRAIM', email: 'pointfocal@graim.sn' },
                    { label: 'Point focal UNAMUSC', email: 'contact@unamusc.sn' },
                  ].map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => {
                        setEmail(acc.email);
                        setPassword((acc as { pass?: string }).pass || 'AdminInspir2026!Secure');
                        setError('');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-[#1f3658] text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-[#006837] transition-colors cursor-pointer"
                    >
                      {acc.label}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] text-slate-400">
                  Mot de passe : <code className="font-mono font-bold text-slate-600 dark:text-slate-300">AdminInspir2026!Secure</code>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-[#162944] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                <Link
                  href="/auth/register"
                  className="text-[#2b99d6] font-bold hover:underline"
                >
                  Demander un compte membre →
                </Link>
                <Link
                  href="/admin"
                  className="text-[#006837] dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                >
                  Back-office Super Admin →
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* ÉCRAN 2 : ESPACE DU MEMBRE VALIDÉ AVEC ATELIER DE RÉDACTION ET SUIVI DES DÉCISIONS */
          <div className="space-y-8">
            {/* EN-TÊTE DU MEMBRE CONNECTÉ */}
            <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-4 sm:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#006837]/15 text-[#006837] dark:text-emerald-300 flex items-center justify-center font-black text-xl sm:text-2xl border border-[#006837]/30 shrink-0">
                    {member.firstName.charAt(0)}
                    {member.lastName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white">
                        {member.firstName} {member.lastName}
                      </h2>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                        <ShieldCheck className="w-3 h-3" />
                        Membre validé
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-0.5">
                      {member.organization} • {member.email}
                      {member.phone && ` • Tél : ${member.phone}`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-[#1d3354]">
                  {(member.email.includes('presidence') || member.email.includes('moustapha') || member.email.includes('admin')) && (
                    <Link
                      href="/admin"
                      className="keep-white-text inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white px-3.5 py-2 text-xs sm:text-sm font-bold shadow-xs transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Back-office Super Admin →
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Se déconnecter
                  </button>
                </div>
              </div>

              {/* RAPPEL DE GOUVERNANCE */}
              <div className="mt-4 sm:mt-6 rounded-xl sm:rounded-2xl bg-[#006837]/10 border border-[#006837]/20 p-3.5 sm:p-4 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2.5 sm:gap-3">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#006837] dark:text-emerald-400 mt-0.5" />
                <div className="text-[11px] sm:text-xs">
                  <strong className="font-black text-[#006837] dark:text-emerald-300">
                    Autorité exclusive du Super Administrateur :
                  </strong>{' '}
                  Conformément aux statuts du réseau INSP!R Sénégal, toute contribution rédigée depuis cet espace (article, tribune, rapport CVC) est transmise au Super Administrateur. Seul le Super Administrateur détient l&apos;autorité de valider la publication, de demander des corrections ou de la refuser.
                </div>
              </div>
            </div>

            {/* SÉLECTEUR D'ONGLETS ADAPTÉ MOBILE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('draft')}
                className={`w-full px-4 sm:px-6 py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black transition-all flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                  activeTab === 'draft'
                    ? 'keep-white-text bg-[#006837] text-white shadow-md'
                    : 'bg-white dark:bg-[#0b192c] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1d3354] hover:bg-slate-50'
                }`}
              >
                <PenSquare className="w-4 h-4 shrink-0" />
                <span>Atelier de rédaction (Soumettre une contribution)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('my_submissions')}
                className={`w-full px-4 sm:px-6 py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black transition-all flex items-center justify-center sm:justify-start gap-2 cursor-pointer ${
                  activeTab === 'my_submissions'
                    ? 'keep-white-text bg-[#006837] text-white shadow-md'
                    : 'bg-white dark:bg-[#0b192c] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1d3354] hover:bg-slate-50'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Mes contributions &amp; Décisions ({mySubmissions.length})</span>
              </button>
            </div>

            {/* ONGLET 1 : GRAND FORMULAIRE DE RÉDACTION */}
            {activeTab === 'draft' && (
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-10 shadow-xl space-y-6">
                <div className="border-b border-slate-100 dark:border-[#1d3354] pb-5 space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold bg-[#006837]/10 text-[#006837] dark:text-emerald-400 border border-[#006837]/25">
                    <Sparkles className="w-3.5 h-3.5" />
                    Grand formulaire de rédaction confort
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    Rédiger un article, plaidoyer ou rapport citoyen
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                    Rédigez votre contribution avec confort. Une fois soumise, elle sera enregistrée avec le statut <strong>« En attente de validation »</strong> et apparaîtra directement dans le tableau de bord du Super Administrateur pour décision.
                  </p>
                </div>

                {draftSent && (
                  <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-5 text-emerald-800 dark:text-emerald-300 text-sm font-bold flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <div>
                      <div>Votre contribution a été soumise avec succès au Super Administrateur !</div>
                      <div className="text-xs font-normal text-emerald-700 dark:text-emerald-300 mt-0.5">
                        Vous pouvez suivre son examen dans l&apos;onglet « Mes contributions &amp; Décisions du Super Admin ».
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleDraftSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Type de contribution *
                      </label>
                      <select
                        value={draftType}
                        onChange={(e) => setDraftType(e.target.value as SubmissionType)}
                        className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-[#006837]"
                      >
                        <option value="ARTICLE">Article de fond &amp; analyse</option>
                        <option value="TRIBUNE">Tribune libre &amp; plaidoyer</option>
                        <option value="RAPPORT_CVC">Rapport de Cellule de Veille Citoyenne (CVC)</option>
                        <option value="ACTUALITE">Actualité de terrain &amp; activité</option>
                        <option value="EVENEMENT">Annonce d&apos;atelier ou rencontre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Axe thématique de protection sociale *
                      </label>
                      <select
                        value={draftThematic}
                        onChange={(e) => setDraftThematic(e.target.value)}
                        className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-[#006837]"
                      >
                        {THEMATIC_GROUPS.map((tg) => (
                          <option key={tg.number} value={tg.shortTitle}>
                            Axe {tg.number} : {tg.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Titre complet de la contribution *
                    </label>
                    <input
                      type="text"
                      required
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="Ex. : Rapport de suivi citoyen sur la Couverture Sanitaire Universelle dans la région de..."
                      className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                        Grand espace de rédaction du corps du texte (analyse, constats, recommandations) *
                      </label>
                      <span className="text-xs text-slate-500">
                        {draftContent.length} caractères saisis
                      </span>
                    </div>
                    <textarea
                      required
                      rows={12}
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      placeholder="Rédigez ici votre texte intégral en tout confort :&#10;&#10;1. Introduction et contexte régional ou sectoriel&#10;2. Données d'observation et constats de terrain&#10;3. Défis persistants et contraintes vécues par les populations&#10;4. Recommandations prioritaires adressées aux décideurs et partenaires..."
                      className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-5 text-base sm:text-lg leading-relaxed text-slate-900 dark:text-white focus:outline-none focus:border-[#006837] min-h-[320px] sm:min-h-[400px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Synthèse en 3 points clés (1 point par ligne)
                    </label>
                    <textarea
                      rows={4}
                      value={draftSummary}
                      onChange={(e) => setDraftSummary(e.target.value)}
                      placeholder="Point clé 1 : Constat principal&#10;Point clé 2 : Action menée par les mutuelles ou les CVC&#10;Point clé 3 : Recommandation adressée à l'État"
                      className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837] min-h-[110px]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-[#1d3354]">
                    <span className="text-xs text-slate-500">
                      Organisation contributrice : <strong>{member.organization}</strong> • Auteur : <strong>{member.firstName} {member.lastName}</strong>
                    </span>
                    <button
                      type="submit"
                      className="keep-white-text rounded-2xl px-8 py-4 font-black text-base flex items-center justify-center gap-2 transition-all shadow-md hover:opacity-95 cursor-pointer"
                      style={{ backgroundColor: '#006837', color: '#ffffff' }}
                    >
                      <Send className="w-5 h-5" />
                      Soumettre pour validation exclusive du Super Admin
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* ONGLET 2 : SUIVI DES CONTRIBUTIONS & DÉCISIONS DU SUPER ADMIN */}
            {activeTab === 'my_submissions' && (
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-10 shadow-xl space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Mes contributions soumises ({mySubmissions.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Consultez l&apos;état d&apos;examen par le Super Administrateur. Seul le Super Administrateur peut valider et rendre publique une contribution.
                  </p>
                </div>

                {revSuccess && (
                  <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-4 text-emerald-800 dark:text-emerald-300 text-sm font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Votre version révisée a été renvoyée au Super Administrateur pour nouvelle validation.
                  </div>
                )}

                {/* MODAL / FORMULAIRE DE RÉVISION LORSQUE DEMANDÉE PAR LE SUPER ADMIN */}
                {revisingId && (
                  <div className="rounded-2xl border-2 border-sky-400 bg-sky-50/50 dark:bg-sky-950/20 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sky-700 dark:text-sky-300 font-black text-lg">
                        <RotateCcw className="w-5 h-5" />
                        Réviser et corriger votre contribution
                      </div>
                      <button
                        type="button"
                        onClick={() => setRevisingId(null)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                      >
                        Annuler la révision
                      </button>
                    </div>

                    <form onSubmit={handleResubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Titre révisé
                        </label>
                        <input
                          required
                          value={revTitle}
                          onChange={(e) => setRevTitle(e.target.value)}
                          className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-300 dark:border-[#1f3658] px-4 py-3 text-sm font-bold text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Corps du texte corrigé
                        </label>
                        <textarea
                          required
                          rows={8}
                          value={revContent}
                          onChange={(e) => setRevContent(e.target.value)}
                          className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-300 dark:border-[#1f3658] p-4 text-sm leading-relaxed text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Points clés corrigés
                        </label>
                        <textarea
                          rows={3}
                          value={revSummary}
                          onChange={(e) => setRevSummary(e.target.value)}
                          className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-300 dark:border-[#1f3658] p-4 text-xs text-slate-900 dark:text-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="keep-white-text rounded-xl bg-[#2b99d6] hover:bg-[#2084bb] text-white font-bold px-6 py-3 text-sm flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <Send className="w-4 h-4" />
                        Renvoyer la version révisée au Super Administrateur
                      </button>
                    </form>
                  </div>
                )}

                {mySubmissions.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#1d3354] p-10 text-center space-y-3">
                    <FileText className="w-10 h-10 mx-auto text-slate-400" />
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                      Vous n&apos;avez encore soumis aucune contribution.
                    </p>
                    <p className="text-xs text-slate-500">
                      Utilisez l&apos;onglet « Atelier de rédaction » pour soumettre votre premier article ou rapport.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mySubmissions.map((s) => {
                      const badge =
                        s.status === 'PUBLIE'
                          ? {
                              label: 'Validé et Publié par le Super Admin',
                              style: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                              icon: <CheckCircle2 className="w-4 h-4" />,
                            }
                          : s.status === 'REFUSE'
                          ? {
                              label: 'Refusé par le Super Admin',
                              style: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
                              icon: <XCircle className="w-4 h-4" />,
                            }
                          : s.status === 'A_REVISER'
                          ? {
                              label: 'Révision demandée par le Super Admin',
                              style: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
                              icon: <RotateCcw className="w-4 h-4" />,
                            }
                          : {
                              label: 'En attente de décision du Super Admin',
                              style: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
                              icon: <Clock className="w-4 h-4" />,
                            };

                      return (
                        <div
                          key={s.id}
                          className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/90 dark:border-[#1d3354] p-5 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${badge.style}`}
                              >
                                {badge.icon}
                                {badge.label}
                              </span>
                              <span className="text-xs font-bold text-slate-500">
                                {SUBMISSION_TYPE_LABELS[s.type]} • {s.thematic}
                              </span>
                            </div>
                            <span className="text-xs text-slate-400">
                              Soumis le {formatDate(s.submittedAt)}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                            {s.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                            {s.content}
                          </p>

                          {/* RETOUR DU SUPER ADMINISTRATEUR */}
                          {s.adminComment && (
                            <div className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-[#1f3658] p-3 text-xs space-y-1">
                              <div className="font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#006837]" />
                                Avis du Super Administrateur :
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 italic">
                                &laquo; {s.adminComment} &raquo;
                              </p>
                            </div>
                          )}

                          {/* ACTION : SI LE SUPER ADMIN DEMANDE UNE RÉVISION */}
                          {s.status === 'A_REVISER' && (
                            <div className="pt-2">
                              <button
                                type="button"
                                onClick={() => startRevision(s)}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#2b99d6] hover:bg-[#2084bb] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Apporter les corrections demandées
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
