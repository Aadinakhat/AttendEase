import { disconnectDatabase, prisma, verifyDatabaseConnection } from '../config/database.js';

/**
 * Standalone script to verify that the backend can connect to PostgreSQL
 * and inspect the tables present in the public schema.
 */
async function run() {
  try {
    console.log('Testing PostgreSQL connection via Prisma Client...');
    await verifyDatabaseConnection();
    console.log('Database connection succeeded.');

    const tables = await prisma.$queryRaw`
      SELECT tablename
      FROM pg_tables
      WHERE schemaname = 'public'
      ORDER BY tablename;
    `;

    console.log(
      'Tables in public schema:',
      tables.map((row) => row.tablename)
    );
  } catch (error) {
    const details = error.cause?.message || error.message || String(error);
    console.error('Database connection failed:', details);
    if (error.code) {
      console.error('Error code:', error.code);
    }
    console.error(
      'Check that PostgreSQL is running, attendease_db exists, and server/.env DATABASE_URL has the right credentials.'
    );
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

run();
