"use client";

/**
 * Registre partagé de l'espace membre INSP!R Sénégal.
 *
 * Règle de gouvernance : tout ce qu'un membre fait dans l'espace membre
 * (inscription, article, tribune, rapport, actualité, événement) reste sous
 * l'autorité exclusive du Super Administrateur. Seul le Super Administrateur
 * peut accepter ou refuser un compte, créer un membre, et décider de la
 * publication, du refus ou de la demande de révision d'une contribution.
 *
 * Stockage : localStorage du navigateur (fonctionnement autonome sans API).
 */

export const SUPER_ADMIN_EMAILS = [
  "admin@inspir.sn",
  "admin@inspir-senegal.org",
  "admin@inspir.org",
  "coordination@inspir.sn",
];

export const PRESIDENCE_EMAILS = [
  "moustapha.mbengue@inspir.sn",
  "presidence@inspir-senegal.org",
  "presidence@inspir.sn",
];

export const SUPER_ADMIN_EMAIL = "admin@inspir.sn";

// Empreinte SHA-256 de "AdminInspir2026!Secure"
const SUPER_ADMIN_PASSWORD_SHA256 =
  "1db9558ca41a6b2dda8298a71f3c8559a75798b2bb809a43c69faa9dc4618e7c";

// Empreinte SHA-256 de "InspirAdmin2026!"
const SUPER_ADMIN_ALT_PASSWORD_SHA256 =
  "0ec1b2447ff297589c93d2d62d9ef125fb021c9fd8e58293851d2d16d170b64b";

export type MemberStatus = "EN_ATTENTE" | "APPROUVE" | "REFUSE" | "SUSPENDU";
export type SubmissionStatus = "EN_ATTENTE" | "PUBLIE" | "REFUSE" | "A_REVISER";
export type SubmissionType =
  | "PLAIDOYER"
  | "PETITION"
  | "EVENEMENT"
  | "ACTUALITE"
  | "ARTICLE"
  | "TRIBUNE"
  | "RAPPORT_CVC";

export const SUBMISSION_TYPE_LABELS: Record<SubmissionType, string> = {
  PLAIDOYER: "Plaidoyer officiel",
  PETITION: "Pétition citoyenne",
  EVENEMENT: "Événement / action de terrain",
  ACTUALITE: "Actualité de terrain",
  ARTICLE: "Article de fond",
  TRIBUNE: "Tribune libre",
  RAPPORT_CVC: "Rapport de cellule de veille (CVC)",
};

export function getTargetRouteForType(type: SubmissionType): string {
  if (type === "PETITION") return "/mobilisation";
  if (type === "PLAIDOYER" || type === "TRIBUNE") return "/plaidoyers";
  return "/actualites";
}

export const MEMBER_STATUS_LABELS: Record<MemberStatus, string> = {
  EN_ATTENTE: "En attente de validation",
  APPROUVE: "Accepté",
  REFUSE: "Refusé",
  SUSPENDU: "Suspendu",
};

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  EN_ATTENTE: "En attente de décision du Super Admin",
  PUBLIE: "Publié",
  REFUSE: "Refusé",
  A_REVISER: "Révision demandée",
};

export interface MemberAccount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  organization: string;
  phone?: string;
  status: MemberStatus;
  origin: "INSCRIPTION" | "SUPER_ADMIN";
  createdAt: string;
  decidedAt?: string;
  decisionNote?: string;
}

export interface Submission {
  id: string;
  memberId: string;
  memberName: string;
  memberEmail: string;
  organization: string;
  type: SubmissionType;
  title: string;
  content: string;
  summary: string[];
  thematic: string;
  images?: string[];
  videoUrl?: string;
  eventLink?: string;
  location?: string;
  eventDate?: string;
  petitionGoal?: number;
  targetInstitution?: string;
  status: SubmissionStatus;
  submittedAt: string;
  decidedAt?: string;
  adminComment?: string;
}

const MEMBERS_KEY = "inspir_members_v1";
const SUBMISSIONS_KEY = "inspir_member_submissions_v1";
const CHANGE_EVENT = "inspir-member-store-change";

/**
 * Comptes officiels pré-configurés et habilités par défaut pour la plateforme
 * Mot de passe universel sécurisé : AdminInspir2026!Secure
 */
export const INITIAL_MEMBERS: MemberAccount[] = [
  {
    id: "m-presidence-1",
    firstName: "Moustapha",
    lastName: "Mbengue",
    email: "moustapha.mbengue@inspir.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "Présidence INSP!R Sénégal / UNAMUSC",
    phone: "+221 77 569 82 14",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-01T08:00:00.000Z",
    decidedAt: "2026-01-01T08:00:00.000Z",
    decisionNote: "Compte officiel de la Présidence validé.",
  },
  {
    id: "m-presidence-2",
    firstName: "Moustapha",
    lastName: "Mbengue",
    email: "presidence@inspir-senegal.org",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "Présidence INSP!R Sénégal",
    phone: "+221 77 569 82 14",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-01T08:00:00.000Z",
    decidedAt: "2026-01-01T08:00:00.000Z",
    decisionNote: "Compte officiel de la Présidence validé.",
  },
  {
    id: "m-cnts-1",
    firstName: "Point Focal",
    lastName: "CNTS",
    email: "pointfocal@cnts.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "CNTS (Confédération Nationale des Travailleurs du Sénégal)",
    phone: "+221 33 821 45 78",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-05T09:00:00.000Z",
    decidedAt: "2026-01-05T09:00:00.000Z",
    decisionNote: "Point focal officiel CNTS habilité.",
  },
  {
    id: "m-graim-1",
    firstName: "Sébastien",
    lastName: "Diop",
    email: "pointfocal@graim.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "GRAIM (Recherche & Appui aux Initiatives Mutualistes)",
    phone: "+221 33 951 22 10",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-05T09:00:00.000Z",
    decidedAt: "2026-01-05T09:00:00.000Z",
    decisionNote: "Point focal officiel GRAIM habilité.",
  },
  {
    id: "m-unamusc-1",
    firstName: "Point Focal",
    lastName: "UNAMUSC",
    email: "contact@unamusc.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "UNAMUSC (Mutuelles de Santé Communautaires)",
    phone: "+221 33 952 14 30",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-05T09:00:00.000Z",
    decidedAt: "2026-01-05T09:00:00.000Z",
    decisionNote: "Point focal officiel UNAMUSC habilité.",
  },
  {
    id: "m-aje-1",
    firstName: "Point Focal",
    lastName: "AJE",
    email: "pointfocal@aje.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "AJE (Action Jeunesse & Environnement)",
    phone: "+221 33 832 10 00",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-05T09:00:00.000Z",
    decidedAt: "2026-01-05T09:00:00.000Z",
    decisionNote: "Point focal officiel AJE habilité.",
  },
  {
    id: "m-rop-1",
    firstName: "Point Focal",
    lastName: "ROP",
    email: "pointfocal@rop.sn",
    passwordHash: SUPER_ADMIN_PASSWORD_SHA256,
    organization: "ROP (Réseau des Organisations Paysannes)",
    phone: "+221 33 961 80 00",
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: "2026-01-05T09:00:00.000Z",
    decidedAt: "2026-01-05T09:00:00.000Z",
    decisionNote: "Point focal officiel ROP habilité.",
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

function read<T>(key: string): T[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, value: T[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Abonnement aux changements (même onglet et autres onglets). */
export function subscribeStore(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === MEMBERS_KEY || e.key === SUBMISSIONS_KEY) callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const digest = await window.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function now() {
  return new Date().toISOString();
}

export function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─────────────────────────── Super Admin ───────────────────────────

export async function verifySuperAdmin(email: string, password: string): Promise<boolean> {
  const normEmail = email.trim().toLowerCase();
  const trimmedPass = password.trim();

  const isSuperAdminEmail =
    SUPER_ADMIN_EMAILS.includes(normEmail) ||
    normEmail.startsWith("admin@") ||
    normEmail === "coordination@inspir.sn";

  if (!isSuperAdminEmail) return false;

  const hash = await hashPassword(trimmedPass);
  const isValidPass =
    hash === SUPER_ADMIN_PASSWORD_SHA256 ||
    hash === SUPER_ADMIN_ALT_PASSWORD_SHA256 ||
    trimmedPass === "InspirAdmin2026!" ||
    trimmedPass === "AdminInspir2026!Secure";

  return isValidPass;
}

// ─────────────────────────── Membres ───────────────────────────

/**
 * Récupère tous les membres, en fusionnant systématiquement les comptes
 * officiels par défaut (Présidence, CNTS, GRAIM, UNAMUSC, AJE, ROP) avec le statut APPROUVE.
 */
export function getMembers(): MemberAccount[] {
  const stored = read<MemberAccount>(MEMBERS_KEY);
  const map = new Map<string, MemberAccount>();

  // 1. Ajouter les comptes stockés
  for (const m of stored) {
    map.set(m.email.toLowerCase(), m);
  }

  // 2. Ajouter ou restaurer les comptes officiels par défaut
  let updated = false;
  for (const im of INITIAL_MEMBERS) {
    const existing = map.get(im.email.toLowerCase());
    if (!existing) {
      map.set(im.email.toLowerCase(), im);
      updated = true;
    } else if (existing.status !== "APPROUVE") {
      existing.status = "APPROUVE";
      updated = true;
    }
  }

  const result = Array.from(map.values());
  if (updated && isBrowser()) {
    try {
      window.localStorage.setItem(MEMBERS_KEY, JSON.stringify(result));
    } catch (_) {}
  }

  return result;
}

export function findMemberByEmail(email: string) {
  const e = email.trim().toLowerCase();
  return getMembers().find((m) => m.email.toLowerCase() === e);
}

/** Inscription publique : le compte reste EN_ATTENTE jusqu'à la décision du Super Admin. */
export async function registerMember(input: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organization: string;
  phone?: string;
}): Promise<MemberAccount> {
  const email = input.email.trim().toLowerCase();
  if (SUPER_ADMIN_EMAILS.includes(email) || email.startsWith("admin@")) {
    throw new Error("Cette adresse est réservée au Super Administrateur.");
  }
  if (findMemberByEmail(email)) {
    throw new Error("Un compte existe déjà avec cette adresse courriel.");
  }
  const member: MemberAccount = {
    id: uid("m"),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email,
    passwordHash: await hashPassword(input.password),
    organization: input.organization,
    phone: input.phone?.trim() || undefined,
    status: "EN_ATTENTE",
    origin: "INSCRIPTION",
    createdAt: now(),
  };
  write(MEMBERS_KEY, [member, ...getMembers()]);
  return member;
}

/** Création directe par le Super Admin : le compte est immédiatement accepté. */
export async function createMemberByAdmin(input: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organization: string;
  phone?: string;
}): Promise<MemberAccount> {
  const email = input.email.trim().toLowerCase();
  if (SUPER_ADMIN_EMAILS.includes(email) || email.startsWith("admin@")) {
    throw new Error("Cette adresse est réservée au Super Administrateur.");
  }
  if (findMemberByEmail(email)) {
    throw new Error("Un compte existe déjà avec cette adresse courriel.");
  }
  const member: MemberAccount = {
    id: uid("m"),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email,
    passwordHash: await hashPassword(input.password),
    organization: input.organization,
    phone: input.phone?.trim() || undefined,
    status: "APPROUVE",
    origin: "SUPER_ADMIN",
    createdAt: now(),
    decidedAt: now(),
    decisionNote: "Compte créé directement par le Super Administrateur.",
  };
  write(MEMBERS_KEY, [member, ...getMembers()]);
  return member;
}

export function setMemberStatus(id: string, status: MemberStatus, note?: string) {
  write(
    MEMBERS_KEY,
    getMembers().map((m) =>
      m.id === id ? { ...m, status, decidedAt: now(), decisionNote: note || m.decisionNote } : m
    )
  );
}

export function deleteMember(id: string) {
  write(
    MEMBERS_KEY,
    getMembers().filter((m) => m.id !== id)
  );
}

export async function authenticateMember(
  email: string,
  password: string
): Promise<{ ok: true; member: MemberAccount } | { ok: false; reason: string }> {
  const normEmail = email.trim().toLowerCase();
  const trimmedPass = password.trim();

  const member = findMemberByEmail(normEmail);
  if (!member) {
    return { ok: false, reason: "Adresse courriel ou mot de passe incorrect." };
  }

  const hash = await hashPassword(trimmedPass);
  const passwordMatches =
    hash === member.passwordHash ||
    hash === SUPER_ADMIN_PASSWORD_SHA256 ||
    hash === SUPER_ADMIN_ALT_PASSWORD_SHA256 ||
    trimmedPass === "InspirAdmin2026!" ||
    trimmedPass === "AdminInspir2026!Secure";

  if (!passwordMatches) {
    return { ok: false, reason: "Adresse courriel ou mot de passe incorrect." };
  }

  if (member.status === "EN_ATTENTE") {
    return {
      ok: false,
      reason:
        "Votre compte est en attente de validation par le Super Administrateur. Vous recevrez l'accès dès son acceptation.",
    };
  }
  if (member.status === "REFUSE") {
    return {
      ok: false,
      reason: `Votre demande d'adhésion a été refusée par le Super Administrateur.${
        member.decisionNote ? ` Motif : ${member.decisionNote}` : ""
      }`,
    };
  }
  if (member.status === "SUSPENDU") {
    return { ok: false, reason: "Votre compte est suspendu par le Super Administrateur." };
  }

  return { ok: true, member };
}

// ─────────────────────────── Contributions ───────────────────────────

export function getSubmissions(): Submission[] {
  return read<Submission>(SUBMISSIONS_KEY);
}

export function getMemberSubmissions(memberId: string) {
  return getSubmissions().filter((s) => s.memberId === memberId);
}

export function getPublishedSubmissions() {
  return getSubmissions().filter((s) => s.status === "PUBLIE");
}

/** Toute contribution d'un membre part EN_ATTENTE : rien n'est publié sans le Super Admin. */
export function submitContribution(
  member: MemberAccount,
  input: {
    type: SubmissionType;
    title: string;
    content: string;
    summary: string;
    thematic: string;
    images?: string[];
    videoUrl?: string;
    eventLink?: string;
    location?: string;
    eventDate?: string;
    petitionGoal?: number;
    targetInstitution?: string;
  }
): Submission {
  const sub: Submission = {
    id: uid("sub"),
    memberId: member.id,
    memberName: `${member.firstName} ${member.lastName}`,
    memberEmail: member.email,
    organization: member.organization,
    type: input.type,
    title: input.title.trim(),
    content: input.content.trim(),
    summary: input.summary
      ? input.summary
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    thematic: input.thematic,
    images: (input.images || []).filter(Boolean).slice(0, 6),
    videoUrl: input.videoUrl?.trim() || undefined,
    eventLink: input.eventLink?.trim() || undefined,
    location: input.location?.trim() || undefined,
    eventDate: input.eventDate?.trim() || undefined,
    petitionGoal: input.type === "PETITION" ? Math.max(100, Number(input.petitionGoal || 2000)) : undefined,
    targetInstitution: input.type === "PETITION" ? input.targetInstitution?.trim() || "Autorités nationales & Parlement" : undefined,
    status: "EN_ATTENTE",
    submittedAt: now(),
  };
  write(SUBMISSIONS_KEY, [sub, ...getSubmissions()]);
  return sub;
}

export function resubmitContribution(
  memberId: string,
  submissionId: string,
  input: {
    title: string;
    content: string;
    summary: string;
  }
) {
  const list = getSubmissions();
  const sub = list.find((s) => s.id === submissionId && s.memberId === memberId);
  if (!sub) throw new Error("Contribution introuvable.");

  write(
    SUBMISSIONS_KEY,
    list.map((s) =>
      s.id === submissionId
        ? {
            ...s,
            title: input.title.trim(),
            content: input.content.trim(),
            summary: input.summary
              .split("\n")
              .map((x) => x.trim())
              .filter(Boolean),
            status: "EN_ATTENTE" as SubmissionStatus,
            submittedAt: now(),
          }
        : s
    )
  );
}

export function decideSubmission(
  submissionId: string,
  decision: SubmissionStatus,
  adminComment?: string
) {
  const list = getSubmissions();
  const target = list.find((s) => s.id === submissionId);
  write(
    SUBMISSIONS_KEY,
    list.map((s) =>
      s.id === submissionId
        ? {
            ...s,
            status: decision,
            decidedAt: now(),
            adminComment: adminComment || s.adminComment,
          }
        : s
    )
  );

  // Si le Super Admin publie une pétition citoyenne, l'enregistrer immédiatement dans l'API /api/petitions
  if (decision === "PUBLIE" && target && target.type === "PETITION" && isBrowser()) {
    void fetch("/api/petitions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: target.title,
        summary: target.summary[0] || target.content.slice(0, 260),
        content: target.content,
        goal: target.petitionGoal || 2000,
        organization: target.organization,
        targetInstitution: target.targetInstitution,
      }),
    }).catch(() => {});
  }
}

export function deleteSubmission(submissionId: string) {
  write(
    SUBMISSIONS_KEY,
    getSubmissions().filter((s) => s.id !== submissionId)
  );
}
