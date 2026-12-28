import snapshotData from "./publication-metrics.json";
import { getSql } from "./db";
import { publications } from "./publications";

export interface PublicationMetricSources {
  openalex: number | null;
  crossref: number | null;
  semanticScholar: number | null;
  scholarManual?: number | null;
}

export interface PublicationMetricItem {
  citations: number;
  ojsDownloads: number | null;
  portfolioClicks: number;
  uniqueReaders: number;
  sources: PublicationMetricSources;
}

export type PublicationMetricsMap = Record<string, PublicationMetricItem>;

export interface PublicationMetricsResponse {
  updatedAt: string | null;
  dbConnected: boolean;
  totals: {
    publications: number;
    citations: number;
    portfolioClicks: number;
    uniqueReaders: number;
    ojsDownloads: number;
  };
  items: PublicationMetricsMap;
}

interface SnapshotItem {
  citations?: number;
  ojsDownloads?: number | null;
  sources?: Partial<PublicationMetricSources>;
}

interface SnapshotFile {
  updatedAt?: string | null;
  items?: Record<string, SnapshotItem>;
}

const USER_AGENT =
  "portfolio-fajri/1.0 (https://portfolio-fajri.vercel.app; mailto:ajayfajri1@gmail.com)";

const REVALIDATE_SECONDS = 21600; // 6 hours

function buildTotals(items: PublicationMetricsMap) {
  const values = Object.values(items);
  return {
    publications: publications.length,
    citations: values.reduce((sum, item) => sum + item.citations, 0),
    portfolioClicks: values.reduce((sum, item) => sum + item.portfolioClicks, 0),
    uniqueReaders: values.reduce((sum, item) => sum + item.uniqueReaders, 0),
    ojsDownloads: values.reduce(
      (sum, item) => sum + (typeof item.ojsDownloads === "number" ? item.ojsDownloads : 0),
      0
    )
  };
}

export function getStaticMetricsSnapshot(): PublicationMetricsResponse {
  const raw = snapshotData as SnapshotFile;
  const items: PublicationMetricsMap = {};

  for (const pub of publications) {
    const snap = raw.items?.[pub.id];
    const sources: PublicationMetricSources = {
      openalex: typeof snap?.sources?.openalex === "number" ? snap.sources.openalex : null,
      crossref: typeof snap?.sources?.crossref === "number" ? snap.sources.crossref : null,
      semanticScholar:
        typeof snap?.sources?.semanticScholar === "number"
          ? snap.sources.semanticScholar
          : null,
      ...(typeof snap?.sources?.scholarManual === "number"
        ? { scholarManual: snap.sources.scholarManual }
        : {})
    };

    const citationCandidates = [
      sources.openalex,
      sources.crossref,
      sources.semanticScholar,
      sources.scholarManual
    ].filter((val): val is number => typeof val === "number");

    const citations =
      citationCandidates.length > 0
        ? Math.max(...citationCandidates)
        : typeof snap?.citations === "number"
          ? snap.citations
          : 0;

    items[pub.id] = {
      citations,
      ojsDownloads: typeof snap?.ojsDownloads === "number" ? snap.ojsDownloads : null,
      portfolioClicks: 0,
      uniqueReaders: 0,
      sources
    };
  }

  return {
    updatedAt: raw.updatedAt ?? null,
    dbConnected: false,
    totals: buildTotals(items),
    items
  };
}

async function fetchJsonCached(url: string): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/json"
      },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function fetchOpenAlexCitations(doi: string): Promise<number | null> {
  const encoded = encodeURIComponent(`https://doi.org/${doi}`);
  const data = await fetchJsonCached(
    `https://api.openalex.org/works/${encoded}?select=cited_by_count`
  );
  return typeof data?.cited_by_count === "number" ? data.cited_by_count : null;
}

async function fetchCrossrefCitations(doi: string): Promise<number | null> {
  const data = await fetchJsonCached(
    `https://api.crossref.org/works/${encodeURIComponent(doi)}`
  );
  const msg = data?.message as Record<string, unknown> | undefined;
  return typeof msg?.["is-referenced-by-count"] === "number"
    ? (msg["is-referenced-by-count"] as number)
    : null;
}

function sumNumericValues(node: unknown): number {
  if (typeof node === "number" && Number.isFinite(node)) return node;
  if (Array.isArray(node)) {
    return node.reduce((acc, item) => acc + sumNumericValues(item), 0);
  }
  if (node && typeof node === "object") {
    return Object.values(node).reduce<number>(
      (acc, val) => acc + sumNumericValues(val),
      0
    );
  }
  return 0;
}

async function fetchOjsDownloads(url: string): Promise<number | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html"
      },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/pkpUsageStats\.data\s*=\s*(\{[\s\S]*?\});/);
    if (!match) return null;
    const parsed = JSON.parse(match[1]) as unknown;
    const total = sumNumericValues(parsed);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

interface ClickRow {
  pub_id: string;
  total_clicks: string | number;
  unique_readers: string | number;
}

export async function getLivePublicationMetrics(): Promise<PublicationMetricsResponse> {
  const base = getStaticMetricsSnapshot();
  const items: PublicationMetricsMap = {};

  const externalPromises = publications.map(async (pub) => {
    const snapItem = base.items[pub.id];
    const [oa, cr, ojs] = await Promise.all([
      pub.doi ? fetchOpenAlexCitations(pub.doi) : Promise.resolve(null),
      pub.doi ? fetchCrossrefCitations(pub.doi) : Promise.resolve(null),
      pub.ojsStatsUrl ? fetchOjsDownloads(pub.ojsStatsUrl) : Promise.resolve(null)
    ]);

    const openalex = oa ?? snapItem.sources.openalex;
    const crossref = cr ?? snapItem.sources.crossref;
    const semanticScholar = snapItem.sources.semanticScholar;
    const scholarManual = snapItem.sources.scholarManual;

    const citationCandidates = [
      openalex,
      crossref,
      semanticScholar,
      scholarManual
    ].filter((val): val is number => typeof val === "number");

    const citations =
      citationCandidates.length > 0 ? Math.max(...citationCandidates) : 0;

    return {
      id: pub.id,
      item: {
        citations,
        ojsDownloads: ojs ?? snapItem.ojsDownloads,
        portfolioClicks: 0,
        uniqueReaders: 0,
        sources: {
          openalex,
          crossref,
          semanticScholar,
          ...(typeof scholarManual === "number" ? { scholarManual } : {})
        }
      } satisfies PublicationMetricItem
    };
  });

  const dbPromise = (async (): Promise<{
    connected: boolean;
    rows: Map<string, { totalClicks: number; uniqueReaders: number }>;
  }> => {
    const sql = getSql();
    if (!sql) {
      return { connected: false, rows: new Map() };
    }
    try {
      const rows = (await sql`
        SELECT pub_id, total_clicks, unique_readers
        FROM publication_click_totals
      `) as unknown as ClickRow[];

      const map = new Map<string, { totalClicks: number; uniqueReaders: number }>();
      for (const row of rows) {
        map.set(row.pub_id, {
          totalClicks: Number(row.total_clicks) || 0,
          uniqueReaders: Number(row.unique_readers) || 0
        });
      }
      return { connected: true, rows: map };
    } catch {
      return { connected: false, rows: new Map() };
    }
  })();

  const [externalResults, dbResult] = await Promise.all([
    Promise.all(externalPromises),
    dbPromise
  ]);

  for (const entry of externalResults) {
    const clicks = dbResult.rows.get(entry.id);
    items[entry.id] = {
      ...entry.item,
      portfolioClicks: clicks?.totalClicks ?? 0,
      uniqueReaders: clicks?.uniqueReaders ?? 0
    };
  }

  return {
    updatedAt: base.updatedAt ?? new Date().toISOString(),
    dbConnected: dbResult.connected,
    totals: buildTotals(items),
    items
  };
}
