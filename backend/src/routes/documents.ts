import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit, hasValidStaffToken } from '../middleware/auth';

const router = Router();

// GET /api/documents (filtre PUBLISHED par défaut pour les visiteurs publics)
router.get('/', async (req, res) => {
  try {
    const isStaff = hasValidStaffToken(req);
    const status = req.query.status as string | undefined;
    const where = isStaff
      ? status
        ? { status: status as any }
        : {}
      : { status: 'PUBLISHED' as any };
    const documents = await prisma.document.findMany({ where, orderBy: { createdAt: 'desc' } });
    return res.json({ documents });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// GET /api/documents/:id
router.get('/:id', async (req, res) => {
  try {
    const document = await prisma.document.findUnique({ where: { id: Number(req.params.id) } });
    if (!document) return res.status(404).json({ error: 'Document introuvable.' });
    return res.json({ document });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// POST /api/documents, ADMIN_EDITION, PRESIDENCE, SUPER_ADMIN
router.post('/', requireAuth, requireRole('ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const { title, fileUrl, category, status } = req.body || {};
    if (!title || !fileUrl) return res.status(400).json({ error: 'Titre et URL du fichier requis.' });
    const document = await prisma.document.create({
      data: { title, fileUrl, category, status: status === 'PUBLISHED' ? 'PUBLISHED' : 'PENDING_REVIEW' },
    });
    await audit(req.user!.userId, 'CREATE_DOCUMENT', 'Document', document.id, { title });
    return res.status(201).json({ document });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PUT /api/documents/:id, ADMIN_EDITION, PRESIDENCE, SUPER_ADMIN
router.put('/:id', requireAuth, requireRole('ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.document.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Document introuvable.' });
    const { title, fileUrl, category, status } = req.body || {};
    const data: any = {};
    if (title !== undefined) data.title = title;
    if (fileUrl !== undefined) data.fileUrl = fileUrl;
    if (category !== undefined) data.category = category;
    if (status !== undefined && ['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) data.status = status;
    const document = await prisma.document.update({ where: { id }, data });
    await audit(req.user!.userId, 'UPDATE_DOCUMENT', 'Document', id, { title: document.title });
    return res.json({ document });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PATCH /api/documents/:id/status
router.patch('/:id/status', requireAuth, requireRole('MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};
    if (!['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide.' });
    }
    const existing = await prisma.document.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Document introuvable.' });
    const document = await prisma.document.update({ where: { id }, data: { status } });
    await audit(req.user!.userId, status === 'PUBLISHED' ? 'APPROVE_DOCUMENT' : status === 'DRAFT' ? 'REJECT_DOCUMENT' : 'SET_DOCUMENT_PENDING', 'Document', id);
    return res.json({ document });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/documents/:id, SUPER_ADMIN, PRESIDENCE
router.delete('/:id', requireAuth, requireRole('SUPER_ADMIN', 'PRESIDENCE'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.document.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Document introuvable.' });
    await prisma.document.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_DOCUMENT', 'Document', id, { title: existing.title });
    return res.json({ message: 'Document supprimé.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
