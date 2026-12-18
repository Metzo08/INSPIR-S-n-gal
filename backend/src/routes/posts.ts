import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit, hasValidStaffToken } from '../middleware/auth';

const router = Router();

function slugify(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || `post-${Date.now()}`;
}

// GET /api/posts (filtre PUBLISHED par défaut pour les visiteurs publics)
router.get('/', async (req, res) => {
  try {
    const isStaff = hasValidStaffToken(req);
    const status = req.query.status as string | undefined;
    const where = isStaff
      ? status
        ? { status: status as any }
        : {}
      : { status: 'PUBLISHED' as any };
    const posts = await prisma.post.findMany({ where, orderBy: { createdAt: 'desc' } });
    return res.json({ posts });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: Number(req.params.id) } });
    if (!post) return res.status(404).json({ error: 'Article introuvable.' });
    return res.json({ post });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// POST /api/posts, CONTRIBUTEUR et +
router.post('/', requireAuth, requireRole('CONTRIBUTEUR', 'MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const { title, excerpt, content, coverUrl, category, status } = req.body || {};
    if (!title || !content) return res.status(400).json({ error: 'Titre et contenu requis.' });
    const post = await prisma.post.create({
      data: {
        title,
        slug: slugify(title),
        excerpt,
        content,
        coverUrl,
        category,
        authorId: req.user!.userId,
        status: status === 'PUBLISHED' && req.dbRole === 'SUPER_ADMIN' ? 'PUBLISHED' : 'PENDING_REVIEW',
      },
    });
    await audit(req.user!.userId, 'CREATE_POST', 'Post', post.id, { title });
    return res.status(201).json({ post });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PUT /api/posts/:id, ADMIN_EDITION, PRESIDENCE, SUPER_ADMIN
router.put('/:id', requireAuth, requireRole('ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Article introuvable.' });
    const { title, excerpt, content, coverUrl, category, status } = req.body || {};
    const data: any = {};
    if (title !== undefined) { data.title = title; data.slug = slugify(title); }
    if (excerpt !== undefined) data.excerpt = excerpt;
    if (content !== undefined) data.content = content;
    if (coverUrl !== undefined) data.coverUrl = coverUrl;
    if (category !== undefined) data.category = category;
    if (status !== undefined && ['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) data.status = status;
    const post = await prisma.post.update({ where: { id }, data });
    await audit(req.user!.userId, 'UPDATE_POST', 'Post', id, { title: post.title });
    return res.json({ post });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PATCH /api/posts/:id/status, MODERATEUR et +
router.patch('/:id/status', requireAuth, requireRole('MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};
    if (!['DRAFT', 'PENDING_REVIEW', 'PUBLISHED'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide.' });
    }
    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Article introuvable.' });
    const post = await prisma.post.update({ where: { id }, data: { status } });
    await audit(req.user!.userId, status === 'PUBLISHED' ? 'APPROVE_POST' : status === 'DRAFT' ? 'REJECT_POST' : 'SET_POST_PENDING', 'Post', id);
    return res.json({ post });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/posts/:id, ADMIN_EDITION, SUPER_ADMIN
router.delete('/:id', requireAuth, requireRole('ADMIN_EDITION', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Article introuvable.' });
    await prisma.post.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_POST', 'Post', id, { title: existing.title });
    return res.json({ message: 'Article supprimé.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
