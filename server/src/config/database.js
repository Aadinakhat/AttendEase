import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.ts';
import { env } from './env.js';

const adapter = new PrismaPg({
  connectionString: env.databaseUrl,
});

// Reuse a single PrismaClient instance during development hot-reloads
// (`node --watch`) so we do not open extra database connection pools.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__attendeasePrisma ||
  new PrismaClient({
    adapter,
    log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
  });

if (env.nodeEnv !== 'production') {
  globalForPrisma.__attendeasePrisma = prisma;
}

/**
 * Executes a lightweight query to verify that PostgreSQL is reachable.
 */
export async function verifyDatabaseConnection() {
  await prisma.$queryRaw`SELECT 1`;
}

/**
 * Connects Prisma Client and verifies PostgreSQL reachability on server startup.
 */
export async function connectDatabase() {
  await prisma.$connect();
  await verifyDatabaseConnection();
}

/**
 * Cleanly closes all Prisma Client database connections.
 */
export async function disconnectDatabase() {
  await prisma.$disconnect();
}
