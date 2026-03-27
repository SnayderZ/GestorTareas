import pkg from 'pg';
import { config } from '../../shared/config.js';

const { Pool } = pkg;

export const pool = new Pool({
  connectionString: config.databaseUrl,
  max: 20,
  idleTimeoutMillis: 30_000,
  statement_timeout: 5_000,
  ssl: config.nodeEnv === 'production' ? { rejectUnauthorized: true } : false
});
