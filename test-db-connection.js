import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();

async function test() {
  console.log('Testing DB connection with:');
  console.log('  DB_HOST:', process.env.DB_HOST || 'not set');
  console.log('  DB_USER:', process.env.DB_USER ? 'set' : 'not set');
  console.log('  DB_NAME:', process.env.DB_NAME || 'not set');

  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT 1 AS ok');
    conn.release();
    console.log('DB test query result:', rows);
    process.exit(0);
  } catch (err) {
    console.error('DB connection/test failed:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

test();
