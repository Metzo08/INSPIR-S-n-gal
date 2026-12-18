import { Router, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { AuthRequest, requireAuth, requireRole, audit } from '../middleware/auth';

const router = Router();
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const ALLOWED_TYPES: Record<string, { mime: string; maxBytes: number; kind: 'pdf' | 'image' }> = {
  '.pdf': { mime: 'application/pdf', maxBytes: 15 * 1024 * 1024, kind: 'pdf' },
  '.jpg': { mime: 'image/jpeg', maxBytes: 5 * 1024 * 1024, kind: 'image' },
  '.jpeg': { mime: 'image/jpeg', maxBytes: 5 * 1024 * 1024, kind: 'image' },
  '.png': { mime: 'image/png', maxBytes: 5 * 1024 * 1024, kind: 'image' },
  '.webp': { mime: 'image/webp', maxBytes: 5 * 1024 * 1024, kind: 'image' },
};

function ensureUploadsDir() {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function hasValidMagicBytes(ext: string, buf: Buffer): boolean {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return false;
  if (ext === '.pdf') {
    return buf.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === '.png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (ext === '.webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

// POST /api/uploads — Upload sécurisé PDF / Images (membres habilités & admins)
router.post(
  '/',
  requireAuth,
  requireRole('CONTRIBUTEUR', 'MODERATEUR', 'ADMIN_EDITION', 'PRESIDENCE', 'SUPER_ADMIN'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { fileName, fileBase64 } = req.body || {};
      if (!fileName || !fileBase64) {
        return res.status(400).json({ error: 'Nom de fichier et contenu base64 requis.' });
      }

      const originalName = path.basename(String(fileName)).slice(0, 160);
      const ext = path.extname(originalName).toLowerCase();
      const spec = ALLOWED_TYPES[ext];
      if (!spec) {
        return res.status(400).json({
          error: 'Format non autorisé. Utilisez uniquement PDF, JPG, PNG ou WebP.',
        });
      }

      const cleanB64 = String(fileBase64).includes(',')
        ? String(fileBase64).split(',')[1] ?? ''
        : String(fileBase64);
      const buffer = Buffer.from(cleanB64, 'base64');

      if (buffer.length > spec.maxBytes) {
        const maxMb = Math.round(spec.maxBytes / (1024 * 1024));
        return res.status(400).json({ error: `Fichier trop volumineux (max ${maxMb} Mo).` });
      }

      if (!hasValidMagicBytes(ext, buffer)) {
        return res.status(400).json({
          error: `Signature binaire invalide pour ${originalName}. Fichier rejeté par sécurité.`,
        });
      }

      ensureUploadsDir();
      const storedName = `${crypto.randomUUID()}${ext}`;
      fs.writeFileSync(path.join(UPLOADS_DIR, storedName), buffer);

      const url = `/api/uploads/${storedName}`;
      await audit(req.user!.userId, 'UPLOAD_FILE', 'Upload', undefined, {
        originalName,
        storedName,
        size: buffer.length,
      });

      return res.status(201).json({
        success: true,
        url,
        storedName,
        originalName,
        size: buffer.length,
      });
    } catch (e) {
      console.error('Upload error:', e);
      return res.status(500).json({ error: "Erreur serveur lors de l'upload." });
    }
  }
);

// GET /api/uploads/:storedName — Service sécurisé (nosniff + CSP sandbox)
router.get('/:storedName', (req, res) => {
  const storedName = String(req.params.storedName || '');
  if (!/^[a-f0-9-]{36}\.(pdf|jpg|jpeg|png|webp)$/i.test(storedName)) {
    return res.status(400).json({ error: 'Identifiant de fichier invalide.' });
  }
  const fullPath = path.join(UPLOADS_DIR, storedName);
  if (!fullPath.startsWith(UPLOADS_DIR) || !fs.existsSync(fullPath)) {
    return res.status(404).json({ error: 'Fichier introuvable.' });
  }

  const ext = path.extname(storedName).toLowerCase();
  const spec = ALLOWED_TYPES[ext];
  res.setHeader('Content-Type', spec?.mime || 'application/octet-stream');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
  res.setHeader('Cache-Control', 'public, max-age=86400');
  if (ext === '.pdf') {
    res.setHeader('Content-Disposition', `inline; filename="${storedName}"`);
  }
  fs.createReadStream(fullPath).pipe(res);
});

export default router;
