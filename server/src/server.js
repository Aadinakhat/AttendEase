import app from './app.js';
import { env } from './config/env.js';
import { disconnectDatabase } from './config/prisma.js';

const server = app.listen(env.port, () => {
  console.log(`AttendEase server running at http://localhost:${env.port} (${env.nodeEnv})`);
});

async function handleShutdown(signal) {
  console.log(`\nReceived ${signal}. Closing server and database connections...`);
  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));
