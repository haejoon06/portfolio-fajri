import { metric } from "@vercel/functions";
import { NextResponse } from "next/server";
import { buildVisitorHash, getJakartaDay, getSql } from "@/lib/db";
import { PUBLICATION_IDS } from "@/lib/publications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 512;

interface ClickCteRow {
  counted: number | string;
  total_clicks: number | string;
  unique_readers: number | string;
}

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_BODY_BYTES) {
      metric("publications.click", 1, { outcome: "invalid" });
      return NextResponse.json({ ok: false, error: "Payload too large" }, { status: 413 });
    }

    const rawBody = await request.text();
    if (rawBody.length === 0 || rawBody.length > MAX_BODY_BYTES) {
      metric("publications.click", 1, { outcome: "invalid" });
      return NextResponse.json({ ok: false, error: "Invalid payload size" }, { status: 400 });
    }

    let pubId: unknown;
    try {
      const parsed = JSON.parse(rawBody) as { pubId?: unknown };
      pubId = parsed?.pubId;
    } catch {
      metric("publications.click", 1, { outcome: "invalid" });
      return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
    }

    if (typeof pubId !== "string" || !PUBLICATION_IDS.has(pubId)) {
      metric("publications.click", 1, { outcome: "invalid" });
      return NextResponse.json({ ok: false, error: "Unknown publication ID" }, { status: 400 });
    }

    const sql = getSql();
    if (!sql) {
      metric("publications.click", 1, { outcome: "unavailable" });
      return NextResponse.json(
        { ok: false, error: "Database unavailable" },
        { status: 503 }
      );
    }

    const forwarded = request.headers.get("x-forwarded-for");
    const clientIp =
      forwarded?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";
    const day = getJakartaDay();
    const visitorHash = buildVisitorHash(clientIp, userAgent, pubId, day);

    const rows = (await sql`
      WITH ins AS (
        INSERT INTO publication_daily_dedup (pub_id, day, visitor_hash)
        VALUES (${pubId}, ${day}::date, ${visitorHash})
        ON CONFLICT DO NOTHING
        RETURNING 1
      ),
      is_new AS (SELECT count(*)::int AS n FROM ins),
      upd AS (
        INSERT INTO publication_click_totals (pub_id, total_clicks, unique_readers, updated_at)
        VALUES (${pubId}, 1, (SELECT n FROM is_new), now())
        ON CONFLICT (pub_id) DO UPDATE
          SET total_clicks   = publication_click_totals.total_clicks + 1,
              unique_readers = publication_click_totals.unique_readers + (SELECT n FROM is_new),
              updated_at     = now()
        RETURNING total_clicks, unique_readers
      )
      SELECT (SELECT n FROM is_new) AS counted, total_clicks, unique_readers FROM upd
    `) as unknown as ClickCteRow[];

    const row = rows[0];
    const counted = Number(row?.counted ?? 0) > 0;
    const totalClicks = Number(row?.total_clicks ?? 0);
    const uniqueReaders = Number(row?.unique_readers ?? 0);

    metric("publications.click", 1, {
      outcome: counted ? "recorded" : "deduped"
    });

    return NextResponse.json(
      {
        ok: true,
        pubId,
        counted,
        totalClicks,
        uniqueReaders
      },
      { status: 200 }
    );
  } catch {
    metric("publications.click", 1, { outcome: "error" });
    return NextResponse.json(
      { ok: false, error: "Failed to record click" },
      { status: 500 }
    );
  } finally {
    metric(
      "publications.click.duration_ms",
      Math.round(performance.now() - startedAt)
    );
  }
}
