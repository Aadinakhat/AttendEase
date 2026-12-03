import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized environment configuration so the rest of the server
 * does not read process.env directly in scattered files.
 */
export const env = {
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  nodeEnv: process.env.NODE_ENV || 'development',
};
