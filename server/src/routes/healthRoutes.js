import { Router } from 'express';
import { getHealthStatus } from '../controllers/healthController.js';

const router = Router();

// Mounted at /api/health in app.js
router.get('/', getHealthStatus);

export default router;
