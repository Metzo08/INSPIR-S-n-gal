import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit } from '../middleware/auth';

const router = Router();

/* ---------- PUBLIC ---------- */

// GET /api/organizations, liste publique des organisations membres
router.get('/', async (_req, res) => {
  try {
    const organizations = await prisma.organization.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { members: true } } },
    });
    return res.json({
      organizations: organizations.map((o) => ({
        id: o.id,
        name: o.name,
        category: o.category,
        logoUrl: o.logoUrl,
        memberCount: o._count.members,
        createdAt: o.createdAt,
        updatedAt: o.updatedAt,
      })),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// GET /api/organizations/:id, organisation unique
router.get('/:id', async (req, res) => {
  try {
    const organization = await prisma.organization.findUnique({
      where: { id: Number(req.params.id) },
      include: { _count: { select: { members: true } } },
    });
    if (!organization) return res.status(404).json({ error: 'Organisation introuvable.' });
    return res.json({
      organization: {
        id: organization.id,
        name: organization.name,
        category: organization.category,
        logoUrl: organization.logoUrl,
        memberCount: organization._count.members,
        createdAt: organization.createdAt,
        updatedAt: organization.updatedAt,
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

/* ---------- ADMIN / PROTEGÉ ---------- */

// POST /api/organizations, SUPER_ADMIN, ADMIN_EDITION, PRESIDENCE
router.post('/', requireAuth, requireRole('SUPER_ADMIN', 'ADMIN_EDITION', 'PRESIDENCE'), async (req: AuthRequest, res: Response) => {
  try {
    const { name, category, logoUrl } = req.body || {};
    if (!name) return res.status(400).json({ error: 'Nom de l\'organisation requis.' });
    const organization = await prisma.organization.create({
      data: { name: String(name), category: category || null, logoUrl: logoUrl || null },
    });
    await audit(req.user!.userId, 'CREATE_ORGANIZATION', 'Organization', organization.id, { name });
    return res.status(201).json({ organization });
  } catch (e: any) {
    if (e?.code === 'P2002') return res.status(409).json({ error: 'Cette organisation existe déjà.' });
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PUT /api/organizations/:id, SUPER_ADMIN, ADMIN_EDITION, PRESIDENCE
router.put('/:id', requireAuth, requireRole('SUPER_ADMIN', 'ADMIN_EDITION', 'PRESIDENCE'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, category, logoUrl } = req.body || {};
    const existing = await prisma.organization.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Organisation introuvable.' });
    const organization = await prisma.organization.update({
      where: { id },
      data: { name, category, logoUrl },
    });
    await audit(req.user!.userId, 'UPDATE_ORGANIZATION', 'Organization', id, { name });
    return res.json({ organization });
  } catch (e: any) {
    if (e?.code === 'P2002') return res.status(409).json({ error: 'Une organisation avec ce nom existe déjà.' });
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/organizations/:id, SUPER_ADMIN, ADMIN_EDITION
router.delete('/:id', requireAuth, requireRole('SUPER_ADMIN', 'ADMIN_EDITION'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.organization.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Organisation introuvable.' });
    await prisma.organization.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_ORGANIZATION', 'Organization', id, { name: existing.name });
    return res.json({ message: 'Organisation supprimée.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;