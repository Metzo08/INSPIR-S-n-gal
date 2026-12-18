import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { AuthRequest, signToken, requireAuth, audit, setAuthCookie, clearAuthCookie } from '../middleware/auth';

const router = Router();

const VALID_ROLES = ['SUPER_ADMIN', 'ADMIN_EDITION', 'PRESIDENCE', 'CONTRIBUTEUR', 'MODERATEUR', 'VISITEUR'];

function safeUser(u: any) {
  return {
    id: u.id,
    email: u.email,
    firstName: u.firstName,
    lastName: u.lastName,
    name: u.name,
    role: u.role,
    orgId: u.orgId,
    createdAt: u.createdAt,
  };
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, organizationName } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis.' });
    }
    if (String(password).length < 8) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
    }
    const emailNorm = String(email).trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: emailNorm } });
    if (existing) {
      return res.status(409).json({ error: 'Un compte existe déjà avec cet email.' });
    }
    const hash = await bcrypt.hash(String(password), 12);
    let orgId: number | undefined;
    if (organizationName) {
      const org = await prisma.organization.upsert({
        where: { name: String(organizationName).trim() },
        update: {},
        create: { name: String(organizationName).trim() },
      });
      orgId = org.id;
    }
    const user = await prisma.user.create({
      data: {
        email: emailNorm,
        password: hash,
        firstName,
        lastName,
        name: [firstName, lastName].filter(Boolean).join(' ') || null,
        role: 'VISITEUR',
        orgId: orgId ?? null,
      },
    });
    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    setAuthCookie(res, token);
    return res.status(201).json({ token, user: safeUser(user) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur lors de l\'inscription.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis.' });
    }
    const emailNorm = String(email).trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: emailNorm } });
    if (!user) {
      return res.status(401).json({ error: 'Identifiants invalides.' });
    }
    const ok = await bcrypt.compare(String(password), user.password);
    if (!ok) {
      return res.status(401).json({ error: 'Identifiants invalides.' });
    }
    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    setAuthCookie(res, token);
    return res.json({ token, user: safeUser(user) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur lors de la connexion. Vérifiez que la base de données est accessible.' });
  }
});

// POST /api/auth/logout — efface le cookie HttpOnly
router.post('/logout', (_req, res) => {
  clearAuthCookie(res);
  return res.json({ message: 'Déconnexion réussie.' });
});

// GET /api/auth/me, profil du compte connecté (rôle lu en base, jamais périmé)
router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.userId } });
  if (!user) return res.status(404).json({ error: 'Compte introuvable.' });
  return res.json({ user: safeUser(user) });
});

// POST /api/auth/change-password
router.post('/change-password', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Mot de passe actuel et nouveau requis.' });
    }
    if (String(newPassword).length < 8) {
      return res.status(400).json({ error: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' });
    }
    const user = await prisma.user.findUnique({ where: { id: req.user!.userId } });
    if (!user) return res.status(404).json({ error: 'Compte introuvable.' });
    const ok = await bcrypt.compare(String(currentPassword), user.password);
    if (!ok) return res.status(401).json({ error: 'Mot de passe actuel incorrect.' });
    const hash = await bcrypt.hash(String(newPassword), 12);
    await prisma.user.update({ where: { id: user.id }, data: { password: hash } });
    await audit(user.id, 'CHANGE_PASSWORD');
    return res.json({ message: 'Mot de passe modifié.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
