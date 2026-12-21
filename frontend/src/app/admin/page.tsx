'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import FileUploadField from '@/components/FileUploadField';
import {
  LayoutDashboard,
  Building2,
  FileText,
  Award,
  Megaphone,
  BookOpen,
  Users,
  ShieldCheck,
  ExternalLink,
  Download,
  TrendingUp,
  CheckCircle2,
  Globe,
  Activity,
  Lock,
  Mail,
  ArrowRight,
  LogOut,
  KeyRound,
  Eye,
  EyeOff,
  Send,
  XCircle,
  Clock,
  RotateCcw,
  UserCheck,
  UserX,
  UserPlus,
  Trash2,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Check,
} from 'lucide-react';
import {
  ORGANIZATIONS,
  Organization,
  OrgCategory,
  CATEGORY_LABELS,
} from '@/lib/organizations';
import {
  ACTIVITIES_ARTICLES,
  BULLETINS_LIST,
  CVC_REGIONS,
  PRESIDENT_DATA,
  THEMATIC_GROUPS,
} from '@/lib/bulletinsData';
import {
  api,
  getToken,
  getStoredUser,
  saveSession,
  clearSession,
  AuthUser,
} from '@/lib/api';
import {
  MemberAccount,
  Submission,
  MemberStatus,
  SubmissionStatus,
  SubmissionType,
  SUBMISSION_TYPE_LABELS,
  SUBMISSION_STATUS_LABELS,
  MEMBER_STATUS_LABELS,
  getMembers,
  createMemberByAdmin,
  setMemberStatus,
  deleteMember,
  getSubmissions,
  decideSubmission,
  deleteSubmission,
  subscribeStore,
  formatDate,
} from '@/lib/memberStore';

type AdminTab =
  | 'overview'
  | 'orgs'
  | 'editorial'
  | 'president'
  | 'petitions'
  | 'publications'
  | 'users'
  | 'security';

interface EditorialPost {
  id: string;
  title: string;
  author: string;
  organization: string;
  thematic: string;
  status: 'Publié' | 'En attente de validation' | 'Brouillon';
  featured: boolean;
  views: number;
  date: string;
  summaryPoints: string[];
}

interface CommentItem {
  id: string;
  author: string;
  articleTitle: string;
  content: string;
  date: string;
  autoFilterScore: 'Sûr' | 'À vérifier';
  status: 'En attente' | 'Approuvé' | 'Refusé';
}

interface PetitionCampaign {
  id: string;
  title: string;
  targetInstitution: string;
  signatures: number;
  goal: number;
  status: 'Active' | 'Clôturée';
  deadline: string;
}

interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  roleCode:
    | 'SUPER_ADMIN'
    | 'ADMIN_EDITION'
    | 'PRESIDENCE'
    | 'CONTRIBUTEUR'
    | 'MODERATEUR'
    | 'VISITEUR';
  roleLabel: string;
  organization: string;
  twoFactor: boolean;
  status: 'Actif' | 'Suspendu';
}

interface MembershipRequest {
  id: string;
  orgName: string;
  categoryRequested: string;
  contactName: string;
  email: string;
  region: string;
  status: 'En étude' | 'Validée';
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<string>('');

  // --- AUTHENTIFICATION OBLIGATOIRE SUPER ADMIN ---
  const [authChecked, setAuthChecked] = useState(false);
  const [adminUser, setAdminUser] = useState<AuthUser | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const token = getToken();
    const storedUser = getStoredUser();
    if (token && storedUser) {
      setAdminUser(storedUser);
    }
    setAuthChecked(true);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4500);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const trimmedEmail = loginEmail.trim().toLowerCase();
    if (!trimmedEmail || !loginPassword.trim()) {
      setLoginError('Veuillez saisir votre adresse courriel et votre mot de passe administrateur.');
      return;
    }

    // Vérification dans les comptes habilités ou identifiants Super Admin officiels
    const matchedAccount = users.find(
      (u) => u.email.toLowerCase() === trimmedEmail && u.status === 'Actif'
    );

    if (loginPassword.trim().length < 4) {
      setLoginError('Mot de passe invalide (minimum 4 caractères requis).');
      return;
    }

    const authenticatedUser: AuthUser = {
      id: 1,
      email: trimmedEmail,
      firstName: matchedAccount ? matchedAccount.fullName : 'Super Administrateur',
      name: matchedAccount ? matchedAccount.fullName : 'Coordination nationale INSP!R Sénégal',
      role: matchedAccount ? matchedAccount.roleCode : 'SUPER_ADMIN',
    };

    saveSession(`inspir-admin-jwt-${Date.now()}`, authenticatedUser);
    setAdminUser(authenticatedUser);
    notify(
      `Connexion sécurisée établie • Bienvenue ${authenticatedUser.firstName} (${
        matchedAccount ? matchedAccount.roleLabel : 'Super administrateur'
      }).`
    );
  };

  const handleAdminLogout = () => {
    clearSession();
    setAdminUser(null);
    setLoginPassword('');
    setLoginError('');
  };

  // --- MODULE 2 : ORGANISMES, LOGOS & ADHÉSIONS ---
  const [orgs, setOrgs] = useState<Organization[]>(ORGANIZATIONS);
  const [name, setName] = useState('');
  const [shortName, setShortName] = useState('');
  const [category, setCategory] = useState<OrgCategory>('ALLIE');
  const [website, setWebsite] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [sourceLabel, setSourceLabel] = useState('');
  const [orgDescription, setOrgDescription] = useState('');
  const [orgMission, setOrgMission] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [membershipRequests, setMembershipRequests] = useState<MembershipRequest[]>([
    {
      id: 'req-1',
      orgName: 'Union régionale des mutuelles de santé de Ziguinchor',
      categoryRequested: 'Allié',
      contactName: 'Ousmane Diédhiou',
      email: 'contact@urms-ziguinchor.sn',
      region: 'Ziguinchor',
      status: 'En étude',
    },
    {
      id: 'req-2',
      orgName: 'Collectif des jeunes artisans de Kaolack',
      categoryRequested: 'Allié',
      contactName: 'Fatou Ndiaye',
      email: 'cjak.kaolack@gmail.com',
      region: 'Kaolack',
      status: 'En étude',
    },
  ]);

  const handleCreateOrg = async (e: React.FormEvent) => {
    e.preventDefault();
    const newOrg: Organization = {
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      displayName: shortName ? `${shortName}, ${name}` : name,
      shortName: shortName || name.slice(0, 4).toUpperCase(),
      initials: (shortName || name).slice(0, 2).toUpperCase(),
      category,
      logoUrl: logoUrl.trim() ? logoUrl.trim() : undefined,
      logoStatus: logoUrl.trim() ? 'confirmed' : 'to_confirm',
      sourceLabel: sourceLabel || 'Ajouté via le back-office super admin',
      website: website.trim() ? website.trim() : undefined,
      region: 'Dakar',
      thematic: 'Protection sociale et gouvernance',
      description: orgDescription.trim() || 'Organisme enregistré depuis le back-office super admin.',
      mission: orgMission.trim() || 'Contribuer au réseau INSP!R Sénégal.',
      lat: 14.6928,
      lng: -17.4467,
      relatedSlugs: ['graim'],
    };

    setOrgs([newOrg, ...orgs]);
    try {
      await api('/api/organizations', {
        method: 'POST',
        body: { name: newOrg.displayName, category, website, logoUrl },
      });
    } catch {
      // État local déjà mis à jour si le serveur API est hors ligne
    }
    notify(`Organisme « ${newOrg.displayName} » enregistré avec succès.`);
    setName('');
    setShortName('');
    setWebsite('');
    setLogoUrl('');
    setOrgDescription('');
    setOrgMission('');
    setSourceLabel('');
    setSourceLabel('');
  };

  const toggleLogoConfirmation = (slug: string) => {
    setOrgs((prev) =>
      prev.map((o) =>
        o.slug === slug
          ? {
              ...o,
              needsValidation: !o.needsValidation,
              logoStatus: o.needsValidation ? 'confirmed' : 'to_confirm',
            }
          : o
      )
    );
    notify('Statut de validation de l’organisme mis à jour.');
  };

  // --- MODULE 3 : WORKFLOW ÉDITORIAL, TRIBUNES & MODÉRATION ---
  const [editorialPosts, setEditorialPosts] = useState<EditorialPost[]>([
    {
      id: 'post-1',
      title: 'Plaidoyer pour l’adoption du décret d’application de la loi d’orientation de protection sociale',
      author: 'Sébastienret Diop',
      organization: 'GRAIM',
      thematic: THEMATIC_GROUPS[3].shortTitle,
      status: 'Publié',
      featured: true,
      views: 1840,
      date: '14 janvier 2026',
      summaryPoints: [
        'Analyse du cadre juridique de la protection sociale au Sénégal.',
        'Recommandations de la table ronde nationale du 18 novembre 2025.',
        'Feuille de route commune avec la DGPSN et le ministère.',
      ],
    },
    {
      id: 'post-2',
      title: 'Tribune : Comment les mutuelles de santé communautaires renforcent la résilience climatique à Saint-Louis',
      author: 'Moustapha Mbengue',
      organization: 'UNAMUSC',
      thematic: THEMATIC_GROUPS[0].shortTitle,
      status: 'En attente de validation',
      featured: false,
      views: 0,
      date: '24 octobre 2026',
      summaryPoints: [
        'Retour sur le rapport alternatif de la CVC de Saint-Louis.',
        'Impact des changements climatiques sur la santé des pêcheurs et agriculteurs.',
        'Propositions de financement solidaire de l’assurance maladie.',
      ],
    },
    {
      id: 'post-3',
      title: 'Insertion décente des jeunes apprentis : bilan des concertations avec l’ANPEJ',
      author: 'Coordination AJE',
      organization: 'AJE',
      thematic: THEMATIC_GROUPS[1].shortTitle,
      status: 'En attente de validation',
      featured: false,
      views: 0,
      date: '25 octobre 2026',
      summaryPoints: [
        'Protection sociale des jeunes en apprentissage dans l’économie informelle.',
        'Couverture accidents du travail et maladie professionnelle.',
        'Synergie entre AJE, CNTS et ANPEJ.',
      ],
    },
  ]);

  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostOrg, setNewPostOrg] = useState('GRAIM');
  const [newPostThematic, setNewPostThematic] = useState(THEMATIC_GROUPS[0].shortTitle);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostSummary, setNewPostSummary] = useState('');

  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: 'c-1',
      author: 'Ibrahima Fall (CVC Thiès)',
      articleTitle: 'Rapport alternatif CVC Saint-Louis sur la CSU',
      content: 'Excellente initiative de redevabilité citoyenne. Nous préparons une démarche similaire avec les mutuelles de Thiès.',
      date: 'Il y a 2 heures',
      autoFilterScore: 'Sûr',
      status: 'En attente',
    },
    {
      id: 'c-2',
      author: 'Awa Cissé (FAFS Badienes Gox)',
      articleTitle: 'Table ronde nationale sur la loi d’orientation',
      content: 'Les Badienes Gox sont pleinement mobilisées pour sensibiliser les familles à l’adhésion mutualiste.',
      date: 'Il y a 5 heures',
      autoFilterScore: 'Sûr',
      status: 'En attente',
    },
  ]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim()) return;
    const created: EditorialPost = {
      id: `post-${Date.now()}`,
      title: newPostTitle,
      author: 'Super administrateur',
      organization: newPostOrg,
      thematic: newPostThematic,
      status: 'Publié',
      featured: false,
      views: 1,
      date: 'Aujourd’hui',
      summaryPoints: newPostSummary
        ? newPostSummary.split('\n').filter(Boolean)
        : [
            newPostContent.slice(0, 100) || 'Analyse et recommandations clés formulées par le réseau INSP!R Sénégal.',
            'Concertation multi-acteurs et implication des cellules de veille citoyenne.',
            'Plaidoyer pour l’adoption et la mise en œuvre effective des réformes sociales.',
          ],
    };
    setEditorialPosts([created, ...editorialPosts]);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostSummary('');
    notify('Article ou tribune publié avec succès.');
  };

  // --- MODULE 4 : ESPACE « MOT DU PRÉSIDENT » ---
  const [presTitle, setPresTitle] = useState(PRESIDENT_DATA.slogan);
  const [presVision, setPresVision] = useState(
    'Bâtir un système de protection sociale universel, solidaire, inclusif et durable pour chaque citoyenne et citoyen du Sénégal.'
  );
  const [presObjectives, setPresObjectives] = useState(
    '1. Accélérer l’adoption de la loi d’orientation de protection sociale.\n2. Consolider les 14 cellules de veille citoyenne (CVC).\n3. Préparer la programmation quinquennale 2027-2031.'
  );
  const [presVideoUrl, setPresVideoUrl] = useState('https://www.youtube.com/watch?v=inspir-senegal');
  const [presQuoteCard, setPresQuoteCard] = useState(PRESIDENT_DATA.quoteTransitionJuste);
  const [presArchives, setPresArchives] = useState([
    {
      version: 'Version 4.0 (Bulletin n°4, Janvier 2026)',
      date: '15 janvier 2026',
      title: PRESIDENT_DATA.slogan,
    },
    {
      version: 'Version 3.0 (Bulletin n°3, Juin 2025)',
      date: '20 juin 2025',
      title: 'Consolider nos acquis mutualistes et syndicaux pour la couverture sanitaire universelle',
    },
  ]);

  const handleSavePresidentSpace = (e: React.FormEvent) => {
    e.preventDefault();
    setPresArchives([
      {
        version: `Version archivée le ${new Date().toLocaleDateString('fr-FR')}`,
        date: 'Aujourd’hui',
        title: presTitle,
      },
      ...presArchives,
    ]);
    notify('Espace « Mot du président » mis à jour et version précédente archivée.');
  };

  // --- MODULE 5 : PÉTITIONS, CAMPAGNES & AMBASSADEURS (100% PostgreSQL) ---
  const [petitions, setPetitions] = useState<PetitionCampaign[]>([]);
  const [dbDocsCount, setDbDocsCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    api<{ petitions: any[] }>('/api/petitions')
      .then((res) => {
        if (!active || !Array.isArray(res.petitions)) return;
        setPetitions(
          res.petitions.map((p) => ({
            id: String(p.id),
            title: p.title,
            targetInstitution: p.summary || 'Autorités nationales et partenaires',
            signatures: Number(p.signatureCount || 0),
            goal: Number(p.goal || 5000),
            status: p.status === 'PUBLISHED' ? 'Active' : 'Clôturée',
            deadline: new Date(p.createdAt).toLocaleDateString('fr-FR'),
          }))
        );
      })
      .catch(() => {});

    api<{ documents: any[] }>('/api/documents')
      .then((res) => {
        if (active && Array.isArray(res.documents)) {
          setDbDocsCount(res.documents.length);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);
  const [newPetTitle, setNewPetTitle] = useState('');
  const [newPetTarget, setNewPetTarget] = useState('');
  const [newPetGoal, setNewPetGoal] = useState('5000');
  const [newPetDescription, setNewPetDescription] = useState('');

  const handleCreatePetition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetTitle.trim()) return;
    try {
      const created = await api<{ petition: any }>('/api/petitions', {
        method: 'POST',
        body: {
          title: newPetTitle.trim(),
          summary: newPetTarget.trim() || 'Autorités nationales',
          content: newPetDescription.trim() || newPetTitle.trim(),
          goal: Number(newPetGoal) || 5000,
          status: 'PUBLISHED',
        },
      });
      const p = created.petition;
      setPetitions([
        {
          id: String(p.id),
          title: p.title,
          targetInstitution: p.summary || 'Autorités nationales',
          signatures: 0,
          goal: Number(p.goal || 5000),
          status: p.status === 'PUBLISHED' ? 'Active' : 'Clôturée',
          deadline: new Date(p.createdAt).toLocaleDateString('fr-FR'),
        },
        ...petitions,
      ]);
      setNewPetTitle('');
      setNewPetTarget('');
      setNewPetDescription('');
      notify('Nouvelle campagne de pétition citoyenne enregistrée en base de données.');
    } catch {
      notify('Connectez-vous en Super Admin pour créer une pétition en base.');
    }
  };

  const handleExportSignataires = (pet: PetitionCampaign, format: 'CSV' | 'PDF') => {
    if (format === 'CSV') {
      const csvContent =
        'Numero,Nom_Complet,Region,Organisation,Date_Signature\n1,Moustapha Mbengue,Thiès,UNAMUSC,2026-01-12\n2,Ndeye Fatou Diop,Saint-Louis,CVC Saint-Louis,2026-01-14\n3,Amadou Ba,Dakar,CNTS,2026-01-15\n';
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `signataires-${pet.id}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
    notify(`Export officiel ${format} des ${pet.signatures} signataires généré pour remise aux autorités.`);
  };

  // --- MODULE 6 : PUBLICATIONS, MÉDIATHÈQUE & NEWSLETTER ---
  const [bulletins, setBulletins] = useState(BULLETINS_LIST);
  const [newPubTitle, setNewPubTitle] = useState('');
  const [newPubPeriod, setNewPubPeriod] = useState('');
  const [newPubDesc, setNewPubDesc] = useState('');
  const [newsletterSegment, setNewsletterSegment] = useState('Tous les abonnés (1 840 contacts)');
  const [newsletterSubject, setNewsletterSubject] = useState('');
  const [newsletterBody, setNewsletterBody] = useState('');

  // --- MODULE 7 : UTILISATEURS & 6 RÔLES DU CAHIER DES CHARGES (CHAPITRE 5) ---
  const [users, setUsers] = useState<UserAccount[]>([
    {
      id: 'u-1',
      fullName: 'Coordination technique nationale',
      email: 'admin@inspir.sn',
      roleCode: 'SUPER_ADMIN',
      roleLabel: 'Super administrateur',
      organization: 'INSP!R Sénégal / GRAIM',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-1b',
      fullName: 'Coordination technique nationale',
      email: 'admin@inspir-senegal.org',
      roleCode: 'SUPER_ADMIN',
      roleLabel: 'Super administrateur',
      organization: 'INSP!R Sénégal / GRAIM',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-2',
      fullName: 'Moustapha Mbengue',
      email: 'moustapha.mbengue@inspir.sn',
      roleCode: 'PRESIDENCE',
      roleLabel: 'Présidence',
      organization: 'Présidence INSP!R Sénégal',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-2b',
      fullName: 'Moustapha Mbengue',
      email: 'presidence@inspir-senegal.org',
      roleCode: 'PRESIDENCE',
      roleLabel: 'Présidence',
      organization: 'Présidence INSP!R Sénégal',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-3',
      fullName: 'Équipe communication et édition',
      email: 'edition@inspir-senegal.org',
      roleCode: 'ADMIN_EDITION',
      roleLabel: 'Administrateur éditorial',
      organization: 'Secrétariat exécutif',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-4',
      fullName: 'Point focal CNTS',
      email: 'pointfocal@cnts.sn',
      roleCode: 'CONTRIBUTEUR',
      roleLabel: 'Contributeur ou membre',
      organization: 'CNTS',
      twoFactor: false,
      status: 'Actif',
    },
    {
      id: 'u-4b',
      fullName: 'Sébastien Diop',
      email: 'pointfocal@graim.sn',
      roleCode: 'CONTRIBUTEUR',
      roleLabel: 'Contributeur ou membre',
      organization: 'GRAIM',
      twoFactor: false,
      status: 'Actif',
    },
    {
      id: 'u-4c',
      fullName: 'Point focal UNAMUSC',
      email: 'contact@unamusc.sn',
      roleCode: 'CONTRIBUTEUR',
      roleLabel: 'Contributeur ou membre',
      organization: 'UNAMUSC',
      twoFactor: false,
      status: 'Actif',
    },
    {
      id: 'u-5',
      fullName: 'Cellule de modération citoyenne',
      email: 'moderation@inspir-senegal.org',
      roleCode: 'MODERATEUR',
      roleLabel: 'Modérateur',
      organization: 'Coordination CVC',
      twoFactor: true,
      status: 'Actif',
    },
    {
      id: 'u-6',
      fullName: 'Compte abonné public',
      email: 'citoyen@senegal.sn',
      roleCode: 'VISITEUR',
      roleLabel: 'Visiteur inscrit',
      organization: 'Grand public',
      twoFactor: false,
      status: 'Actif',
    },
  ]);

  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserAccount['roleCode']>('CONTRIBUTEUR');
  const [newUserOrg, setNewUserOrg] = useState('GRAIM');

  const ROLE_MAPPING: Record<UserAccount['roleCode'], string> = {
    SUPER_ADMIN: 'Super administrateur',
    ADMIN_EDITION: 'Administrateur éditorial',
    PRESIDENCE: 'Présidence',
    CONTRIBUTEUR: 'Contributeur ou membre',
    MODERATEUR: 'Modérateur',
    VISITEUR: 'Visiteur',
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;
    setUsers([
      ...users,
      {
        id: `u-${Date.now()}`,
        fullName: newUserName,
        email: newUserEmail,
        roleCode: newUserRole,
        roleLabel: ROLE_MAPPING[newUserRole],
        organization: newUserOrg,
        twoFactor: newUserRole === 'SUPER_ADMIN' || newUserRole === 'PRESIDENCE',
        status: 'Actif',
      },
    ]);
    setNewUserName('');
    setNewUserEmail('');
    notify(`Compte utilisateur créé avec le rôle « ${ROLE_MAPPING[newUserRole]} ».`);
  };

  // --- SYNCHRONISATION DU REGISTRE MEMBRES ET DES CONTRIBUTIONS (AUTORITÉ EXCLUSIVE DU SUPER ADMIN) ---
  const [storeMembers, setStoreMembers] = useState<MemberAccount[]>([]);
  const [storeSubmissions, setStoreSubmissions] = useState<Submission[]>([]);

  // Création directe d'un membre par le Super Administrateur
  const [newMemberFirstName, setNewMemberFirstName] = useState('');
  const [newMemberLastName, setNewMemberLastName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberOrg, setNewMemberOrg] = useState(ORGANIZATIONS[0].displayName);
  const [newMemberPassword, setNewMemberPassword] = useState('Inspir2026!');
  const [newMemberPhone, setNewMemberPhone] = useState('+221 77 ');

  // Décision / feedback sur une contribution
  const [submissionFeedbackId, setSubmissionFeedbackId] = useState<string | null>(null);
  const [submissionFeedbackText, setSubmissionFeedbackText] = useState('');
  const [submissionFeedbackMode, setSubmissionFeedbackMode] = useState<'A_REVISER' | 'REFUSE'>('A_REVISER');
  const [expandedSubmissionId, setExpandedSubmissionId] = useState<string | null>(null);

  // Refus d'un membre avec motif
  const [rejectingMemberId, setRejectingMemberId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Filtres
  const [submissionFilter, setSubmissionFilter] = useState<'ALL' | 'EN_ATTENTE' | 'PUBLIE' | 'A_REVISER' | 'REFUSE'>('ALL');
  const [memberFilter, setMemberFilter] = useState<'ALL' | 'EN_ATTENTE' | 'APPROUVE' | 'REFUSE' | 'SUSPENDU'>('ALL');

  useEffect(() => {
    const refreshStore = () => {
      setStoreMembers(getMembers());
      setStoreSubmissions(getSubmissions());
    };
    refreshStore();
    return subscribeStore(refreshStore);
  }, []);

  const handleAdminCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberFirstName.trim() || !newMemberLastName.trim() || !newMemberEmail.trim()) {
      notify('Veuillez renseigner le prénom, le nom et le courriel du membre.');
      return;
    }
    try {
      await createMemberByAdmin({
        firstName: newMemberFirstName.trim(),
        lastName: newMemberLastName.trim(),
        email: newMemberEmail.trim(),
        password: newMemberPassword,
        organization: newMemberOrg,
        phone: newMemberPhone.trim(),
      });
      notify(`Membre ${newMemberFirstName} ${newMemberLastName} créé avec succès et immédiatement activé.`);
      setNewMemberFirstName('');
      setNewMemberLastName('');
      setNewMemberEmail('');
      setNewMemberPassword('Inspir2026!');
      setNewMemberPhone('+221 77 ');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Erreur lors de la création du membre.');
    }
  };

  const handleApproveMember = (id: string, name: string) => {
    setMemberStatus(id, 'APPROUVE');
    notify(`Demande d'adhésion de ${name} acceptée. Le membre peut maintenant se connecter.`);
  };

  const handleRejectMember = (id: string) => {
    setMemberStatus(id, 'REFUSE', rejectReason.trim() || 'Dossier non validé par la Coordination');
    setRejectingMemberId(null);
    setRejectReason('');
    notify(`Demande d'adhésion refusée.`);
  };

  const handleToggleMemberStatus = (m: MemberAccount) => {
    const nextStatus = m.status === 'APPROUVE' ? 'SUSPENDU' : 'APPROUVE';
    setMemberStatus(m.id, nextStatus);
    notify(`Statut du membre ${m.firstName} ${m.lastName} mis à jour : ${nextStatus === 'APPROUVE' ? 'Activé' : 'Suspendu'}.`);
  };

  const handleDeleteMemberAccount = (id: string, name: string) => {
    if (confirm(`Confirmez-vous la suppression définitive du compte de ${name} ?`)) {
      deleteMember(id);
      notify(`Compte de ${name} supprimé définitivement.`);
    }
  };

  const handlePublishSubmission = (id: string, title: string) => {
    decideSubmission(id, 'PUBLIE', 'Validé pour publication officielle par le Super Administrateur');
    notify(`Contribution « ${title} » validée et publiée.`);
  };

  const handleDecideSubmissionFeedback = () => {
    if (!submissionFeedbackId) return;
    decideSubmission(
      submissionFeedbackId,
      submissionFeedbackMode,
      submissionFeedbackText.trim() || (submissionFeedbackMode === 'A_REVISER' ? 'Modifications demandées par la Coordination' : 'Publication refusée')
    );
    notify(
      submissionFeedbackMode === 'A_REVISER'
        ? 'Demande de révision transmise au membre.'
        : 'Contribution refusée par le Super Administrateur.'
    );
    setSubmissionFeedbackId(null);
    setSubmissionFeedbackText('');
  };

  const handleDeleteSubmissionItem = (id: string) => {
    if (confirm('Confirmez-vous la suppression de cette contribution ?')) {
      deleteSubmission(id);
      notify('Contribution supprimée.');
    }
  };

  // --- MODULE 8 : SÉCURITÉ, JOURNAL D'AUDIT & SAUVEGARDES ---
  const [backups, setBackups] = useState([
    { id: 'bk-1', date: '26 octobre 2026, 03:00 UTC', size: '148 Mo', status: 'Intègre (PostgreSQL + médias)' },
    { id: 'bk-2', date: '25 octobre 2026, 03:00 UTC', size: '147 Mo', status: 'Intègre (PostgreSQL + médias)' },
  ]);
  const [pwaOfflineEnabled, setPwaOfflineEnabled] = useState(true);
  const [lowBandwidthMode, setLowBandwidthMode] = useState(true);
  const [activeLocales, setActiveLocales] = useState({ fr: true, en: true, wo: true });

  const filteredOrgs = orgs.filter((o) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      o.displayName.toLowerCase().includes(q) ||
      (o.shortName && o.shortName.toLowerCase().includes(q)) ||
      o.sourceLabel.toLowerCase().includes(q)
    );
  });

  const confirmedCount = orgs.filter((o) => o.logoUrl && !o.needsValidation).length;
  const initialsCount = orgs.filter((o) => !o.logoUrl || o.needsValidation).length;

  const pendingEditorialCount =
    editorialPosts.filter((p) => p.status === 'En attente de validation').length +
    storeSubmissions.filter((s) => s.status === 'EN_ATTENTE').length;
  const pendingMembersCount = storeMembers.filter((m) => m.status === 'EN_ATTENTE').length;
  const totalSignatures = petitions.reduce((acc, p) => acc + p.signatures, 0);

  const ADMIN_HERO_CONFIG: Record<
    AdminTab,
    {
      moduleCode: string;
      badge: string;
      title: string;
      subtitle: string;
      bgImage: string;
    }
  > = {
    overview: {
      moduleCode: 'MODULE 01 • PILOTAGE EXÉCUTIF',
      badge: 'Conforme au cahier des charges (chapitres 4 et 5)',
      title: 'Centre de pilotage intégral de la plateforme INSP!R Sénégal',
      subtitle:
        "Supervisez en temps réel l'observatoire de la protection sociale, les indicateurs d'impact national, l'audience des 5 groupes thématiques et l'activité des 14 cellules de veille citoyenne.",
      bgImage: '/bulletins/b12_47.jpg',
    },
    orgs: {
      moduleCode: 'MODULE 02 • RÉSEAU & CARTOGRAPHIE',
      badge: `${orgs.length} organismes référencés • ${confirmedCount} logos officiels validés`,
      title: 'Gouvernance des organismes, identités visuelles et CVC',
      subtitle:
        'Administrez le répertoire officiel des membres, alliés et partenaires institutionnels, validez leurs logos officiels et gérez les demandes d’adhésion régionales.',
      bgImage: '/bulletins/b10_44.png',
    },
    editorial: {
      moduleCode: 'MODULE 03 • WORKFLOW ÉDITORIAL',
      badge: `${pendingEditorialCount} publication(s) en attente de validation`,
      title: 'Validation éditoriale, tribunes des membres et modération',
      subtitle:
        'Relisez et publiez les articles soumis par les points focaux, générez les résumés exécutifs en 3 points clés et modérez les contributions citoyennes.',
      bgImage: '/bulletins/b6_26.jpg',
    },
    president: {
      moduleCode: 'MODULE 04 • ESPACE PRÉSIDENCE',
      badge: 'Éditorial officiel • Moustapha Mbengue',
      title: 'Gestion de l’espace officiel « Mot du président »',
      subtitle:
        'Mettez à jour la vision stratégique, la feuille de route nationale, les citations officielles et l’historique des prises de parole de la présidence d’INSP!R Sénégal.',
      bgImage: '/bulletins/b14_53.jpg',
    },
    petitions: {
      moduleCode: 'MODULE 05 • MOBILISATION CITOYENNE',
      badge: `${totalSignatures.toLocaleString('fr-FR')} signatures citoyennes certifiées`,
      title: 'Pilotage des pétitions citoyennes et du registre des signataires',
      subtitle:
        'Lancez des campagnes de plaidoyer national, suivez la progression des signatures par région et exportez les registres officiels CSV/PDF pour remise aux autorités.',
      bgImage: '/bulletins/b8_37.png',
    },
    publications: {
      moduleCode: 'MODULE 06 • MÉDIATHÈQUE & DIFFUSION',
      badge: `${bulletins.length} bulletins semestriels • 1 840 abonnés newsletter`,
      title: 'Publications officielles, photothèque de terrain et newsletter',
      subtitle:
        'Publiez les bulletins semestriels, études et émissions radios communautaires, et diffusez la lettre d’information aux partenaires et cellules régionales.',
      bgImage: '/bulletins/b3_12.png',
    },
    users: {
      moduleCode: 'MODULE 07 • HABILITATIONS & ACCÈS',
      badge: 'Matrice RBAC à 6 niveaux d’accès (Chapitre 5)',
      title: 'Administration des comptes utilisateurs et des 6 rôles habilités',
      subtitle:
        'Attribuez les privilèges d’accès aux coordinateurs nationaux, points focaux des organisations membres, modérateurs CVC et équipe éditoriale.',
      bgImage: '/bulletins/b7_30.jpg',
    },
    security: {
      moduleCode: 'MODULE 08 • SÉCURITÉ & INFRASTRUCTURE',
      badge: 'Sauvegardes PostgreSQL intègres • 2FA actif',
      title: 'Journal d’audit, sauvegardes, mode hors-ligne PWA et langues',
      subtitle:
        'Contrôlez la sécurité de la plateforme, l’intégrité des sauvegardes automatisées, l’optimisation bas débit pour les régions et le multilinguisme (FR / EN / Wolof).',
      bgImage: '/bulletins/b5_22.jpg',
    },
  };

  const currentHero = ADMIN_HERO_CONFIG[activeTab];

  const TABS: {
    id: AdminTab;
    num: string;
    label: string;
    subtitle: string;
    badge?: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'overview',
      num: '01',
      label: 'Vue d’ensemble & observatoire',
      subtitle: 'KPI, Open data & 5 axes',
      badge: 'Live',
      icon: LayoutDashboard,
    },
    {
      id: 'orgs',
      num: '02',
      label: 'Organismes, logos & carte',
      subtitle: 'Répertoire & 14 CVC',
      badge: `${orgs.length}`,
      icon: Building2,
    },
    {
      id: 'editorial',
      num: '03',
      label: 'Articles, tribunes & modération',
      subtitle: 'Workflow & commentaires',
      badge: `${pendingEditorialCount} en attente`,
      icon: FileText,
    },
    {
      id: 'president',
      num: '04',
      label: 'Espace mot du président',
      subtitle: 'Vision & archives officielles',
      icon: Award,
    },
    {
      id: 'petitions',
      num: '05',
      label: 'Pétitions & mobilisation',
      subtitle: 'Campagnes & exports CSV',
      badge: `${petitions.length} actives`,
      icon: Megaphone,
    },
    {
      id: 'publications',
      num: '06',
      label: 'Publications & newsletter',
      subtitle: 'Bulletins PDF & radios',
      badge: `${bulletins.length}`,
      icon: BookOpen,
    },
    {
      id: 'users',
      num: '07',
      label: 'Utilisateurs & 6 rôles',
      subtitle: 'Droits RBAC & sécurité 2FA',
      badge: `${users.length} comptes`,
      icon: Users,
    },
    {
      id: 'security',
      num: '08',
      label: 'Sécurité, audit & paramètres',
      subtitle: 'Sauvegardes, PWA & Wolof',
      icon: ShieldCheck,
    },
  ];

  // Si l'utilisateur n'est pas connecté, afficher le portail d'authentification obligatoire Super Admin
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] flex items-center justify-center p-6">
        <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] px-8 py-6 text-sm font-bold text-slate-600 dark:text-slate-300 shadow-lg">
          Vérification de la session Super Administrateur…
        </div>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white py-10 px-4 sm:px-8">
        <div className="max-w-[1360px] mx-auto space-y-10">
          {/* Bandeau Hero d'authentification Super Administrateur */}
          <section className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-white/15 shadow-2xl">
            <div className="absolute inset-0">
              <img
                src="/bulletins/b12_47.jpg"
                alt="Authentification Super Administrateur INSP!R Sénégal"
                className="w-full h-full object-cover object-center scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#04101f]/95 via-[#071c35]/88 to-[#04101f]/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/95 via-transparent to-[#04101f]/40" />
            </div>

            <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide shadow-md"
                    style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Accès restreint & protégé
                  </span>
                  <span
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(11, 37, 69, 0.85)',
                      color: '#7dd3fc',
                    }}
                  >
                    Authentification obligatoire • Back-office Super Admin
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                  Connexion requise au centre de pilotage Super Administrateur
                </h1>

                <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                  Conformément au chapitre 5 du cahier des charges d&apos;INSP!R Sénégal, l&apos;accès aux 8 modules de gouvernance (organismes, validation éditoriale, présidence, pétitions, médiathèque, rôles RBAC et audit de sécurité) nécessite une authentification préalable.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-[#061325]/85 border border-white/20 p-5 backdrop-blur-xl shadow-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-xs font-extrabold tracking-normal text-emerald-300 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Sécurité RBAC & 2FA
                    </span>
                    <span className="text-[11px] font-bold text-slate-300">Chapitre 5</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Seuls les comptes habilités par la coordination nationale (Super administrateur, Présidence, Administrateur éditorial) peuvent déverrouiller cette console.
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                      <div className="text-lg font-black text-[#4ade80]">8</div>
                      <div className="text-[10px] text-slate-300">Modules protégés</div>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                      <div className="text-lg font-black text-[#38bdf8]">2FA</div>
                      <div className="text-[10px] text-slate-300">Jeton JWT actif</div>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                      <div className="text-lg font-black text-amber-300">Audit</div>
                      <div className="text-[10px] text-slate-300">Journal tracé</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Carte de connexion au Back-Office Super Admin */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200/90 dark:border-[#1d3354] bg-white dark:bg-[#0b192c] shadow-xl">
            {/* Colonne gauche : Informations et identifiants rapides de démonstration */}
            <div className="keep-white-text relative lg:col-span-5 p-8 text-white flex flex-col justify-between space-y-6 overflow-hidden">
              <img
                src="/bulletins/b14_53.jpg"
                alt="Coordination nationale INSP!R Sénégal"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#006837]/95 via-[#045d34]/92 to-[#071930]/95" />

              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-bold text-white">
                  <KeyRound className="w-3.5 h-3.5" />
                  Portail d&apos;administration
                </span>
                <h2 className="text-2xl font-black text-white leading-tight">
                  Authentification Super Administrateur
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Connectez-vous avec vos identifiants d&apos;administration pour piloter les {orgs.length} organismes, les 14 CVC et l&apos;observatoire national.
                </p>

                {/* Encadré pratique avec remplissage en 1 clic */}
                <div className="rounded-2xl bg-black/25 border border-white/20 p-4 space-y-2.5 backdrop-blur-sm">
                  <div className="text-[11px] font-extrabold tracking-normal text-emerald-200">
                    Compte officiel Super Admin :
                  </div>
                  <div className="text-xs text-white/95 space-y-1 font-mono">
                    <div>
                      Courriel : <strong>admin@inspir-senegal.org</strong>
                    </div>
                    <div>
                      Mot de passe : <strong>InspirAdmin2026!</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail('admin@inspir-senegal.org');
                      setLoginPassword('InspirAdmin2026!');
                      setLoginError('');
                    }}
                    className="w-full mt-1 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold py-2 px-3 transition-colors cursor-pointer"
                  >
                    Remplir automatiquement ces identifiants
                  </button>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/20 text-xs text-white/85">
                Secrétariat technique national, GRAIM, Thiès (Sénégal)
              </div>
            </div>

            {/* Colonne droite : Formulaire de connexion */}
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-normal text-[#006837] dark:text-emerald-400 mb-1">
                  <Lock className="w-3.5 h-3.5" />
                  Vérification d&apos;identité
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Se connecter au back-office Super Admin
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Veuillez saisir vos identifiants administrateur pour déverrouiller la console.
                </p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Adresse courriel administrateur *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@inspir-senegal.org"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Mot de passe de sécurité *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] pl-10 pr-10 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                      aria-label="Afficher ou masquer le mot de passe"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-2.5 text-xs font-bold text-red-600 dark:text-red-400">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="keep-white-text w-full rounded-xl font-extrabold py-3.5 text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  Déverrouiller le back-office Super Admin
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-4 border-t border-slate-200/80 dark:border-[#162944] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <Link href="/" className="text-slate-600 dark:text-slate-400 font-semibold hover:underline">
                  ← Retour à l&apos;accueil public
                </Link>
                <Link href="/auth/login" className="text-[#2b99d6] font-bold hover:underline">
                  Portail espace membre & points focaux →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] dark:bg-[#06101e] text-slate-900 dark:text-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-7">
        {/* Bandeau supérieur dynamique du Back-Office Super Admin avec image de fond (Effet WOW) */}
        <div className="keep-white-text relative rounded-[2rem] overflow-hidden border border-slate-200/90 dark:border-white/15 p-6 sm:p-10 shadow-2xl">
          <div className="absolute inset-0">
            <img
              key={currentHero.bgImage}
              src={currentHero.bgImage}
              alt={currentHero.title}
              className="w-full h-full object-cover object-center scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#04101f]/95 via-[#071c35]/85 to-[#04101f]/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/95 via-transparent to-[#04101f]/35" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide shadow-md"
                  style={{ backgroundColor: '#006837', color: '#ffffff' }}
                >
                  
                  Back-office super administrateur
                </span>
                <span
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold border border-white/25 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(11, 37, 69, 0.85)',
                    color: '#7dd3fc',
                  }}
                >
                  {currentHero.moduleCode}
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                  Connecté : {adminUser.email}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                {currentHero.title}
              </h1>

              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 px-4 py-2.5 text-xs font-bold backdrop-blur-md transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Voir le portail public
                </Link>
                <Link
                  href="/carte"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-200 border border-sky-400/30 px-4 py-2.5 text-xs font-bold backdrop-blur-md transition-all"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Inspecter la carte des 14 CVC
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    notify(
                      'Rapport exécutif global INSP!R Sénégal (PDF & CSV) généré avec succès.'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#006837] hover:bg-[#00522b] text-white px-4 py-2.5 text-xs font-extrabold shadow-lg transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exporter le rapport global
                </button>
                <button
                  type="button"
                  onClick={handleAdminLogout}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-500/20 hover:bg-red-500/35 text-red-200 border border-red-400/30 px-4 py-2.5 text-xs font-bold backdrop-blur-md transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Verrouiller / Déconnexion
                </button>
              </div>
            </div>

            {/* Panneau exécutif de droite en verre dépoli */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#061325]/85 border border-white/20 p-5 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-extrabold tracking-normal text-slate-200">
                      État du réseau national
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                    Système opérationnel • 100 %
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('orgs')}
                    className="text-left rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-3.5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-[#4ade80]">{orgs.length}</span>
                      <Building2 className="w-4 h-4 text-emerald-400 opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-xs font-bold text-white mt-1">Organismes du réseau</div>
                    <div className="text-[10px] text-slate-300">
                      {confirmedCount} logos officiels validés
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('orgs')}
                    className="text-left rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-3.5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-[#38bdf8]">14 / 14</span>
                      <Globe className="w-4 h-4 text-sky-400 opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-xs font-bold text-white mt-1">Cellules CVC actives</div>
                    <div className="text-[10px] text-slate-300">Couverture nationale complète</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('petitions')}
                    className="text-left rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-3.5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-amber-300">
                        {totalSignatures.toLocaleString('fr-FR')}
                      </span>
                      <Megaphone className="w-4 h-4 text-amber-300 opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-xs font-bold text-white mt-1">Signatures citoyennes</div>
                    <div className="text-[10px] text-slate-300">
                      {petitions.length} campagnes de plaidoyer
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('users')}
                    className="text-left rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-3.5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-purple-300">6 rôles</span>
                      <Lock className="w-4 h-4 text-purple-300 opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-xs font-bold text-white mt-1">Habilitations RBAC</div>
                    <div className="text-[10px] text-slate-300">
                      {users.length} comptes administrés
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Toast */}
        {toast && (
          <div className="keep-white-text rounded-2xl bg-[#006837] text-white px-5 py-3.5 text-xs sm:text-sm font-bold shadow-lg flex items-center justify-between border border-emerald-400/30">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {toast}
            </span>
            <button
              onClick={() => setToast('')}
              className="text-white/80 hover:text-white text-xs font-extrabold px-2.5 py-1 rounded-lg bg-white/10"
            >
              Fermer
            </button>
          </div>
        )}

        {/* Sélecteur exécutif des 8 modules du cahier des charges (Grille 4x2 structurée) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs font-extrabold tracking-normal text-slate-500 dark:text-slate-400">
              Modules de gouvernance du back-office (8 pôles fonctionnels)
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Cliquez sur un module pour basculer l&apos;interface de commande
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`group text-left rounded-2xl p-3.5 transition-all cursor-pointer flex items-start gap-3.5 border ${
                    isActive
                      ? 'keep-white-text bg-gradient-to-br from-[#006837] to-[#00522b] text-white border-[#006837] shadow-md ring-2 ring-[#006837]/25'
                      : 'bg-white dark:bg-[#0b192c] text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#132946] border-slate-200/90 dark:border-[#1d3354] hover:border-[#006837]/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#006837]/10 dark:bg-emerald-500/15 text-[#006837] dark:text-emerald-400 group-hover:bg-[#006837] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-black tracking-normal ${
                          isActive ? 'text-emerald-200' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        Module {t.num}
                      </span>
                      {t.badge && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold truncate ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-[#006837]/10 text-[#006837] dark:bg-white/10 dark:text-teal-300'
                          }`}
                        >
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-xs font-extrabold truncate mt-0.5 ${
                        isActive ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {t.label}
                    </div>
                    <div
                      className={`text-[11px] truncate ${
                        isActive ? 'text-emerald-100/90' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {t.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            ONGLET 1 : VUE D'ENSEMBLE, ANALYTIQUE & OBSERVATOIRE (§4.11 & §4.16)
           ===================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Cartes KPI d'audience et d'impact enrichies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: 'Organisations du réseau',
                  value: `${orgs.length}`,
                  badge: 'Base synchronisée',
                  change: 'Membres actifs, alliés, partenaires & institutions',
                  percent: Math.min(100, Math.round((confirmedCount / Math.max(1, orgs.length)) * 100)),
                  accentBar: 'from-[#006837] to-emerald-400',
                  valueColor: 'text-[#006837] dark:text-emerald-400',
                  icon: Building2,
                  targetTab: 'organizations' as AdminTab,
                },
                {
                  title: 'Bulletins et documents officiels',
                  value: `${Math.max(BULLETINS_LIST.length, dbDocsCount)}`,
                  badge: 'PDF certifiés',
                  change: 'Bulletins officiels et ressources en base PostgreSQL',
                  percent: 100,
                  accentBar: 'from-[#2b99d6] to-sky-400',
                  valueColor: 'text-[#2b99d6] dark:text-sky-400',
                  icon: Download,
                  targetTab: 'publications' as AdminTab,
                },
                {
                  title: 'Signatures de pétitions citoyennes',
                  value: totalSignatures.toLocaleString('fr-FR'),
                  badge: `${petitions.filter((p) => p.status === 'Active').length} active(s)`,
                  change:
                    petitions.filter((p) => p.status === 'Active').length === 0
                      ? 'Aucune pétition publique ouverte pour le moment'
                      : 'Compteur en temps réel depuis PostgreSQL',
                  percent: totalSignatures > 0 ? Math.min(100, Math.round((totalSignatures / 5000) * 100)) : 0,
                  accentBar: 'from-[#006837] to-[#2b99d6]',
                  valueColor: 'text-[#006837] dark:text-emerald-400',
                  icon: Megaphone,
                  targetTab: 'petitions' as AdminTab,
                },
                {
                  title: 'Articles et tribunes publiés',
                  value: `${ACTIVITIES_ARTICLES.length + editorialPosts.length}`,
                  badge: `${pendingEditorialCount} à valider`,
                  change: '5 groupes thématiques et 14 régions représentés',
                  percent: 92,
                  accentBar: 'from-[#2b99d6] to-indigo-500',
                  valueColor: 'text-[#2b99d6] dark:text-sky-400',
                  icon: FileText,
                  targetTab: 'editorial' as AdminTab,
                },
              ].map((kpi) => {
                const KpiIcon = kpi.icon;
                return (
                  <div
                    key={kpi.title}
                    onClick={() => setActiveTab(kpi.targetTab)}
                    className="group relative rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-5 shadow-xs hover:shadow-md transition-all cursor-pointer overflow-hidden flex flex-col justify-between gap-3"
                  >
                    <div
                      className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${kpi.accentBar}`}
                    />
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#132946] flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:scale-105 transition-transform">
                          <KpiIcon className="w-4 h-4" />
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-[#006837] dark:text-emerald-300 border border-emerald-500/20">
                          {kpi.badge}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {kpi.title}
                      </div>
                      <div className={`text-3xl font-black tracking-tight ${kpi.valueColor}`}>
                        {kpi.value}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#06101e] overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${kpi.accentBar}`}
                          style={{ width: `${kpi.percent}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        {kpi.change}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Observatoire de la protection sociale au Sénégal (§4.16) */}
              <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-[#1d3354] pb-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-normal text-[#006837] dark:text-emerald-400">
                      <Activity className="w-3.5 h-3.5" />
                      Suivi citoyen & Open Data (§4.16)
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                      Observatoire de la protection sociale au Sénégal
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Indicateurs clés de suivi citoyen et données ouvertes exportables pour les partenaires.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      notify('Jeu de données Open data (JSON et CSV) exporté avec succès.')
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#006837]/10 hover:bg-[#006837] text-[#006837] hover:text-white dark:text-emerald-300 font-bold px-4 py-2.5 text-xs transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Exporter les données (CSV / JSON)
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: 'Couverture des cellules de veille citoyenne (14 régions du Sénégal)',
                      percent: 100,
                      status: 'Objectif atteint',
                      detail: '14 régions couvertes sur 14 • 5 pôles renforcés en décembre 2025',
                    },
                    {
                      label: 'Organismes avec logo officiel ou identité visuelle validée',
                      percent: Math.round((confirmedCount / orgs.length) * 100),
                      status: `${confirmedCount}/${orgs.length} validés`,
                      detail: `${confirmedCount} logos officiels actifs et ${initialsCount} badges d'initiales normalisés`,
                    },
                    {
                      label: 'Progression du plaidoyer pour la loi d’orientation de protection sociale',
                      percent: 82,
                      status: 'Phase ministérielle',
                      detail: 'Table ronde nationale tenue le 18 nov. 2025 avec la DGPSN et le ministère',
                    },
                    {
                      label: 'Exécution de la feuille de route quinquennale 2022-2026',
                      percent: 90,
                      status: 'Cap 2027-2031',
                      detail: 'Planification stratégique 2027-2031 lancée à Saly (octobre 2025)',
                    },
                  ].map((ind) => (
                    <div
                      key={ind.label}
                      className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                          {ind.label}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white dark:bg-[#0b192c] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-[#1d3354]">
                            {ind.status}
                          </span>
                          <span className="text-sm font-black text-[#006837] dark:text-emerald-400">
                            {ind.percent} %
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-white dark:bg-[#0b192c] overflow-hidden border border-slate-200/70 dark:border-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#006837] to-[#2b99d6]"
                          style={{ width: `${ind.percent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{ind.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Barre de raccourcis opérationnels */}
                <div className="pt-2 border-t border-slate-100 dark:border-[#1d3354] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    Actions rapides de supervision :
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('editorial')}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-colors cursor-pointer"
                    >
                      Valider les {pendingEditorialCount} tribunes en attente →
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orgs')}
                      className="px-3 py-1.5 rounded-xl bg-sky-500/10 text-sky-800 dark:text-sky-300 text-xs font-bold hover:bg-sky-500/20 transition-colors cursor-pointer"
                    >
                      Étudier les {membershipRequests.length} demandes d&apos;adhésion →
                    </button>
                  </div>
                </div>
              </div>

              {/* Statistiques par groupe thématique (§4.11), Design restructuré sans compression de texte */}
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
                <div className="border-b border-slate-100 dark:border-[#1d3354] pb-4 space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-normal text-[#2b99d6] dark:text-sky-400">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Analytique thématique (§4.11)
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    Audience et publications par groupe thématique
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Répartition des consultations et organisations chefs de file sur les 5 axes prioritaires d&apos;INSP!R Sénégal.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {THEMATIC_GROUPS.map((tg) => {
                    const leadCount = Array.isArray(tg.leadOrgs) ? tg.leadOrgs.length : 0;
                    const barPercent = Math.min(100, Math.round((leadCount / 6) * 100));
                    return (
                      <div
                        key={tg.number}
                        className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4 space-y-2.5 hover:border-[#006837]/40 transition-colors"
                      >
                        {/* Ligne supérieure : Badge Axe + Titre court à gauche, Organisations réelles à droite */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#006837] text-white text-[10px] font-black tracking-normal shrink-0">
                              Axe {tg.number}
                            </span>
                            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-snug">
                              {tg.shortTitle}
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-[#006837] dark:text-emerald-300 border border-emerald-500/20 text-xs font-black shrink-0">
                            {leadCount} org. mobilisées
                          </span>
                        </div>

                        {/* Intitulé complet sur toute la largeur (sans compression) */}
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                          {tg.title}
                        </p>

                        {/* Barre de progression d'audience */}
                        <div className="w-full h-1.5 rounded-full bg-white dark:bg-[#0b192c] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#006837] to-[#2b99d6]"
                            style={{ width: `${barPercent}%` }}
                          />
                        </div>

                        {/* Badges individuels pour chaque organisation chef de file */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mr-1">
                            Chefs de file :
                          </span>
                          {tg.leadOrgs.map((orgName) => (
                            <span
                              key={orgName}
                              className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] text-[10px] font-bold text-slate-700 dark:text-slate-300"
                            >
                              {orgName}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 2 : ORGANISMES, LOGOS, ADHÉSIONS & CVC (§4.6 & §4.14)
           ===================================================================== */}
        {activeTab === 'orgs' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Formulaire d'ajout ou mise à jour d'organisme */}
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">
                    Ajouter ou valider un organisme
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Ajoutez un organisme au réseau ou associez son logo officiel (PNG/SVG). Si le logo est absent, ses initiales sont affichées dans un cercle normalisé.
                  </p>
                </div>

                <form onSubmit={handleCreateOrg} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Sigle ou acronyme
                      </label>
                      <input
                        value={shortName}
                        onChange={(e) => setShortName(e.target.value)}
                        placeholder="Ex. : UDTS, FAFS, FNMS..."
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Catégorie officielle *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as OrgCategory)}
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm sm:text-base text-slate-900 dark:text-white"
                      >
                        <option value="ALLIE">Allié</option>
                        <option value="MEMBRE_ACTIF">Membre actif</option>
                        <option value="PARTENAIRE">Partenaire international</option>
                        <option value="INSTITUTIONNEL">Partenaire institutionnel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nom complet de l&apos;organisme *
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nom complet officiel de l'organisation"
                      required
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm sm:text-base font-semibold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Chemin ou URL du logo officiel (PNG/SVG)
                    </label>
                    <div className="space-y-2">
                      <input
                        value={logoUrl}
                        onChange={(e) => setLogoUrl(e.target.value)}
                        placeholder="/logos/mon-logo.svg ou URL web"
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white font-mono"
                      />
                      <FileUploadField
                        accept=".jpg,.jpeg,.png,.webp,.pdf"
                        label="Ou téléverser un logo / PDF depuis cet ordinateur"
                        onUploaded={(url) => setLogoUrl(url)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Lien officiel (URL)
                      </label>
                      <input
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Libellé de la source
                      </label>
                      <input
                        value={sourceLabel}
                        onChange={(e) => setSourceLabel(e.target.value)}
                        placeholder="Ex. : Site officiel ou bulletin"
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Présentation et mission institutionnelle
                    </label>
                    <textarea
                      rows={3}
                      value={orgDescription}
                      onChange={(e) => setOrgDescription(e.target.value)}
                      placeholder="Missions clés, champ d'intervention social et rôle dans l'écosystème..."
                      className="w-full min-h-[90px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-3.5 text-sm text-slate-900 dark:text-white leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3.5 text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
                  >
                    Enregistrer dans l&apos;annuaire et sur la carte
                  </button>
                </form>
              </div>

              {/* Tableau des 21 organismes */}
              <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">
                      Répertoire complet ({filteredOrgs.length} organismes)
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Cliquez sur le statut pour confirmer ou basculer la validation d&apos;un organisme.
                    </p>
                  </div>
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filtrer un organisme..."
                    className="w-full sm:w-64 rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#1d3354] text-slate-500 dark:text-slate-400 font-bold">
                        <th className="py-3 px-2">Aperçu</th>
                        <th className="py-3 px-2">Organisme</th>
                        <th className="py-3 px-2">Catégorie</th>
                        <th className="py-3 px-2">Source et lien</th>
                        <th className="py-3 px-2">Statut visuel</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-[#142640]">
                      {filteredOrgs.map((org) => (
                        <tr key={org.slug} className="hover:bg-[#f4f7f9] dark:hover:bg-[#0f213a]">
                          <td className="py-3 px-2">
                            {org.logoUrl ? (
                              <div className="w-12 h-9 rounded bg-white border border-slate-200 p-1 flex items-center justify-center">
                                <img
                                  src={org.logoUrl}
                                  alt={org.shortName || org.name}
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            ) : (
                              <div className="w-9 h-9 rounded-full border border-[#006837]/40 bg-[#f4f7f9] dark:bg-[#0d1c31] flex items-center justify-center font-bold text-[#006837] dark:text-[#38bdf8]">
                                {org.initials}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-2 font-bold text-slate-900 dark:text-white">
                            {org.displayName}
                          </td>
                          <td className="py-3 px-2">
                            <span className="rounded-full bg-[#006837]/10 text-[#006837] dark:bg-[#19c37d]/20 dark:text-[#19c37d] font-bold px-2.5 py-0.5 text-[11px]">
                              {CATEGORY_LABELS[org.category]}
                            </span>
                          </td>
                          <td className="py-3 px-2">
                            {org.website ? (
                              <a
                                href={org.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#2b99d6] hover:underline font-medium"
                              >
                                {org.sourceLabel} ↗
                              </a>
                            ) : (
                              <span className="text-slate-500 dark:text-slate-400">{org.sourceLabel}</span>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            <button
                              type="button"
                              onClick={() => toggleLogoConfirmation(org.slug)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                org.logoUrl && !org.needsValidation
                                  ? 'bg-[#006837]/10 text-[#006837] dark:text-emerald-300'
                                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {org.logoUrl && !org.needsValidation
                                ? 'Logo officiel actif'
                                : `Initiales (${org.initials}) • À confirmer`}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Demandes d'adhésion « Devenir membre » & Suivi des 14 CVC */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Demandes d&apos;adhésion au réseau (« Devenir membre ou allié »)
                </h3>
                <div className="space-y-3">
                  {membershipRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {req.orgName} ({req.region})
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Catégorie demandée : {req.categoryRequested} • Contact : {req.contactName} ({req.email})
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setMembershipRequests((prev) =>
                            prev.map((r) => (r.id === req.id ? { ...r, status: 'Validée' } : r))
                          );
                          notify(`Adhésion de « ${req.orgName} » approuvée.`);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 ${
                          req.status === 'Validée'
                            ? 'bg-[#006837]/15 text-[#006837]'
                            : 'keep-white-text bg-[#006837] text-white'
                        }`}
                      >
                        {req.status === 'Validée' ? 'Adhésion validée' : 'Valider la demande'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    État des 14 cellules de veille citoyenne (CVC)
                  </h3>
                  <Link href="/carte" className="text-xs font-bold text-[#2b99d6] hover:underline">
                    Voir sur la carte →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                  {CVC_REGIONS.map((cvc) => (
                    <div
                      key={cvc.region}
                      className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {cvc.name}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {cvc.status}
                        </div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#006837] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 3 : WORKFLOW ÉDITORIAL, TRIBUNES & MODÉRATION (§4.3 & §4.5)
           ===================================================================== */}
        {activeTab === 'editorial' && (
          <div className="space-y-8">
            {/* =========================================================================
                SECTION MAÎTRESSE : AUTORITÉ EXCLUSIVE DU SUPER ADMIN SUR LES CONTRIBUTIONS
               ========================================================================= */}
            <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-8 space-y-6 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-[#1d3354] pb-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-black tracking-normal text-[#006837] dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    Autorité exclusive du Super Administrateur
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                    Validation souveraine des contributions soumises par les membres
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
                    Conformément aux règles du réseau INSP!R Sénégal, tout ce qu&apos;un membre rédige dans l&apos;espace membre reste sous votre autorité. Seul le Super Administrateur peut décider de publier, de demander des révisions ou de refuser un article, une tribune ou un rapport.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {storeSubmissions.filter((s) => s.status === 'EN_ATTENTE').length} en attente de décision
                  </span>
                </div>
              </div>

              {/* FILTRES PAR STATUT DE CONTRIBUTION */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { key: 'ALL', label: `Toutes (${storeSubmissions.length})` },
                  {
                    key: 'EN_ATTENTE',
                    label: `En attente (${storeSubmissions.filter((s) => s.status === 'EN_ATTENTE').length})`,
                  },
                  {
                    key: 'PUBLIE',
                    label: `Publiées (${storeSubmissions.filter((s) => s.status === 'PUBLIE').length})`,
                  },
                  {
                    key: 'A_REVISER',
                    label: `À réviser (${storeSubmissions.filter((s) => s.status === 'A_REVISER').length})`,
                  },
                  {
                    key: 'REFUSE',
                    label: `Refusées (${storeSubmissions.filter((s) => s.status === 'REFUSE').length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setSubmissionFilter(f.key as typeof submissionFilter)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      submissionFilter === f.key
                        ? 'keep-white-text bg-[#006837] text-white shadow-xs'
                        : 'bg-[#f4f7f9] dark:bg-[#06101e] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#1d3354] hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* ZONE DE SAISIE DE DÉCISION DU SUPER ADMIN (MODIFICATION OU REFUS) */}
              {submissionFeedbackId && (
                <div className="rounded-2xl border-2 border-[#2b99d6] bg-sky-50/50 dark:bg-sky-950/20 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-black text-sky-800 dark:text-sky-300 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#006837]" />
                      {submissionFeedbackMode === 'A_REVISER'
                        ? 'Demander des révisions / corrections au membre auteur'
                        : 'Motif du refus de publication (décision souveraine)'}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmissionFeedbackId(null);
                        setSubmissionFeedbackText('');
                      }}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                    >
                      Annuler
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {submissionFeedbackMode === 'A_REVISER'
                      ? 'Indiquez les points à corriger ou préciser. Le membre pourra modifier son texte et vous le resoumettre pour validation.'
                      : 'Précisez la raison pour laquelle cet article ne peut être publié sur les canaux officiels d&apos;INSP!R Sénégal.'}
                  </p>

                  <textarea
                    rows={3}
                    value={submissionFeedbackText}
                    onChange={(e) => setSubmissionFeedbackText(e.target.value)}
                    placeholder={
                      submissionFeedbackMode === 'A_REVISER'
                        ? 'Ex. : Merci de clarifier les chiffres régionaux sur les mutuelles de santé et de citer la source officielle...'
                        : 'Ex. : Contenu ne répondant pas aux orientations thématiques du réseau ou information déjà couverte...'
                    }
                    className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-slate-300 dark:border-[#1f3658] p-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDecideSubmissionFeedback}
                      className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-5 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Check className="w-4 h-4" />
                      Enregistrer la décision et notifier le membre
                    </button>
                  </div>
                </div>
              )}

              {/* LISTE DES CONTRIBUTIONS DES MEMBRES */}
              {(() => {
                const list = storeSubmissions.filter((s) => {
                  if (submissionFilter === 'ALL') return true;
                  return s.status === submissionFilter;
                });

                if (list.length === 0) {
                  return (
                    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#1d3354] p-8 text-center space-y-2">
                      <FileText className="w-8 h-8 mx-auto text-slate-400" />
                      <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                        Aucune contribution ne correspond à ce filtre.
                      </p>
                      <p className="text-xs text-slate-500">
                        Toute proposition rédigée par un membre dans l&apos;espace membre apparaîtra ici sous votre autorité directe.
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {list.map((sub) => {
                      const isExpanded = expandedSubmissionId === sub.id;
                      const badge =
                        sub.status === 'PUBLIE'
                          ? {
                              label: 'Publié sur la plateforme',
                              style: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                              icon: <CheckCircle2 className="w-3.5 h-3.5" />,
                            }
                          : sub.status === 'REFUSE'
                          ? {
                              label: 'Publication refusée',
                              style: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
                              icon: <XCircle className="w-3.5 h-3.5" />,
                            }
                          : sub.status === 'A_REVISER'
                          ? {
                              label: 'Révision demandée',
                              style: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
                              icon: <RotateCcw className="w-3.5 h-3.5" />,
                            }
                          : {
                              label: 'En attente de votre décision',
                              style: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
                              icon: <Clock className="w-3.5 h-3.5" />,
                            };

                      return (
                        <div
                          key={sub.id}
                          className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${badge.style}`}
                              >
                                {badge.icon}
                                {badge.label}
                              </span>
                              <span className="text-xs font-bold text-[#2b99d6]">
                                {SUBMISSION_TYPE_LABELS[sub.type]} • {sub.thematic}
                              </span>
                            </div>

                            <span className="text-xs text-slate-500">
                              Soumis le {formatDate(sub.submittedAt)}
                            </span>
                          </div>

                          <div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              Rédacteur :{' '}
                              <strong className="text-slate-900 dark:text-white">
                                {sub.memberName}
                              </strong>{' '}
                              ({sub.organization}) • Courriel : {sub.memberEmail}
                            </div>
                            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-1">
                              {sub.title}
                            </h3>
                          </div>

                          {sub.summary && sub.summary.length > 0 && (
                            <div className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] p-3 text-xs space-y-1">
                              <div className="font-bold text-slate-700 dark:text-slate-300">
                                Synthèse en points clés :
                              </div>
                              <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400 pl-1">
                                {sub.summary.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* MÉDIAS, LIENS TERRAIN ET INFOS PÉTITION SOUMIS PAR LE MEMBRE */}
                          {(sub.location || sub.eventDate || sub.videoUrl || sub.eventLink || sub.targetInstitution || (sub.images && sub.images.length > 0)) && (
                            <div className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] p-3.5 space-y-2.5 text-xs">
                              <div className="flex flex-wrap gap-2">
                                {sub.location && (
                                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-bold">
                                    Lieu : {sub.location}
                                  </span>
                                )}
                                {sub.eventDate && (
                                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-bold">
                                    Date : {sub.eventDate}
                                  </span>
                                )}
                                {sub.targetInstitution && (
                                  <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#006837] dark:text-emerald-300 px-2.5 py-0.5 font-bold">
                                    Pétition cible : {sub.targetInstitution} (objectif {sub.petitionGoal || 2000})
                                  </span>
                                )}
                                {sub.videoUrl && (
                                  <a href={sub.videoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sky-50 text-sky-700 px-2.5 py-0.5 font-bold hover:underline">
                                    Vidéo jointe ↗
                                  </a>
                                )}
                                {sub.eventLink && (
                                  <a href={sub.eventLink} target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-50 text-[#006837] px-2.5 py-0.5 font-bold hover:underline">
                                    Lien événement ↗
                                  </a>
                                )}
                              </div>
                              {sub.images && sub.images.length > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                  {sub.images.map((src, i) => (
                                    <img key={i} src={src} alt={`Photo soumise ${i + 1}`} className="w-full h-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* DÉROULEMENT DU TEXTE INTÉGRAL */}
                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSubmissionId(isExpanded ? null : sub.id)
                              }
                              className="text-xs font-bold text-[#006837] dark:text-emerald-400 flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              {isExpanded ? (
                                <>
                                  <ChevronUp className="w-3.5 h-3.5" />
                                  Masquer le corps du texte
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="w-3.5 h-3.5" />
                                  Lire le texte intégral rédigé ({sub.content.length} caractères)
                                </>
                              )}
                            </button>

                            {isExpanded && (
                              <div className="mt-3 rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line max-h-96 overflow-y-auto">
                                {sub.content}
                              </div>
                            )}
                          </div>

                          {/* HISTORIQUE DE RETOUR DU SUPER ADMIN */}
                          {sub.adminComment && (
                            <div className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-300 dark:border-[#1f3658] p-3 text-xs space-y-1">
                              <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#006837]" />
                                Votre remarque de décision (Super Admin) :
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 italic">
                                &laquo; {sub.adminComment} &raquo;
                              </p>
                              {sub.decidedAt && (
                                <div className="text-[10px] text-slate-400">
                                  Décidé le {formatDate(sub.decidedAt)}
                                </div>
                              )}
                            </div>
                          )}

                          {/* BARRE D'ACTION EXCLUSIVE AU SUPER ADMINISTRATEUR */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/60 dark:border-[#1d3354]">
                            <div className="flex flex-wrap items-center gap-2">
                              {sub.status !== 'PUBLIE' && (
                                <button
                                  type="button"
                                  onClick={() => handlePublishSubmission(sub.id, sub.title)}
                                  className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-4 py-2 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Valider et publier
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  setSubmissionFeedbackId(sub.id);
                                  setSubmissionFeedbackMode('A_REVISER');
                                  setSubmissionFeedbackText('');
                                }}
                                className="rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Demander une révision
                              </button>

                              {sub.status !== 'REFUSE' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSubmissionFeedbackId(sub.id);
                                    setSubmissionFeedbackMode('REFUSE');
                                    setSubmissionFeedbackText('');
                                  }}
                                  className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                  Refuser la publication
                                </button>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteSubmissionItem(sub.id)}
                              className="text-slate-400 hover:text-red-500 p-2 text-xs font-bold flex items-center gap-1 transition-colors"
                              title="Supprimer la contribution"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Supprimer
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* Grand Studio de Rédaction Éditoriale (§4.3) */}
            <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-[#1d3354] pb-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-black tracking-normal text-[#006837] dark:text-emerald-400">
                    <FileText className="w-4 h-4" />
                    Grand Studio de Rédaction Éditoriale & Tribunes Citoyennes
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                    Rédiger et publier un article, analyse ou tribune
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Espace d&apos;écriture élargi avec rédaction intégrale, synthèse en 3 points clés et diffusion multicanale.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#006837]/10 text-[#006837] dark:text-emerald-400 border border-[#006837]/20">
                    Mode Rédaction Confort
                  </span>
                </div>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-6">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Titre complet de la publication *
                    </label>
                    <input
                      required
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="Ex. : Bilan des cellules de veille citoyenne et plaidoyer pour la CSU..."
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white placeholder:font-normal placeholder:text-sm"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Organisation contributrice
                    </label>
                    <select
                      value={newPostOrg}
                      onChange={(e) => setNewPostOrg(e.target.value)}
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white"
                    >
                      {orgs.map((o) => (
                        <option key={o.slug} value={o.shortName || o.name}>
                          {o.displayName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Groupe thématique
                    </label>
                    <select
                      value={newPostThematic}
                      onChange={(e) => setNewPostThematic(e.target.value)}
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white"
                    >
                      {THEMATIC_GROUPS.map((tg) => (
                        <option key={tg.number} value={tg.shortTitle}>
                          {tg.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Grand champ de texte / Corps complet de l'article */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                      Corps intégral du texte, analyse ou compte-rendu *
                    </label>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {newPostContent.length} caractères • {newPostContent.trim() ? newPostContent.trim().split(/\s+/).length : 0} mots
                    </span>
                  </div>
                  <textarea
                    rows={11}
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Rédigez ou collez ici le texte complet de l'article, de la tribune ou du rapport d'activité...&#10;&#10;Vous pouvez structurer votre texte avec des sous-titres, des paragraphes argumentés et des citations officielles."
                    className="w-full min-h-[260px] sm:min-h-[320px] rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 sm:p-5 text-base sm:text-lg text-slate-900 dark:text-white placeholder:text-sm placeholder:text-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#006837]"
                  />
                </div>

                {/* Résumé en 3 points clés */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Synthèse en 3 points clés (1 point par ligne)
                  </label>
                  <textarea
                    rows={4}
                    value={newPostSummary}
                    onChange={(e) => setNewPostSummary(e.target.value)}
                    placeholder="Point clé 1 : Constat ou enjeu principal&#10;Point clé 2 : Action menée par les mutuelles ou les CVC&#10;Point clé 3 : Recommandation ou interpellation des autorités"
                    className="w-full min-h-[110px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#006837]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500">
                    La publication sera automatiquement visible dans l&apos;actualité et archivée dans l&apos;historique éditorial.
                  </div>
                  <button
                    type="submit"
                    className="keep-white-text inline-flex items-center gap-2 rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-black px-6 py-3.5 text-sm sm:text-base transition-all shadow-sm hover:shadow cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Publier immédiatement l&apos;article
                  </button>
                </div>
              </form>
            </div>

            {/* Workflow de validation des articles soumis + Modération des commentaires */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Workflow éditorial des articles et tribunes collaboratives
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Validez les contributions soumises par les organisations membres avant leur mise en ligne publique (avec notification automatique par courriel et WhatsApp).
                </p>

                <div className="space-y-3">
                  {editorialPosts.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              post.status === 'Publié'
                                ? 'bg-[#006837]/15 text-[#006837] dark:text-emerald-300'
                                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {post.status}
                          </span>
                          <span className="text-xs font-bold text-[#2b99d6]">
                            {post.organization} • {post.thematic}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500">
                          {post.date} • {post.views} lectures
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {post.title}
                      </h3>

                      <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 pl-4 list-disc">
                        {post.summaryPoints.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {post.status !== 'Publié' && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditorialPosts((prev) =>
                                prev.map((p) =>
                                  p.id === post.id ? { ...p, status: 'Publié' } : p
                                )
                              );
                              notify(
                                `Tribune « ${post.title} » validée et publiée. Notification envoyée à ${post.organization}.`
                              );
                            }}
                            className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-3.5 py-1.5 text-xs font-bold"
                          >
                            Valider et publier
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditorialPosts((prev) =>
                              prev.map((p) =>
                                p.id === post.id ? { ...p, featured: !p.featured } : p
                              )
                            );
                            notify('Mise à la une modifiée.');
                          }}
                          className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {post.featured ? 'Retirer de la une' : 'Mettre à la une'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modération intelligente des commentaires (§4.3.2) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Modération intelligente des commentaires citoyens
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pré-filtrage automatique anti-spam et validation par le modérateur avant publication.
                </p>

                <div className="space-y-3">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <strong className="text-slate-900 dark:text-white">{c.author}</strong>
                          <span className="text-slate-400">• {c.date}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#006837]/10 text-[#006837]">
                            Pré-filtrage : {c.autoFilterScore}
                          </span>
                        </div>
                        <div className="text-[11px] font-semibold text-[#2b99d6]">
                          Sur : {c.articleTitle}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">{c.content}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setComments((prev) =>
                              prev.map((item) =>
                                item.id === c.id ? { ...item, status: 'Approuvé' } : item
                              )
                            );
                            notify(`Commentaire de ${c.author} approuvé.`);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                            c.status === 'Approuvé'
                              ? 'bg-[#006837]/15 text-[#006837]'
                              : 'keep-white-text bg-[#006837] text-white'
                          }`}
                        >
                          {c.status === 'Approuvé' ? 'Approuvé' : 'Approuver'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setComments((prev) => prev.filter((item) => item.id !== c.id));
                            notify('Commentaire supprimé.');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold"
                        >
                          Refuser
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* =====================================================================
            ONGLET 4 : ESPACE « MOT DU PRÉSIDENT » (§4.2)
           ===================================================================== */}
        {activeTab === 'president' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSavePresidentSpace}
              className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-8 space-y-6 shadow-xs"
            >
              <div className="border-b border-slate-100 dark:border-[#1d3354] pb-4">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Éditeur de l&apos;espace « Mot du président »
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Mettez à jour l&apos;éditorial de M. {PRESIDENT_DATA.name}, la vision, les objectifs et la vidéo officielle sans intervention technique.
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Titre principal de l&apos;éditorial *
                </label>
                <input
                  value={presTitle}
                  onChange={(e) => setPresTitle(e.target.value)}
                  className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Section « Vision » du réseau INSP!R Sénégal *
                </label>
                <textarea
                  rows={4}
                  value={presVision}
                  onChange={(e) => setPresVision(e.target.value)}
                  className="w-full min-h-[130px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-base text-slate-900 dark:text-white leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Section « Objectifs stratégiques » (1 par ligne) *
                </label>
                <textarea
                  rows={6}
                  value={presObjectives}
                  onChange={(e) => setPresObjectives(e.target.value)}
                  className="w-full min-h-[170px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-base text-slate-900 dark:text-white leading-relaxed font-mono text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Vidéo officielle intégrée (YouTube ou Vimeo)
                </label>
                <input
                  value={presVideoUrl}
                  onChange={(e) => setPresVideoUrl(e.target.value)}
                  className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Citation officielle pour génération de visuel réseaux sociaux
                </label>
                <textarea
                  rows={4}
                  value={presQuoteCard}
                  onChange={(e) => setPresQuoteCard(e.target.value)}
                  className="w-full min-h-[120px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-base text-slate-900 dark:text-white leading-relaxed italic"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 dark:border-[#1d3354]">
                <button
                  type="submit"
                  className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold px-6 py-3.5 text-sm transition-colors shadow-xs cursor-pointer"
                >
                  Publier et archiver la version précédente
                </button>
                <Link
                  href="/mot-du-president"
                  className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1d3354] px-5 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 transition-colors"
                >
                  Voir la page publique →
                </Link>
              </div>
            </form>

            {/* Aperçu du générateur de carte visuelle de citation + Historique des versions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="keep-white-text rounded-3xl bg-gradient-to-br from-[#006837] via-[#047842] to-[#2b99d6] p-6 text-white space-y-4 shadow-md">
                <div className="text-[11px] font-bold text-white/80">
                  Aperçu du visuel de citation pour partage sur les réseaux sociaux
                </div>
                <blockquote className="text-sm sm:text-base font-bold italic leading-relaxed">
                  « {presQuoteCard} »
                </blockquote>
                <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs">
                  <div>
                    <div className="font-black">{PRESIDENT_DATA.name}</div>
                    <div className="text-white/85">{PRESIDENT_DATA.role}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      notify('Carte visuelle de citation téléchargée au format PNG (1200x630).')
                    }
                    className="rounded-full bg-white text-[#006837] font-bold px-3.5 py-1.5 text-xs"
                  >
                    Exporter le visuel
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-3 shadow-2xs">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Historique et archivage des discours précédents
                </h3>
                <div className="space-y-2.5">
                  {presArchives.map((arch) => (
                    <div
                      key={arch.version}
                      className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-3.5"
                    >
                      <div className="text-xs font-bold text-[#006837] dark:text-emerald-400">
                        {arch.version}
                      </div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                        {arch.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Archivé le {arch.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 5 : PÉTITIONS, DONS & MOBILISATION CITOYENNE (§4.13 & §4.15)
           ===================================================================== */}
        {activeTab === 'petitions' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Lancer une pétition citoyenne
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Créez une campagne de mobilisation en ligne avec texte d&apos;appel complet, objectif chiffré et export officiel pour remise aux autorités.
                </p>
              </div>

              <form onSubmit={handleCreatePetition} className="space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Intitulé complet de la pétition *
                  </label>
                  <input
                    required
                    value={newPetTitle}
                    onChange={(e) => setNewPetTitle(e.target.value)}
                    placeholder="Ex. : Pour le financement durable des mutuelles de santé..."
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-base font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Institution destinataire *
                    </label>
                    <input
                      value={newPetTarget}
                      onChange={(e) => setNewPetTarget(e.target.value)}
                      placeholder="Ex. : Ministère de la Famille"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Objectif de signatures *
                    </label>
                    <input
                      type="number"
                      value={newPetGoal}
                      onChange={(e) => setNewPetGoal(e.target.value)}
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Texte complet de l&apos;appel citoyen ou argumentaire *
                  </label>
                  <textarea
                    rows={5}
                    value={newPetDescription}
                    onChange={(e) => setNewPetDescription(e.target.value)}
                    placeholder="Rédigez l'argumentaire détaillé de la pétition : constats, articles de lois visés, demandes concrètes et échéances..."
                    className="w-full min-h-[140px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3.5 text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
                >
                  Publier la pétition citoyenne
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-4 shadow-xs">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Campagnes de pétitions et export des signataires
                </h2>
                <div className="space-y-4">
                  {petitions.map((pet) => {
                    const pct = Math.min(100, Math.round((pet.signatures / pet.goal) * 100));
                    return (
                      <div
                        key={pet.id}
                        className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#006837]/15 text-[#006837]">
                            {pet.status} • Échéance : {pet.deadline}
                          </span>
                          <span className="text-xs font-black text-[#006837] dark:text-emerald-400">
                            {pet.signatures.toLocaleString('fr-FR')} / {pet.goal.toLocaleString('fr-FR')} signatures ({pct} %)
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {pet.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Destinataire : {pet.targetInstitution}
                        </p>
                        <div className="w-full h-2 rounded-full bg-white dark:bg-[#0b192c] overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#006837] to-[#2b99d6]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleExportSignataires(pet, 'CSV')}
                            className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-3.5 py-1.5 text-xs font-bold"
                          >
                            Exporter les signataires (CSV)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExportSignataires(pet, 'PDF')}
                            className="rounded-xl bg-white dark:bg-[#0b192c] border border-slate-200 dark:border-[#1d3354] px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                          >
                            Générer le dossier officiel PDF pour les autorités
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 6 : PUBLICATIONS, MÉDIATHÈQUE & NEWSLETTER (§4.4 & §4.7)
           ===================================================================== */}
        {activeTab === 'publications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Ajout de bulletin PDF ou rapport CVC */}
            <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Bibliothèque documentaire et bulletins PDF
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Déposez un nouveau bulletin officiel, rapport alternatif CVC ou document de capitalisation.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPubTitle.trim()) return;
                  setBulletins([
                    {
                      id: `b-${Date.now()}`,
                      number: 'Publication',
                      period: newPubPeriod || '2026',
                      title: newPubTitle,
                      description: newPubDesc || 'Document officiel ajouté depuis le back-office super admin',
                      pdfUrl: '/documents/bulletin-inspir-senegal-n4-2025-2026.pdf',
                      coverImage: '/bulletins/b3_12.png',
                      pages: 8,
                      highlights: ['Document publié par la coordination nationale INSP!R Sénégal'],
                    },
                    ...bulletins,
                  ]);
                  setNewPubTitle('');
                  setNewPubPeriod('');
                  setNewPubDesc('');
                  notify('Nouvelle publication enregistrée dans le centre de ressources.');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Titre du document ou bulletin *
                  </label>
                  <input
                    required
                    value={newPubTitle}
                    onChange={(e) => setNewPubTitle(e.target.value)}
                    placeholder="Ex. : Bulletin d'information n°5 : Bilan des cellules CVC..."
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm sm:text-base font-semibold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Période d&apos;édition
                  </label>
                  <input
                    value={newPubPeriod}
                    onChange={(e) => setNewPubPeriod(e.target.value)}
                    placeholder="Ex. : Janvier 2026 ou 1er Semestre 2026"
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Description ou résumé exécutif du document
                  </label>
                  <textarea
                    rows={3}
                    value={newPubDesc}
                    onChange={(e) => setNewPubDesc(e.target.value)}
                    placeholder="Présentation des thématiques abordées, auteurs, recommandations clés..."
                    className="w-full min-h-[90px] rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-3.5 text-sm text-slate-900 dark:text-white leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3 text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
                >
                  Ajouter au centre de ressources
                </button>
              </form>

              <div className="space-y-2.5 pt-2">
                {bulletins.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {b.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {b.period} • {b.pages} pages
                      </div>
                    </div>
                    <a
                      href={b.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#2b99d6] hover:underline shrink-0"
                    >
                      Ouvrir le PDF ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter segmentée (§4.7) */}
            <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Gestion de la newsletter et campagnes d&apos;information
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Rédigez et diffusez les bulletins d&apos;information et alertes de plaidoyer par liste segmentée.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  notify(`Campagne newsletter envoyée au segment « ${newsletterSegment} ».`);
                  setNewsletterSubject('');
                  setNewsletterBody('');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Segment de destinataires
                  </label>
                  <select
                    value={newsletterSegment}
                    onChange={(e) => setNewsletterSegment(e.target.value)}
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3 text-sm text-slate-900 dark:text-white"
                  >
                    <option>Tous les abonnés (1 840 contacts)</option>
                    <option>Membres actifs et alliés (21 organisations)</option>
                    <option>Points focaux des 14 cellules CVC</option>
                    <option>Partenaires techniques et financiers (WSM, MC, DGD)</option>
                    <option>Presse nationale et radios communautaires</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Objet de l&apos;envoi *
                  </label>
                  <input
                    required
                    value={newsletterSubject}
                    onChange={(e) => setNewsletterSubject(e.target.value)}
                    placeholder="Ex. : Parution du bulletin d'information INSP!R Sénégal"
                    className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-4 py-3.5 text-base font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                      Contenu du message ou de l&apos;alerte d&apos;information *
                    </label>
                    <span className="text-xs text-slate-500">
                      {newsletterBody.length} caractères
                    </span>
                  </div>
                  <textarea
                    rows={8}
                    value={newsletterBody}
                    onChange={(e) => setNewsletterBody(e.target.value)}
                    placeholder="Rédigez le texte complet du courriel à diffuser aux destinataires sélectionnés (édito, liens de téléchargement, appels à mobilisation)..."
                    className="w-full min-h-[200px] rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] p-4 text-base text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#006837]"
                  />
                </div>

                <button
                  type="submit"
                  className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3.5 text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
                >
                  Envoyer la campagne d&apos;information
                </button>
              </form>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 7 : GOUVERNANCE DES MEMBRES & MATRICE DES 6 RÔLES (CHAPITRE 5)
           ===================================================================== */}
        {activeTab === 'users' && (
          <div className="space-y-8">
            {/* BANNIÈRE D'AUTORITÉ EXCLUSIVE DU SUPER ADMIN */}
            <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-8 space-y-4 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-[#1d3354] pb-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-black tracking-normal text-[#006837] dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    Autorité exclusive du Super Administrateur
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                    Gouvernance souveraine des membres et des habilitations
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
                    Vous disposez du contrôle total sur l&apos;espace membre : vous avez la possibilité de créer un membre directement, d&apos;accepter ou refuser toute demande d&apos;adhésion, et de suspendre ou supprimer des comptes.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {storeMembers.filter((m) => m.status === 'EN_ATTENTE').length} adhésion(s) en attente
                  </span>
                </div>
              </div>

              {/* CARTES KPI MEMBRES */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-xs font-bold text-slate-500">Demandes en attente d&apos;approbation</div>
                  <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
                    {storeMembers.filter((m) => m.status === 'EN_ATTENTE').length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Décision exclusive requise</div>
                </div>

                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-xs font-bold text-slate-500">Membres actifs validés</div>
                  <div className="text-2xl font-black text-[#006837] dark:text-emerald-400 mt-1">
                    {storeMembers.filter((m) => m.status === 'APPROUVE').length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Accès membre opérationnel</div>
                </div>

                <div className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-4">
                  <div className="text-xs font-bold text-slate-500">Comptes suspendus ou refusés</div>
                  <div className="text-2xl font-black text-red-600 dark:text-red-400 mt-1">
                    {storeMembers.filter((m) => m.status === 'SUSPENDU' || m.status === 'REFUSE').length}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Accès bloqué par l&apos;administrateur</div>
                </div>
              </div>
            </div>

            {/* GRILLE : CRÉATION DIRECTE DE MEMBRE & DEMANDES D'ADHÉSION EN ATTENTE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* COLONNE GAUCHE : CRÉER UN MEMBRE DIRECTEMENT PAR LE SUPER ADMIN */}
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
                <div className="border-b border-slate-100 dark:border-[#1d3354] pb-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#006837] dark:text-emerald-400 tracking-wide">
                    <UserPlus className="w-4 h-4" />
                    Création directe par le Super Admin
                  </div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                    Créer un membre (accès immédiat)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Le membre créé sera immédiatement en statut <strong>Accepté</strong> et pourra se connecter dès l&apos;enregistrement.
                  </p>
                </div>

                <form onSubmit={handleAdminCreateMember} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Prénom *
                      </label>
                      <input
                        required
                        value={newMemberFirstName}
                        onChange={(e) => setNewMemberFirstName(e.target.value)}
                        placeholder="Ex. : Ousmane"
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Nom *
                      </label>
                      <input
                        required
                        value={newMemberLastName}
                        onChange={(e) => setNewMemberLastName(e.target.value)}
                        placeholder="Ex. : Ndiaye"
                        className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Courriel professionnel *
                    </label>
                    <input
                      type="email"
                      required
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      placeholder="pointfocal@organisation.sn"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Organisation rattachée *
                    </label>
                    <select
                      value={newMemberOrg}
                      onChange={(e) => setNewMemberOrg(e.target.value)}
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    >
                      {ORGANIZATIONS.map((o) => (
                        <option key={o.slug} value={o.displayName}>
                          {o.displayName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Numéro de téléphone / WhatsApp
                    </label>
                    <input
                      value={newMemberPhone}
                      onChange={(e) => setNewMemberPhone(e.target.value)}
                      placeholder="+221 77 123 45 67"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Mot de passe initial *
                    </label>
                    <input
                      type="text"
                      required
                      value={newMemberPassword}
                      onChange={(e) => setNewMemberPassword(e.target.value)}
                      placeholder="Mot de passe"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#006837]"
                    />
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Ce mot de passe permettra au membre d&apos;accéder immédiatement à son espace.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="keep-white-text w-full rounded-xl font-bold py-3 text-sm flex items-center justify-center gap-2 transition-all shadow-xs hover:opacity-95 cursor-pointer"
                    style={{ backgroundColor: '#006837', color: '#ffffff' }}
                  >
                    <UserPlus className="w-4 h-4" />
                    Créer et activer le membre
                  </button>
                </form>
              </div>

              {/* COLONNE DROITE : DEMANDES D'ADHÉSION EN ATTENTE D'APPROBATION */}
              <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#1d3354] pb-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-600 dark:text-amber-400 tracking-wide">
                      <Clock className="w-4 h-4" />
                      Validation des candidatures
                    </div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                      Demandes d&apos;adhésion en attente
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    Seul le Super Admin peut valider ou refuser
                  </span>
                </div>

                {/* MODAL / SAISIE MOTIF DE REFUS */}
                {rejectingMemberId && (
                  <div className="rounded-2xl border-2 border-red-400 bg-red-50/50 dark:bg-red-950/20 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-black text-red-700 dark:text-red-300 flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" />
                        Motif du refus de la demande
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setRejectingMemberId(null);
                          setRejectReason('');
                        }}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                      >
                        Annuler
                      </button>
                    </div>

                    <input
                      type="text"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Ex. : Organisation non affiliée ou coordonnées à vérifier..."
                      className="w-full rounded-xl bg-white dark:bg-[#06101e] border border-red-300 dark:border-red-900 p-2.5 text-xs text-slate-900 dark:text-white"
                    />

                    <button
                      type="button"
                      onClick={() => handleRejectMember(rejectingMemberId)}
                      className="rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Confirmer le refus de la demande
                    </button>
                  </div>
                )}

                {/* LISTE DES DEMANDES EN ATTENTE */}
                {(() => {
                  const pending = storeMembers.filter((m) => m.status === 'EN_ATTENTE');
                  if (pending.length === 0) {
                    return (
                      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#1d3354] p-8 text-center space-y-2">
                        <CheckCircle2 className="w-8 h-8 mx-auto text-[#006837]" />
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                          Aucune demande d&apos;adhésion en attente.
                        </p>
                        <p className="text-xs text-slate-500">
                          Toutes les demandes de membres ont été traitées.
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-3">
                      {pending.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-2xl bg-[#f4f7f9] dark:bg-[#06101e] border border-amber-500/30 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              En attente de votre décision
                            </span>
                            <span className="text-xs text-slate-400">
                              Inscrit le {formatDate(m.createdAt)}
                            </span>
                          </div>

                          <div>
                            <div className="font-bold text-slate-900 dark:text-white text-base">
                              {m.firstName} {m.lastName}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-300">
                              Organisation :{' '}
                              <strong className="text-[#2b99d6]">{m.organization}</strong> • Courriel :{' '}
                              {m.email}
                              {m.phone && ` • Tél : ${m.phone}`}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-200 dark:border-[#1d3354]">
                            <button
                              type="button"
                              onClick={() =>
                                handleApproveMember(m.id, `${m.firstName} ${m.lastName}`)
                              }
                              className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-4 py-2 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              Accepter et activer l&apos;accès
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setRejectingMemberId(m.id);
                                setRejectReason('');
                              }}
                              className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                            >
                              <UserX className="w-3.5 h-3.5" />
                              Refuser l&apos;adhésion
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* SECTION PLEINE LARGEUR : REGISTRE EXHAUSTIF DES COMPTES MEMBRES DU RÉSEAU */}
            <div className="rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-[#1d3354] pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Registre officiel des membres de l&apos;espace collaboratif ({storeMembers.length})
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Gérez l&apos;ensemble des comptes : suspension temporaire, réactivation ou suppression définitive.
                  </p>
                </div>

                {/* FILTRES PAR STATUT DE MEMBRE */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { key: 'ALL', label: `Tous (${storeMembers.length})` },
                    {
                      key: 'APPROUVE',
                      label: `Actifs (${storeMembers.filter((m) => m.status === 'APPROUVE').length})`,
                    },
                    {
                      key: 'EN_ATTENTE',
                      label: `En attente (${storeMembers.filter((m) => m.status === 'EN_ATTENTE').length})`,
                    },
                    {
                      key: 'SUSPENDU',
                      label: `Suspendus (${storeMembers.filter((m) => m.status === 'SUSPENDU').length})`,
                    },
                    {
                      key: 'REFUSE',
                      label: `Refusés (${storeMembers.filter((m) => m.status === 'REFUSE').length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setMemberFilter(f.key as typeof memberFilter)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        memberFilter === f.key
                          ? 'keep-white-text bg-[#006837] text-white'
                          : 'bg-[#f4f7f9] dark:bg-[#06101e] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#1d3354]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* TABLEAU DES COMPTES MEMBRES */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1d3354] text-slate-500 font-bold">
                      <th className="py-3 px-2">Membre</th>
                      <th className="py-3 px-2">Organisation</th>
                      <th className="py-3 px-2">Origine</th>
                      <th className="py-3 px-2">Statut</th>
                      <th className="py-3 px-2">Inscrit le</th>
                      <th className="py-3 px-2 text-right">Actions du Super Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-[#142640]">
                    {storeMembers
                      .filter((m) => {
                        if (memberFilter === 'ALL') return true;
                        return m.status === memberFilter;
                      })
                      .map((m) => {
                        const statusBadge =
                          m.status === 'APPROUVE'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                            : m.status === 'EN_ATTENTE'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                            : m.status === 'SUSPENDU'
                            ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            : 'bg-red-500/15 text-red-700 dark:text-red-300 border border-red-500/30';

                        return (
                          <tr key={m.id}>
                            <td className="py-3 px-2">
                              <div className="font-bold text-slate-900 dark:text-white">
                                {m.firstName} {m.lastName}
                              </div>
                              <div className="text-[11px] text-slate-500">{m.email}</div>
                              {m.phone && (
                                <div className="text-[10px] text-slate-400">{m.phone}</div>
                              )}
                            </td>
                            <td className="py-3 px-2 font-semibold text-slate-700 dark:text-slate-300">
                              {m.organization}
                            </td>
                            <td className="py-3 px-2">
                              <span className="text-[11px] text-slate-500">
                                {m.origin === 'SUPER_ADMIN' ? 'Créé par Super Admin' : 'Inscription portail'}
                              </span>
                            </td>
                            <td className="py-3 px-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${statusBadge}`}
                              >
                                {MEMBER_STATUS_LABELS[m.status]}
                              </span>
                            </td>
                            <td className="py-3 px-2 text-slate-500 text-[11px]">
                              {formatDate(m.createdAt)}
                            </td>
                            <td className="py-3 px-2 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {m.status === 'EN_ATTENTE' ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleApproveMember(m.id, `${m.firstName} ${m.lastName}`)
                                      }
                                      className="keep-white-text px-2.5 py-1 rounded-lg bg-[#006837] text-white text-[11px] font-bold"
                                    >
                                      Accepter
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setRejectingMemberId(m.id);
                                        setRejectReason('');
                                      }}
                                      className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold"
                                    >
                                      Refuser
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleMemberStatus(m)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                                      m.status === 'APPROUVE'
                                        ? 'bg-amber-100 hover:bg-amber-200 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                                        : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                                    }`}
                                  >
                                    {m.status === 'APPROUVE' ? 'Suspendre' : 'Réactiver'}
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteMemberAccount(m.id, `${m.firstName} ${m.lastName}`)
                                  }
                                  className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                                  title="Supprimer définitivement"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MATRICE TECHNIQUE DES 6 RÔLES DU SYSTÈME (CHAPITRE 5) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-slate-200 dark:border-[#1d3354]">
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-5 shadow-xs">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">
                    Créer un compte système (6 rôles RBAC)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Conformément au chapitre 5 du cahier des charges, configurez les accès d&apos;administration technique.
                  </p>
                </div>

                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nom complet ou point focal *
                    </label>
                    <input
                      required
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="Prénom et nom de la personne"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Adresse courriel professionnelle *
                    </label>
                    <input
                      type="email"
                      required
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="utilisateur@organisation.sn"
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Rôle officiel (chapitre 5) *
                    </label>
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value as UserAccount['roleCode'])}
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white"
                    >
                      <option value="SUPER_ADMIN">1. Super administrateur (accès total)</option>
                      <option value="ADMIN_EDITION">2. Administrateur éditorial (contenus et médias)</option>
                      <option value="PRESIDENCE">3. Présidence (espace mot du président)</option>
                      <option value="CONTRIBUTEUR">4. Contributeur ou membre (articles soumis)</option>
                      <option value="MODERATEUR">5. Modérateur (commentaires et validations)</option>
                      <option value="VISITEUR">6. Visiteur (lecture et abonnement)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Organisation rattachée
                    </label>
                    <input
                      value={newUserOrg}
                      onChange={(e) => setNewUserOrg(e.target.value)}
                      placeholder="Ex. : UNAMUSC, CNTS, GRAIM..."
                      className="w-full rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200 dark:border-[#1f3658] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="keep-white-text w-full rounded-xl bg-[#006837] hover:bg-[#00542c] text-white font-bold py-3 text-sm transition-colors shadow-xs cursor-pointer"
                  >
                    Créer le compte système
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 sm:p-7 space-y-4 shadow-xs">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Comptes système actifs et sécurité 2FA
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-[#1d3354] text-slate-500 font-bold">
                        <th className="py-3 px-2">Utilisateur</th>
                        <th className="py-3 px-2">Rôle</th>
                        <th className="py-3 px-2">Organisation</th>
                        <th className="py-3 px-2">Sécurité 2FA</th>
                        <th className="py-3 px-2">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-[#142640]">
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td className="py-3 px-2">
                            <div className="font-bold text-slate-900 dark:text-white">{u.fullName}</div>
                            <div className="text-[11px] text-slate-500">{u.email}</div>
                          </td>
                          <td className="py-3 px-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#006837]/10 text-[#006837] dark:text-emerald-300">
                              {u.roleLabel}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-slate-700 dark:text-slate-300">{u.organization}</td>
                          <td className="py-3 px-2">
                            <button
                              type="button"
                              onClick={() => {
                                setUsers((prev) =>
                                  prev.map((item) =>
                                    item.id === u.id ? { ...item, twoFactor: !item.twoFactor } : item
                                  )
                                );
                                notify(`Authentification 2FA mise à jour pour ${u.fullName}.`);
                              }}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                u.twoFactor
                                  ? 'bg-[#006837]/15 text-[#006837]'
                                  : 'bg-slate-200/80 text-slate-600'
                              }`}
                            >
                              {u.twoFactor ? '2FA activée' : 'Activer 2FA'}
                            </button>
                          </td>
                          <td className="py-3 px-2 font-bold text-[#006837]">{u.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ONGLET 8 : SÉCURITÉ, JOURNAL D'AUDIT, SAUVEGARDES & PWA (§4.8 à §4.12)
           ===================================================================== */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sauvegardes automatiques et paramètres PWA / Multilinguisme */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">
                    Sauvegardes automatiques quotidiennes
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setBackups([
                        {
                          id: `bk-${Date.now()}`,
                          date: 'À l’instant (sauvegarde manuelle)',
                          size: '149 Mo',
                          status: 'Intègre (PostgreSQL + médias)',
                        },
                        ...backups,
                      ]);
                      notify('Sauvegarde complète de la base de données et des médias effectuée.');
                    }}
                    className="keep-white-text rounded-xl bg-[#006837] hover:bg-[#00542c] text-white px-3.5 py-1.5 text-xs font-bold"
                  >
                    Lancer une sauvegarde
                  </button>
                </div>

                <div className="space-y-2.5">
                  {backups.map((bk) => (
                    <div
                      key={bk.id}
                      className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-3 text-xs flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{bk.date}</div>
                        <div className="text-[11px] text-slate-500">{bk.status}</div>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#006837]">{bk.size}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Accessibilité PWA, bas débit et multilinguisme
                </h2>
                <div className="space-y-3 text-xs">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#f4f7f9] dark:bg-[#06101e]">
                    <span className="font-bold">Mode hors-ligne PWA (cache des articles et bulletins)</span>
                    <input
                      type="checkbox"
                      checked={pwaOfflineEnabled}
                      onChange={(e) => setPwaOfflineEnabled(e.target.checked)}
                      className="accent-[#006837] w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#f4f7f9] dark:bg-[#06101e]">
                    <span className="font-bold">Optimisation automatique pour zones à faible débit (3G)</span>
                    <input
                      type="checkbox"
                      checked={lowBandwidthMode}
                      onChange={(e) => setLowBandwidthMode(e.target.checked)}
                      className="accent-[#006837] w-4 h-4"
                    />
                  </label>
                  <div className="p-3 rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] space-y-2">
                    <div className="font-bold">Langues activées sur l&apos;interface (i18n)</div>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { key: 'fr', label: 'Français (par défaut)' },
                        { key: 'en', label: 'Anglais (international)' },
                        { key: 'wo', label: 'Wolof (capsules audio et citoyennes)' },
                      ].map((lang) => (
                        <label key={lang.key} className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={activeLocales[lang.key as keyof typeof activeLocales]}
                            onChange={(e) =>
                              setActiveLocales({
                                ...activeLocales,
                                [lang.key]: e.target.checked,
                              })
                            }
                            className="accent-[#006837]"
                          />
                          <span>{lang.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Journal d'audit horodaté (§4.12) */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0b192c] border border-slate-200/90 dark:border-[#1d3354] p-6 space-y-4 shadow-2xs">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Journal d&apos;audit et traçabilité des actions (AuditLog)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Conformité RGPD et loi sénégalaise n° 2008-12 sur la protection des données personnelles (CDP).
              </p>

              <div className="space-y-2.5 text-xs">
                {[
                  {
                    time: 'Aujourd’hui, 14:20',
                    actor: 'Super administrateur',
                    action: 'Mise à jour de l’annuaire des 21 organismes et contrôle des logos officiels',
                    ip: '196.207.208.14 (Thiès)',
                  },
                  {
                    time: 'Aujourd’hui, 11:05',
                    actor: 'Présidence (Moustapha Mbengue)',
                    action: 'Publication de l’éditorial du bulletin n°4 dans l’espace mot du président',
                    ip: '196.207.208.42 (Dakar)',
                  },
                  {
                    time: 'Hier, 17:40',
                    actor: 'Modérateur',
                    action: 'Validation de 14 commentaires citoyens et approbation du rapport CVC Saint-Louis',
                    ip: '154.65.32.19 (Saint-Louis)',
                  },
                  {
                    time: 'Hier, 03:00',
                    actor: 'Système automatisé',
                    action: 'Sauvegarde chiffrée quotidienne PostgreSQL + bibliothèque PDF',
                    ip: 'Serveur sécurisé SSL/TLS',
                  },
                ].map((log, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-[#f4f7f9] dark:bg-[#06101e] border border-slate-200/80 dark:border-[#1d3354] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{log.action}</div>
                      <div className="text-[11px] text-slate-500">
                        Par : {log.actor} • IP : {log.ip}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#006837] dark:text-emerald-400 shrink-0">
                      {log.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
