import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';

let server;

async function startServer() {
  try {
    await connectDatabase();
    console.log('Connected to PostgreSQL via Prisma Client.');
  } catch (error) {
    const code = error.code || error.cause?.code || 'UNKNOWN';
    console.warn(
      `Warning: Initial PostgreSQL connection failed (${code}). ` +
        'Server will still start, and GET /api/health will report database status.'
    );
  }

  server = app.listen(env.port, () => {
    console.log(`AttendEase server running at http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

let isShuttingDown = false;

async function handleShutdown(signal) {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  console.log(`\nReceived ${signal}. Closing server and database connections...`);

  const forceExitTimer = setTimeout(async () => {
    await disconnectDatabase().catch(() => {});
    process.exit(1);
  }, 5000);
  forceExitTimer.unref();

  if (server) {
    server.close(async () => {
      await disconnectDatabase().catch((err) => {
        console.error('Error disconnecting database:', err.message);
      });
      process.exit(0);
    });
  } else {
    await disconnectDatabase().catch(() => {});
    process.exit(0);
  }
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

startServer();
