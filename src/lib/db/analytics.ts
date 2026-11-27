import { neon, NeonQueryFunction } from "@neondatabase/serverless";

export type SqlClient = NeonQueryFunction<false, false>;

let cachedSql: SqlClient | null = null;
let cachedUrl: string | undefined;
let schemaReadyPromise: Promise<void> | null = null;

/**
 * Returns a lazy-initialized Neon SQL client, or null when no database URL
 * is configured yet (keeping Next.js builds safe prior to provisioning).
 */
export function getAnalyticsSql(): SqlClient | null {
  const url = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    return null;
  }

  if (!cachedSql || cachedUrl !== url) {
    cachedSql = neon(url);
    cachedUrl = url;
    schemaReadyPromise = null;
  }

  return cachedSql;
}

export function hasAnalyticsDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

/**
 * Ensures the analytics_events table and reporting indexes exist.
 * Idempotent and cached per cold start.
 */
export async function ensureAnalyticsSchema(sql: SqlClient): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS analytics_events (
          id SERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          visitor_id TEXT,
          event_name TEXT NOT NULL,
          path TEXT,
          locale TEXT,
          referrer TEXT,
          utm_source TEXT,
          country TEXT,
          device_type TEXT,
          browser_name TEXT,
          input_format TEXT,
          output_format TEXT,
          file_size_bucket TEXT,
          tool TEXT,
          duration_ms INTEGER,
          error_reason TEXT
        )
      `;

      await sql`CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events (created_at DESC)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_analytics_event_created ON analytics_events (event_name, created_at DESC)`;
      await sql`CREATE INDEX IF NOT EXISTS idx_analytics_visitor ON analytics_events (visitor_id, created_at DESC)`;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }

  return schemaReadyPromise;
}
