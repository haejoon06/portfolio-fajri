import { metric } from "@vercel/functions";
import { NextResponse } from "next/server";
import { getLivePublicationMetrics } from "@/lib/publication-metrics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = performance.now();

  try {
    const data = await getLivePublicationMetrics();
    metric("publications.metrics_fetch", 1, {
      outcome: "success",
      db: data.dbConnected ? "ok" : "unavailable"
    });
    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=10, stale-while-revalidate=60"
      }
    });
  } catch {
    metric("publications.metrics_fetch", 1, {
      outcome: "error",
      db: "unavailable"
    });
    return NextResponse.json(
      { error: "Failed to load publication metrics" },
      { status: 500 }
    );
  } finally {
    metric(
      "publications.metrics_fetch.duration_ms",
      Math.round(performance.now() - startedAt)
    );
  }
}
