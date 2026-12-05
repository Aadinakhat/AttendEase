import { env } from '../config/env.js';

const PRISMA_ERROR_STATUS = {
  P1000: { statusCode: 503, message: 'Database authentication failed' },
  P1001: { statusCode: 503, message: 'Database server is unreachable' },
  P1002: { statusCode: 503, message: 'Database connection timed out' },
  P2002: { statusCode: 409, message: 'A record with this value already exists' },
  P2025: { statusCode: 404, message: 'Requested record was not found' },
};

/**
 * Maps known operational/framework errors to safe HTTP status codes and messages.
 */
function resolveErrorResponse(err) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return { statusCode: 400, message: 'Invalid JSON request payload' };
  }

  if (err?.code && PRISMA_ERROR_STATUS[err.code]) {
    return PRISMA_ERROR_STATUS[err.code];
  }

  const rawStatus = Number(err?.statusCode || err?.status);
  const statusCode =
    Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;

  if (statusCode >= 500 && env.nodeEnv === 'production') {
    return { statusCode, message: 'Internal server error' };
  }

  return {
    statusCode,
    message: err?.message || 'Internal server error',
  };
}

/**
 * Centralized Express error-handling middleware.
 * Express identifies error middleware by its 4-parameter signature.
 */
export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const { statusCode, message } = resolveErrorResponse(err);

  console.error(`[Error] ${req.method} ${req.originalUrl} -> ${statusCode}: ${err?.message || message}`);
  if (statusCode >= 500 && env.nodeEnv !== 'production' && err?.stack) {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}
