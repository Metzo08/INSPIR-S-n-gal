import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const SEED_ORGANIZATIONS = [
  // 1. 11 ALLIÉS (Priorité Cahier des charges)
  {
    name: 'ANHMS, Association nationale des handicapés moteurs du Sénégal',
    category: 'ALLIE',
    logoUrl: '/logos/anhms-official.svg',
  },
  {
    name: 'UDTS, Union démocratique des travailleurs du Sénégal',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: "ANPEJ, Agence nationale pour la promotion de l'emploi des jeunes",
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'Conseil national des aînés du Sénégal',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'FAFS, Association des Badiènes Gox',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'Fédération des vélo-taxis',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'Fédération nationale des personnes vivant avec un handicap',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'FNMS, Fédération nationale des mutuelles de santé',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'MIFTAH',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'Professionnels du bois de Thiès',
    category: 'ALLIE',
    logoUrl: null,
  },
  {
    name: 'Enda',
    category: 'ALLIE',
    logoUrl: null,
  },

  // 2. 5 MEMBRES ACTIFS (Logos extraits des Bulletins N°3 & N°4)
  {
    name: 'AJE, Action Jeunesse et Enfance',
    category: 'MEMBRE_ACTIF',
    logoUrl: '/logos/aje.png',
  },
  {
    name: 'CNTS, Confédération nationale des travailleurs du Sénégal',
    category: 'MEMBRE_ACTIF',
    logoUrl: '/logos/cnts.jpg',
  },
  {
    name: "GRAIM, Groupe de recherche et d'appui aux initiatives mutualistes",
    category: 'MEMBRE_ACTIF',
    logoUrl: '/logos/graim.png',
  },
  {
    name: 'UNAMUSC, Union nationale des mutuelles de santé communautaires',
    category: 'MEMBRE_ACTIF',
    logoUrl: '/logos/unamusc.jpg',
  },
  {
    name: 'ROP, Réseau Oyofal Paj',
    category: 'MEMBRE_ACTIF',
    logoUrl: '/logos/rop.jpg',
  },

  // 3. 3 PARTENAIRES INTERNATIONAUX
  {
    name: 'WSM, We Social Movements',
    category: 'PARTENAIRE',
    logoUrl: '/logos/wsm.jpg',
  },
  {
    name: 'Mutualité Chrétienne de Belgique',
    category: 'PARTENAIRE',
    logoUrl: '/logos/mcb.jpg',
  },
  {
    name: "DGD, Direction générale de la coopération au développement et de l'aide humanitaire de Belgique",
    category: 'PARTENAIRE',
    logoUrl: '/logos/dgd-official.svg',
  },

  // 4. 3 PARTENAIRES INSTITUTIONNELS (Carte interactive)
  {
    name: 'DGPSN, Délégation générale à la protection sociale et à la solidarité nationale',
    category: 'INSTITUTIONNEL',
    logoUrl: null,
  },
  {
    name: 'Ministère de la Famille et des Solidarités',
    category: 'INSTITUTIONNEL',
    logoUrl: null,
  },
  {
    name: 'INSP!R International',
    category: 'INSTITUTIONNEL',
    logoUrl: '/logos/inspir.png',
  },
];

async function main() {
  const email = (process.env.ADMIN_EMAIL || 'admin@inspir.sn').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'AdminInspir2026!Secure';

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD doit contenir au moins 8 caractères (bcrypt l'exige).");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { password: passwordHash, role: 'SUPER_ADMIN' },
    create: {
      email,
      password: passwordHash,
      firstName: 'Super',
      lastName: 'Admin',
      name: 'Super Admin INSP!R Sénégal',
      role: 'SUPER_ADMIN',
    },
  });
  console.log(`✔ Compte Super Admin prêt : ${admin.email}`);

  const adminOrgHash = await bcrypt.hash('InspirAdmin2026!', 12);
  const adminOrg = await prisma.user.upsert({
    where: { email: 'admin@inspir-senegal.org' },
    update: { password: adminOrgHash, role: 'SUPER_ADMIN' },
    create: {
      email: 'admin@inspir-senegal.org',
      password: adminOrgHash,
      firstName: 'Super',
      lastName: 'Admin',
      name: 'Super Administrateur INSP!R Sénégal',
      role: 'SUPER_ADMIN',
    },
  });
  console.log(`✔ Compte Super Admin officiel prêt : ${adminOrg.email}`);

  const presidence = await prisma.user.upsert({
    where: { email: 'moustapha.mbengue@inspir.sn' },
    update: { role: 'PRESIDENCE' },
    create: {
      email: 'moustapha.mbengue@inspir.sn',
      password: passwordHash,
      firstName: 'Moustapha',
      lastName: 'MBENGUE',
      name: 'M. Moustapha MBENGUE',
      role: 'PRESIDENCE',
    },
  });
  console.log(`✔ Compte Présidence prêt : ${presidence.email}`);

  for (const org of SEED_ORGANIZATIONS) {
    await prisma.organization.upsert({
      where: { name: org.name },
      update: { category: org.category, logoUrl: org.logoUrl },
      create: { name: org.name, category: org.category, logoUrl: org.logoUrl },
    });
  }
  console.log(`✔ ${SEED_ORGANIZATIONS.length} organisations officielles synchronisées.`);

  // Seed Bulletins PDF
  const docs = [
    {
      title: "Bulletin d'information INSP!R-Sénégal N°4 (2025-2026)",
      fileUrl: '/documents/bulletin-inspir-senegal-n4-2025-2026.pdf',
      category: 'BULLETIN',
    },
    {
      title: "Bulletin d'information INSP!R-Sénégal N°3 (2024-2025)",
      fileUrl: '/documents/bulletin-inspir-senegal-n3-2025.pdf',
      category: 'BULLETIN',
    },
  ];
  for (const d of docs) {
    const exists = await prisma.document.findFirst({ where: { fileUrl: d.fileUrl } });
    if (!exists) {
      await prisma.document.create({
        data: { title: d.title, fileUrl: d.fileUrl, category: d.category, status: 'PUBLISHED' },
      });
    }
  }
  console.log('✔ Bulletins PDF officiels enregistrés.');

  // Seed Pétitions citoyennes officielles (PUBLISHED)
  const petitions = [
    {
      slug: 'financement-perenne-couverture-sanitaire-universelle-senegal',
      title: 'Pour un financement pérenne et universel de la Couverture Sanitaire Universelle (CSU) au Sénégal',
      summary:
        'Appel citoyen du réseau INSP!R Sénégal et des 14 Cellules de Veille Citoyenne (CVC) pour garantir un accès équitable aux soins de santé et un budget national dédié à la protection sociale.',
      content:
        "La protection sociale n'est pas un privilège, c'est un droit humain fondamental. INSP!R Sénégal, ses 5 membres actifs, ses 11 alliés stratégiques et les 14 Cellules de Veille Citoyenne (CVC) demandent un mécanisme de financement durable, transparent et inclusif de la Couverture Sanitaire Universelle (CSU) couvrant les familles vulnérables, les travailleurs de l'économie informelle, les jeunes, les femmes et les personnes vivant avec un handicap.",
      goal: 5000,
      status: 'DRAFT' as const,
    },
    {
      slug: 'protection-sociale-economie-informelle-transition-juste',
      title: "Pour une protection sociale inclusive des travailleurs de l'économie informelle et une transition juste",
      summary:
        "Plaidoyer national pour l'extension des régimes de prévoyance, de santé et de retraite aux acteurs de l'économie informelle dans les 14 régions du Sénégal.",
      content:
        "Plus de 85 % des travailleurs sénégalais évoluent dans l'économie informelle sans filet de sécurité sociale pérenne. Signez ce plaidoyer porté par INSP!R Sénégal pour inscrire la protection sociale universelle et la transition juste au cœur des politiques publiques 2027-2031.",
      goal: 3000,
      status: 'DRAFT' as const,
    },
  ];

  for (const pet of petitions) {
    await prisma.petition.upsert({
      where: { slug: pet.slug },
      update: { title: pet.title, summary: pet.summary, content: pet.content, goal: pet.goal, status: pet.status },
      create: pet,
    });
  }
  console.log(`✔ ${petitions.length} pétitions citoyennes officielles synchronisées.`);

  // Seed Actualités officielles (PUBLISHED)
  const posts = [
    {
      slug: 'atelier-national-planification-strategique-inspir-2027-2031',
      title: 'Planification stratégique 2027-2031 : cap sur la protection sociale universelle au Sénégal',
      excerpt:
        'Les membres actifs, alliés et partenaires internationaux d’INSP!R Sénégal consolident la feuille de route nationale pour renforcer les 14 Cellules de Veille Citoyenne.',
      content:
        "Réunis autour de la Présidence d'INSP!R Sénégal et de ses partenaires (WSM, Mutualité Chrétienne de Belgique, DGD), les 5 membres actifs et 11 alliés ont validé les axes prioritaires 2027-2031 : financement domestique de la protection sociale, autonomisation des CVC régionales et suivi citoyen des politiques publiques.",
      coverUrl: '/bulletins/b12_47.jpg',
      category: 'Plaidoyer',
      status: 'PUBLISHED' as const,
      authorId: presidence.id,
    },
    {
      slug: 'renforcement-14-cellules-veille-citoyenne-cvc-regions',
      title: 'Déploiement et renforcement des 14 Cellules de Veille Citoyenne (CVC) dans toutes les régions',
      excerpt:
        'Suivi communautaire de l’accès aux soins, remontée d’alertes sociales et dialogue territorial avec les collectivités locales.',
      content:
        "Les 14 Cellules de Veille Citoyenne implantées sur l'ensemble du territoire national jouent un rôle décisif dans la veille sociale, l'accompagnement des mutuelles de santé communautaires et le plaidoyer local auprès des autorités décentralisées.",
      coverUrl: '/bulletins/b8_36.png',
      category: 'Veille citoyenne',
      status: 'PUBLISHED' as const,
      authorId: admin.id,
    },
    {
      slug: 'parution-bulletin-information-inspir-senegal-n4-2025-2026',
      title: "Parution du Bulletin d'information INSP!R-Sénégal N°4 (2025-2026)",
      excerpt:
        'Découvrez les actions de plaidoyer, les témoignages de terrain et le mot du Président M. Moustapha Mbengue sur la transition juste.',
      content:
        "Le Bulletin d'information N°4 (2025-2026) d'INSP!R Sénégal est disponible en téléchargement libre dans la rubrique Publications. Il revient sur les avancées majeures du réseau et les mobilisations citoyennes conduites à Dakar, Thiès, Kaolack, Saint-Louis et Ziguinchor.",
      coverUrl: '/bulletins/b3_12.png',
      category: 'Gouvernance et stratégie',
      status: 'PUBLISHED' as const,
      authorId: presidence.id,
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverUrl: post.coverUrl,
        category: post.category,
        status: post.status,
      },
      create: post,
    });
  }
  console.log(`✔ ${posts.length} actualités officielles synchronisées.`);
}

main()
  .catch((e) => {
    console.error('✖ Erreur seed :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
