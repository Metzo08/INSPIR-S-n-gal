import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit } from '../middleware/auth';

const router = Router();

// POST /api/newsletter/subscribe, public
router.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !/^\S+@\S+\.\S+$/.test(String(email))) {
      return res.status(400).json({ error: 'Email invalide.' });
    }
    const emailNorm = String(email).trim().toLowerCase();
    await prisma.subscriber.upsert({ where: { email: emailNorm }, update: {}, create: { email: emailNorm } });
    return res.status(201).json({ message: 'Inscription enregistrée.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// GET /api/newsletter/subscribers, ADMIN_EDITION, PRESIDENCE, SUPER_ADMIN
router.get('/subscribers', requireAuth, requireRole('ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'), async (_req: AuthRequest, res: Response) => {
  try {
    const subscribers = await prisma.subscriber.findMany({ orderBy: { createdAt: 'desc' } });
    return res.json({ subscribers });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/newsletter/subscribers/:id, ADMIN_EDITION, SUPER_ADMIN
router.delete('/subscribers/:id', requireAuth, requireRole('ADMIN_EDITION', 'SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    await prisma.subscriber.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_SUBSCRIBER', 'Subscriber', id);
    return res.json({ message: 'Abonné supprimé.' });
  } catch (e: any) {
    if (e?.code === 'P2025') return res.status(404).json({ error: 'Abonné introuvable.' });
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
