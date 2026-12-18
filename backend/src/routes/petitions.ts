import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit, hasValidStaffToken } from '../middleware/auth';

const router = Router();

function slugify(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || `petition-${Date.now()}`;
}

// GET /api/petitions (filtre PUBLISHED par défaut pour les visiteurs publics)
router.get('/', async (req, res) => {
  try {
    const isStaff = hasValidStaffToken(req);
    const status = req.query.status as string | undefined;
    const where = isStaff
      ? status
        ? { status: status as any }
        : {}
      : { status: 'PUBLISHED' as any };
    const petitions = await prisma.petition.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { signatures: true } },
        signatures: {
          orderBy: { createdAt: 'desc' },
          take: 5,
          select: { id: true, name: true, createdAt: true },
        },
      },
    });
    return res.json({
      petitions: petitions.map((p) => ({
        ...p,
        signatureCount: p._count.signatures,
        recentSignatures: p.signatures,
      })),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// GET /api/petitions/:id
router.get('/:id', async (req, res) => {
  try {
    const petition = await prisma.petition.findUnique({
      where: { id: Number(req.params.id) },
      include: { _count: { select: { signatures: true } } },
    });
    if (!petition) return res.status(404).json({ error: 'Pétition introuvable.' });
    return res.json({ petition: { ...petition, signatureCount: petition._count.signatures } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// POST /api/petitions, CONTRIBUTEUR et +
router.post('/', requireAuth, requireRole('CONTRIBUTEUR', 'MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const { title, summary, content, goal, status } = req.body || {};
    if (!title || !content) return res.status(400).json({ error: 'Titre et contenu requis.' });
    const petition = await prisma.petition.create({
      data: {
        title,
        slug: slugify(title),
        summary,
        content,
        goal: Number(goal) || 1000,
        status: status === 'PUBLISHED' && req.dbRole === 'SUPER_ADMIN' ? 'PUBLISHED' : 'PENDING_REVIEW',
      },
    });
    await audit(req.user!.userId, 'CREATE_PETITION', 'Petition', petition.id, { title });
    return res.status(201).json({ petition });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PUT /api/petitions/:id, ADMIN_EDITION, PRESIDENCE, SUPER_ADMIN
router.put('/:id', requireAuth, requireRole('ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.petition.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Pétition introuvable.' });
    const { title, summary, content, goal, status } = req.body || {};
    const data: any = {};
    if (title !== undefined) { data.title = title; data.slug = slugify(title); }
    if (summary !== undefined) data.summary = summary;
    if (content !== undefined) data.content = content;
    if (goal !== undefined) data.goal = Number(goal) || 1000;
    if (status !== undefined && ['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) data.status = status;
    const petition = await prisma.petition.update({ where: { id }, data });
    await audit(req.user!.userId, 'UPDATE_PETITION', 'Petition', id, { title: petition.title });
    return res.json({ petition });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PATCH /api/petitions/:id/status
router.patch('/:id/status', requireAuth, requireRole('MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};
    if (!['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide.' });
    }
    const existing = await prisma.petition.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Pétition introuvable.' });
    const petition = await prisma.petition.update({ where: { id }, data: { status } });
    await audit(req.user!.userId, status === 'PUBLISHED' ? 'APPROVE_PETITION' : status === 'DRAFT' ? 'REJECT_PETITION' : 'SET_PETITION_PENDING', 'Petition', id);
    return res.json({ petition });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/petitions/:id, ADMIN_EDITION, SUPER_ADMIN
router.delete('/:id', requireAuth, requireRole('ADMIN_EDITION', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.petition.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Pétition introuvable.' });
    await prisma.petition.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_PETITION', 'Petition', id, { title: existing.title });
    return res.json({ message: 'Pétition supprimée.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// POST /api/petitions/:id/sign, signature publique avec validation email & anti-doublon
router.post('/:id/sign', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!name || !email) return res.status(400).json({ error: 'Nom et email requis.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Adresse email invalide.' });
    }
    const petition = await prisma.petition.findUnique({ where: { id } });
    if (!petition || petition.status !== 'PUBLISHED') {
      return res.status(404).json({ error: 'Pétition introuvable ou non publiée.' });
    }
    const duplicate = await prisma.signature.findFirst({ where: { petitionId: id, email } });
    if (duplicate) {
      return res.status(409).json({ error: 'Vous avez déjà signé cette pétition avec cet email.' });
    }
    await prisma.signature.create({ data: { petitionId: id, name, email } });
    const count = await prisma.signature.count({ where: { petitionId: id } });
    return res.status(201).json({ message: 'Signature enregistrée avec succès.', signatureCount: count });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
