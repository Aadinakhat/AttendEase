import { env } from '../config/env.js';

/**
 * Responds to health-check requests so the frontend or monitoring tools
 * can verify that the Express server is up and reachable.
 */
export function getHealthStatus(_req, res) {
  res.status(200).json({
    success: true,
    status: 'ok',
    message: 'AttendEase backend is running',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
}
