import dotenv from 'dotenv';

dotenv.config();

/**
 * Validates that required environment variables exist and are well-formed.
 */
function validateEnv() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    throw new Error(
      'Missing required environment variable: DATABASE_URL. ' +
        'Copy server/.env.example to server/.env and set your PostgreSQL connection string.'
    );
  }

  if (!databaseUrl.startsWith('postgresql://') && !databaseUrl.startsWith('postgres://')) {
    throw new Error(
      'Invalid DATABASE_URL format. Expected a PostgreSQL connection string starting with postgresql:// or postgres://.'
    );
  }

  const rawPort = process.env.PORT;
  const port = rawPort ? Number(rawPort) : 5000;

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid PORT environment variable: "${rawPort}". Expected a positive integer.`);
  }

  return {
    port,
    clientUrl: process.env.CLIENT_URL?.trim() || 'http://localhost:5173',
    nodeEnv: process.env.NODE_ENV?.trim() || 'development',
    databaseUrl,
  };
}

/**
 * Centralized environment configuration so the rest of the server
 * does not read process.env directly in scattered files.
 */
export const env = validateEnv();
