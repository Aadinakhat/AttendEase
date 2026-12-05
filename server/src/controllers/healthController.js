import { getHealthReport } from '../services/healthService.js';

/**
 * Handles GET /api/health requests by delegating the health check
 * to the service layer and returning the matching HTTP status and JSON body.
 */
export async function getHealthStatus(_req, res) {
  const { httpStatus, payload } = await getHealthReport();
  res.status(httpStatus).json(payload);
}
