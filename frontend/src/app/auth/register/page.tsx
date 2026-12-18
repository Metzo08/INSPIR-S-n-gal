'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';
import { ORGANIZATIONS, CATEGORY_LABELS } from '@/lib/organizations';
import { registerMember } from '@/lib/memberStore';
import { ArrowRight, Lock, Mail, User, Building, CheckCircle2, Clock } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    organizationName: ORGANIZATIONS[0]?.displayName || '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (form.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setLoading(true);
    try {
      await registerMember({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        organization: form.organizationName,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d'enregistrer la demande.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex items-center justify-center py-12 px-4 sm:px-8">
        <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-8 sm:p-12 shadow-xl space-y-6 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-amber-500/15 flex items-center justify-center">
            <Clock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Demande d&apos;adhésion transmise</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Votre demande a bien été enregistrée. Elle est maintenant <strong>en attente de validation par le Super Administrateur</strong> d&apos;INSP!R Sénégal.
            Vous pourrez vous connecter à l&apos;espace membre uniquement après son acceptation.
          </p>
          <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-sm text-left space-y-1">
            <div><strong>Nom :</strong> {form.firstName} {form.lastName}</div>
            <div><strong>Courriel :</strong> {form.email}</div>
            <div><strong>Organisme :</strong> {form.organizationName}</div>
          </div>
          <Link
            href="/login"
            className="keep-white-text inline-flex items-center gap-2 rounded-2xl bg-[#006837] hover:bg-[#00542c] text-white font-black px-6 py-3.5 text-sm"
          >
            Retour à l&apos;espace membre
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white flex items-center justify-center py-12 px-4 sm:px-8">
      <div className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-8 sm:p-12 shadow-xl space-y-8">
        <div className="space-y-2 border-b border-slate-100 dark:border-[#1d3354] pb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006837]/10 border border-[#006837]/25 px-4 py-1.5 text-xs font-extrabold text-[#006837] dark:text-[#19c37d]">
            Inscription point focal, membre ou allié
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Créer un compte espace membre INSP!R Sénégal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Rattachez votre profil à l&apos;un des 21 organismes du réseau INSP!R Sénégal pour participer aux ateliers, tribunes et actions de veille.
          </p>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-500/15 border border-red-400/30 text-red-600 dark:text-red-300 text-sm px-5 py-3.5 font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Prénom *</label>
              <div className="relative">
                <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  placeholder="Ex. : Ousmane"
                  className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Nom *</label>
              <div className="relative">
                <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  placeholder="Ex. : Diédhiou"
                  className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Organisme de rattachement (allié, membre actif ou partenaire) *
            </label>
            <div className="relative">
              <Building className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={form.organizationName}
                onChange={(e) => update('organizationName', e.target.value)}
                className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
              >
                {ORGANIZATIONS.map((org) => (
                  <option key={org.slug} value={org.displayName}>
                    [{CATEGORY_LABELS[org.category]}] {org.displayName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">Courriel professionnel *</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="contact@organisme.sn"
                className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Mot de passe * (minimum 8 caractères)
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-12 pr-4 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="keep-white-text w-full rounded-2xl bg-[#006837] hover:bg-[#00542c] text-white font-black py-4 text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            {loading ? 'Envoi en cours...' : "Envoyer ma demande d'adhésion"}
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#006837]" />
            Chaque demande est examinée par le Super Administrateur, qui l&apos;accepte ou la refuse avant tout accès à l&apos;espace membre.
          </p>
        </form>

        <div className="pt-4 border-t border-slate-200 dark:border-[#162944] text-center text-xs text-slate-500 dark:text-slate-400">
          Vous avez déjà un compte accepté ?{' '}
          <Link href="/login" className="text-[#006837] dark:text-emerald-400 font-bold hover:underline">
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}
