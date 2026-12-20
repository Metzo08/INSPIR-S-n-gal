export interface PetitionSignatureRecord {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface PetitionRecord {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  goal: number;
  status: string;
  createdAt: string;
  signatures: PetitionSignatureRecord[];
}

const initialPetitions: PetitionRecord[] = [
  {
    id: 1,
    title:
      "Pour l'adoption rapide d'une Loi d'Orientation ambitieuse sur la Protection Sociale au Sénégal",
    slug: "loi-orientation-protection-sociale-senegal",
    summary:
      "Aligner la future Loi d'Orientation relative à la Protection sociale sur le Référentiel Sénégal 2050 : financement public progressif, rôle renforcé des collectivités territoriales et pleine reconnaissance des mutuelles de santé communautaires.",
    content:
      "INSP!R Sénégal et ses 14 Cellules de Veille Citoyenne appellent les autorités nationales et les parlementaires à accélérer l'adoption d'une Loi d'Orientation sur la Protection sociale garantissant un socle universel inclusif pour les travailleurs de l'économie informelle, les travailleurs ruraux et les ménages vulnérables.",
    goal: 5000,
    status: "PUBLISHED",
    createdAt: "2025-12-28T10:00:00.000Z",
    signatures: [
      {
        id: 101,
        name: "Coordination des 14 CVC — INSP!R Sénégal",
        email: "cvc@inspir-senegal.org",
        createdAt: "2026-01-15T09:30:00.000Z",
      },
    ],
  },
  {
    id: 2,
    title:
      "Pour la pérennisation du financement de la CSU et des mutuelles de santé communautaires",
    slug: "perennisation-financement-csu-mutuelles-sante",
    summary:
      "Garantir l'apurement régulier des subventions publiques dues aux mutuelles de santé, l'effectivité des gratuités (Plan Sésame, enfants de moins de 5 ans, césariennes, Carte d'égalité des chances) et l'accès équitable aux soins dans les 14 régions.",
    content:
      "À la suite du rapport alternatif de la CVC de Saint-Louis et des émissions citoyennes menées dans les régions, INSP!R Sénégal mobilise les citoyens pour un financement durable, transparent et territorialisé de la Couverture Sanitaire Universelle (CSU).",
    goal: 3000,
    status: "PUBLISHED",
    createdAt: "2026-01-10T10:00:00.000Z",
    signatures: [
      {
        id: 201,
        name: "Collectif Mutualiste Régional",
        email: "mutuelles@inspir-senegal.org",
        createdAt: "2026-01-20T14:15:00.000Z",
      },
    ],
  },
];

const globalForPetitions = globalThis as unknown as {
  __inspirPetitions?: PetitionRecord[];
};

export function getPetitionsStore(): PetitionRecord[] {
  if (!globalForPetitions.__inspirPetitions) {
    globalForPetitions.__inspirPetitions = initialPetitions.map((p) => ({
      ...p,
      signatures: [...p.signatures],
    }));
  }
  return globalForPetitions.__inspirPetitions;
}

export function serializePetition(p: PetitionRecord) {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    summary: p.summary,
    content: p.content,
    goal: p.goal,
    status: p.status,
    createdAt: p.createdAt,
    signatureCount: p.signatures.length,
    recentSignatures: p.signatures
      .slice(-5)
      .reverse()
      .map(({ id, name, createdAt }) => ({ id, name, createdAt })),
  };
}
