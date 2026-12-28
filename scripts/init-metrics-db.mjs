import { neon } from "@neondatabase/serverless";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Run with: node --env-file=.env.local scripts/init-metrics-db.mjs");
    process.exit(1);
  }

  const sql = neon(url);

  await sql`
    CREATE TABLE IF NOT EXISTS publication_click_totals (
      pub_id TEXT PRIMARY KEY,
      total_clicks BIGINT NOT NULL DEFAULT 0,
      unique_readers BIGINT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS publication_daily_dedup (
      pub_id TEXT NOT NULL,
      day DATE NOT NULL,
      visitor_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (pub_id, day, visitor_hash)
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_pub_daily_dedup_day
    ON publication_daily_dedup (day)
  `;

  console.log("Database tables publication_click_totals and publication_daily_dedup are ready.");
}

main().catch((err) => {
  console.error("Failed to initialize metrics DB:", err);
  process.exit(1);
});
