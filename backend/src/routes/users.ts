import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

const VALID_ROLES = ['SUPER_ADMIN', 'ADMIN_EDITION', 'PRESIDENCE', 'CONTRIBUTEUR', 'MODERATEUR', 'VISITEUR'];

// GET /api/users, SUPER_ADMIN only
router.get('/', requireRole('SUPER_ADMIN'), async (_req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: { organization: { select: { name: true } } },
    });
    return res.json({
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        firstName: u.firstName,
        lastName: u.lastName,
        role: u.role,
        createdAt: u.createdAt,
        organization: u.organization?.name ?? null,
      })),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PATCH /api/users/:id/role, SUPER_ADMIN only
router.patch('/:id/role', requireRole('SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { role } = req.body || {};
    if (!VALID_ROLES.includes(role)) {
      return res.status(400).json({ error: `Rôle invalide. Rôles valides : ${VALID_ROLES.join(', ')}.` });
    }
    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ error: 'Utilisateur introuvable.' });
    if (target.id === req.user!.userId && role !== 'SUPER_ADMIN') {
      return res.status(400).json({ error: 'Vous ne pouvez pas retirer votre propre rôle SUPER_ADMIN.' });
    }
    const updated = await prisma.user.update({ where: { id }, data: { role } });
    await audit(req.user!.userId, 'UPDATE_USER_ROLE', 'User', id, { email: target.email, from: target.role, to: role });
    return res.json({ user: { id: updated.id, email: updated.email, role: updated.role } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PATCH /api/users/:id/reset-password, SUPER_ADMIN only, renvoie le nouveau mot de passe
router.patch('/:id/reset-password', requireRole('SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ error: 'Utilisateur introuvable.' });
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%';
    let tempPassword = '';
    for (let i = 0; i < 14; i++) tempPassword += chars[Math.floor(Math.random() * chars.length)];
    const hash = await bcrypt.hash(tempPassword, 12);
    await prisma.user.update({ where: { id }, data: { password: hash } });
    await audit(req.user!.userId, 'RESET_PASSWORD', 'User', id, { email: target.email });
    return res.json({ message: 'Mot de passe réinitialisé.', temporaryPassword: tempPassword });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// DELETE /api/users/:id, SUPER_ADMIN only
router.delete('/:id', requireRole('SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (id === req.user!.userId) {
      return res.status(400).json({ error: 'Vous ne pouvez pas supprimer votre propre compte.' });
    }
    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ error: 'Utilisateur introuvable.' });
    await prisma.user.delete({ where: { id } });
    await audit(req.user!.userId, 'DELETE_USER', 'User', id, { email: target.email });
    return res.json({ message: 'Compte supprimé.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
