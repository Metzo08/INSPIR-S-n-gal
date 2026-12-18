import type { Request, Response, NextFunction } from 'express';
import type { JwtPayload } from 'jsonwebtoken';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';

const JWT_SECRET = (() => {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 16) {
    return process.env.JWT_SECRET.trim();
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET manquant ou trop court en production.');
  }
  return 'inspir_senegal_dev_only_secret_change_in_prod_2026';
})();

export function extractToken(req: Request): string | null {
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    for (const part of cookieHeader.split(';')) {
      const [k, ...v] = part.trim().split('=');
      if (k === 'inspir_token' && v.length > 0) {
        return decodeURIComponent(v.join('='));
      }
    }
  }
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    return header.slice(7);
  }
  return null;
}

export function setAuthCookie(res: Response, token: string) {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `inspir_token=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    'Max-Age=604800',
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearAuthCookie(res: Response) {
  res.setHeader('Set-Cookie', 'inspir_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
}

export function hasValidStaffToken(req: Request): boolean {
  const token = extractToken(req);
  if (!token) return false;
  try {
    const payload = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return typeof payload.userId === 'number' && payload.role !== 'VISITEUR';
  } catch {
    return false;
  }
}

export interface AuthPayload {
  userId: number;
  email: string;
  role: string;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
  dbRole?: string;
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

/** Vérifie le JWT (cookie HttpOnly ou Bearer) et recharge TOUJOURS le rôle depuis la base. */
export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Authentification requise.' });
  }
  let payload: JwtPayload;
  try {
    payload = jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return res.status(401).json({ error: 'Session expirée ou invalide. Reconnectez-vous.' });
  }
  if (typeof payload.userId !== 'number') {
    return res.status(401).json({ error: 'Token invalide.' });
  }
  try {
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) {
      return res.status(401).json({ error: 'Compte introuvable. Le compte a peut-être été supprimé.' });
    }
    // Le rôle effectif vient TOUJOURS de la base, pas du token.
    req.user = { userId: user.id, email: user.email, role: user.role };
    req.dbRole = user.role;
    next();
  } catch (e) {
    console.error('DB indisponible pendant requireAuth:', e);
    return res.status(503).json({ error: 'Base de données indisponible. Réessayez plus tard.' });
  }
}

const ROLE_RANK: Record<string, number> = {
  VISITEUR: 0,
  CONTRIBUTEUR: 1,
  MODERATEUR: 2,
  ADMIN_EDITION: 3,
  PRESIDENCE: 3,
  SUPER_ADMIN: 4,
};

/** Autorise les rôles exacts listés. */
export function requireRole(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.dbRole) return res.status(401).json({ error: 'Authentification requise.' });
    if (!roles.includes(req.dbRole)) {
      return res.status(403).json({ error: `Accès refusé. Rôles autorisés : ${roles.join(', ')}.` });
    }
    next();
  };
}

/** Autorise tout rôle de rang >= min. SUPER_ADMIN passe toujours. */
export function requireMinRole(min: string) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.dbRole) return res.status(401).json({ error: 'Authentification requise.' });
    if (req.dbRole === 'SUPER_ADMIN') return next();
    const minRank = ROLE_RANK[min] ?? 99;
    const currentRank = ROLE_RANK[req.dbRole] ?? -1;
    if (currentRank < minRank) {
      return res.status(403).json({ error: 'Accès refusé : privilèges insuffisants.' });
    }
    next();
  };
}

/** Journal d'audit, ne bloque jamais la requête en cas d'échec. */
export async function audit(
  userId: number,
  action: string,
  targetType?: string,
  targetId?: number,
  metadata?: Record<string, unknown>
) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        targetType: targetType ?? null,
        targetId: targetId ?? null,
        metadata: (metadata ?? undefined) as never,
      },
    });
  } catch (e) {
    console.error('audit log failed:', e);
  }
}
