import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const VALID_ROLES = ['SUPER_ADMIN', 'ADMIN_EDITION', 'PRESIDENCE', 'CONTRIBUTEUR', 'MODERATEUR', 'VISITEUR'];

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 ? process.argv[i + 1] : undefined;
}

async function main() {
  const email = (arg('email') || process.env.ADMIN_EMAIL || 'admin@inspir.sn').trim().toLowerCase();
  const password = arg('password') || process.env.ADMIN_PASSWORD;
  const role = (arg('role') || 'SUPER_ADMIN').toUpperCase();

  if (!VALID_ROLES.includes(role)) {
    console.error(`✖ Rôle invalide : ${role}. Rôles valides : ${VALID_ROLES.join(', ')}`);
    process.exit(1);
  }

  if (!password || password.length < 12) {
    console.error('✖ Le mot de passe doit contenir au moins 12 caractères (tâche 1.2 du cahier des charges).');
    console.error('   Usage : npx ts-node scripts/create-super-admin.ts --email admin@inspir.sn --password "MotDePasseFort2026!"');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: { password: passwordHash, role: role as never },
    create: {
      email,
      password: passwordHash,
      firstName: 'Super',
      lastName: 'Admin',
      name: 'Super Admin',
      role: role as never,
    },
  });

  console.log(`✔ Compte prêt : ${user.email}, rôle : ${user.role}`);
}

main()
  .catch((e) => {
    console.error('✖ Erreur :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
