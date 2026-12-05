import dotenv from 'dotenv';

dotenv.config();

const ALLOWED_NODE_ENVS = new Set(['development', 'production', 'test']);

/**
 * Validates that required environment variables exist and are well-formed
 * when the backend starts.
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

  const rawPort = process.env.PORT?.trim();
  const port = rawPort ? Number(rawPort) : 5000;

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(
      `Invalid PORT environment variable: "${rawPort}". Expected an integer between 1 and 65535.`
    );
  }

  const clientUrl = process.env.CLIENT_URL?.trim() || 'http://localhost:5173';
  const nodeEnv = process.env.NODE_ENV?.trim() || 'development';

  if (!ALLOWED_NODE_ENVS.has(nodeEnv)) {
    throw new Error(
      `Invalid NODE_ENV: "${nodeEnv}". Expected one of: development, production, test.`
    );
  }

  return Object.freeze({
    port,
    clientUrl,
    nodeEnv,
    databaseUrl,
  });
}

/**
 * Centralized environment configuration so the rest of the server
 * does not read process.env directly in scattered files.
 */
export const env = validateEnv();
