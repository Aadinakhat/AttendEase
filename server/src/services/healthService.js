import { verifyDatabaseConnection } from '../config/database.js';
import { env } from '../config/env.js';

/**
 * Checks whether the backend server and PostgreSQL database are healthy.
 * Keeps database verification logic separate from Express route/controller handlers.
 */
export async function getHealthReport() {
  const timestamp = new Date().toISOString();

  try {
    await verifyDatabaseConnection();

    return {
      httpStatus: 200,
      payload: {
        success: true,
        status: 'ok',
        message: 'AttendEase backend is running',
        database: 'connected',
        environment: env.nodeEnv,
        timestamp,
      },
    };
  } catch (error) {
    const errorCode = error.code || error.cause?.code || 'DB_UNAVAILABLE';
    console.error(`[Health Check] Database connectivity check failed (${errorCode}).`);

    return {
      httpStatus: 503,
      payload: {
        success: false,
        status: 'error',
        message: 'AttendEase backend is running, but the database is unavailable',
        database: 'disconnected',
        environment: env.nodeEnv,
        timestamp,
      },
    };
  }
}
