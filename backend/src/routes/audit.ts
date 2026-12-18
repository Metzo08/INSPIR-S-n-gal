import { Router, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// GET /api/audit-logs, SUPER_ADMIN only
router.get('/', requireAuth, requireRole('SUPER_ADMIN'), async (req: AuthRequest, res: Response) => {
  try {
    const take = Math.min(Number(req.query.take) || 100, 500);
    const logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take,
      include: { user: { select: { email: true, name: true } } },
    });
    return res.json({
      logs: logs.map((l) => ({
        id: l.id,
        action: l.action,
        targetType: l.targetType,
        targetId: l.targetId,
        metadata: l.metadata,
        createdAt: l.createdAt,
        user: l.user ? { email: l.user.email, name: l.user.name } : null,
      })),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
});

export default router;
