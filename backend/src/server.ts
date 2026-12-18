import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { prisma } from './lib/prisma';
import { securityHeaders, createRateLimiter } from './middleware/security';
import authRoutes from './routes/auth';
import usersRoutes from './routes/users';
import postsRoutes from './routes/posts';
import petitionsRoutes from './routes/petitions';
import documentsRoutes from './routes/documents';
import newsletterRoutes from './routes/newsletter';
import settingsRoutes from './routes/settings';
import auditRoutes from './routes/audit';
import organizationsRoutes from './routes/organizations';
import uploadsRoutes from './routes/uploads';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.disable('x-powered-by');
app.use(securityHeaders);
app.use(cors({
  origin: (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001').split(','),
  credentials: true,
}));
app.use(express.json({ limit: '25mb' }));

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: 'Trop de tentatives d’authentification. Réessayez dans quelques minutes.',
});
const publicWriteLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 30,
  message: 'Trop de requêtes envoyées. Veuillez patienter avant de réessayer.',
});

app.get('/', (_req, res) => {
  res.send('API INSPIR Sénégal est en ligne.');
});

app.get('/api/status', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/petitions', petitionsRoutes);
app.use('/api/documents', documentsRoutes);
app.use('/api/newsletter', publicWriteLimiter, newsletterRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/audit-logs', auditRoutes);
app.use('/api/organizations', organizationsRoutes);
app.use('/api/uploads', uploadsRoutes);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });
}

export default app;
