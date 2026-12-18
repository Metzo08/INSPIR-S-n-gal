import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole, audit } from '../middleware/auth';

const router = Router();

const DEFAULTS = {
  siteName: 'INSP!R Sénégal',
  contactEmail: 'contact@inspir.sn',
  contactPhone: '+221 00 000 00 00',
  primaryColor: '#0ea5e9',
  maintenanceMode: false,
  logoUrl: '',
  heroTitle: 'INSP!R Sénégal',
  heroSubtitle: 'Plateforme nationale de plaidoyer pour la protection sociale',
  socialLinks: { facebook: '', twitter: '', linkedin: '', youtube: '' },
};

async function getSettings() {
  const row = await prisma.settings.findUnique({ where: { id: 1 } });
  return { ...DEFAULTS, ...((row?.data as object) || {}) };
}

// GET /api/settings, public (lecture)
router.get('/', async (_req, res) => {
  try {
    return res.json({ settings: await getSettings() });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// PUT /api/settings, SUPER_ADMIN only (persisté en base, pas en fichier)
router.put('/', requireAuth, requireRole('SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const current = await getSettings();
    const data: Record<string, unknown> = { ...current, ...req.body };
    await prisma.settings.upsert({
      where: { id: 1 },
      update: { data: data as object },
      create: { id: 1, data: data as object },
    });
    await audit(req.user!.userId, 'UPDATE_SETTINGS');
    return res.json({ settings: data });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
