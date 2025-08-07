import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL not set');

export const pool = new Pool({ connectionString });

export async function query<T=any>(text: string, params?: any[]): Promise<{ rows: T[] }> {
  return pool.query(text, params);
}
