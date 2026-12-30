import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

function resolveConnectionString(): string {
  const raw =
    process.env.DATABASE_URL ?? "postgresql://postgres@127.0.0.1:5433/growtech";
  try {
    const url = new URL(raw);
    // node-postgres belum mendukung SCRAM channel binding dari string Neon.
    url.searchParams.delete("channel_binding");
    return url.toString();
  } catch {
    return raw;
  }
}

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: resolveConnectionString(),
    // Serverless membuka banyak instance; batasi pool per instance.
    max: process.env.VERCEL || process.env.NETLIFY ? 3 : 10,
  });

if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;

export async function query<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  const result = await pool.query(sql, params);
  return result.rows as T[];
}
