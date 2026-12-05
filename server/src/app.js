import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFound.js';
import healthRoutes from './routes/healthRoutes.js';

const app = express();

// Allow requests from the React frontend origin defined in environment config
app.use(
  cors({
    origin: env.clientUrl,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// API routes
app.use('/api/health', healthRoutes);

// 404 and centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
