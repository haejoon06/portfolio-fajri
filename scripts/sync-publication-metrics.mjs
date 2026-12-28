import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const SNAPSHOT_PATH = resolve(process.cwd(), "lib/publication-metrics.json");
const USER_AGENT =
  "portfolio-fajri-metrics-sync/1.0 (https://portfolio-fajri.vercel.app; mailto:ajayfajri1@gmail.com)";

const PUBLICATIONS = [
  {
    id: "jacost-2026-yolo11s",
    doi: "10.52158/fxp6fa61"
  },
  {
    id: "resti-2026-wongoji-quantum-htr",
    doi: "10.29207/resti.v10i6.7827",
    ojsStatsUrl: "https://jurnal.iaii.or.id/index.php/RESTI/article/view/7827"
  },
  {
    id: "djtechno-2026-quantum-kernel-credit",
    doi: "10.46576/djtechno.v7i3.10044"
  },
  {
    id: "abdima-2026-surat-desa-mekarjaya"
  },
  {
    id: "thesis-2026-quantum-hangeul-htr"
  }
];

async function fetchJson(url, timeoutMs = 8000) {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/json"
      },
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function fetchOpenAlexCitations(doi) {
  const encoded = encodeURIComponent(`https://doi.org/${doi}`);
  const data = await fetchJson(
    `https://api.openalex.org/works/${encoded}?select=cited_by_count`
  );
  return typeof data?.cited_by_count === "number" ? data.cited_by_count : null;
}

async function fetchCrossrefCitations(doi) {
  const data = await fetchJson(
    `https://api.crossref.org/works/${encodeURIComponent(doi)}`
  );
  const count = data?.message?.["is-referenced-by-count"];
  return typeof count === "number" ? count : null;
}

async function fetchSemanticScholarCitations(doi) {
  const data = await fetchJson(
    `https://api.semanticscholar.org/graph/v1/paper/DOI:${encodeURIComponent(doi)}?fields=citationCount`
  );
  return typeof data?.citationCount === "number" ? data.citationCount : null;
}

function sumNumericValues(node) {
  if (typeof node === "number" && Number.isFinite(node)) {
    return node;
  }
  if (Array.isArray(node)) {
    return node.reduce((acc, item) => acc + sumNumericValues(item), 0);
  }
  if (node && typeof node === "object") {
    return Object.values(node).reduce((acc, val) => acc + sumNumericValues(val), 0);
  }
  return 0;
}

async function fetchOjsDownloads(url) {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html"
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/pkpUsageStats\.data\s*=\s*(\{[\s\S]*?\});/);
    if (!match) return null;
    const parsed = JSON.parse(match[1]);
    const total = sumNumericValues(parsed);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function readExistingSnapshot() {
  try {
    const raw = await readFile(SNAPSHOT_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return { updatedAt: null, items: {} };
  }
}

function mergeMetric(nextVal, prevVal) {
  return typeof nextVal === "number" ? nextVal : typeof prevVal === "number" ? prevVal : null;
}

async function main() {
  const existing = await readExistingSnapshot();
  const prevItems = existing?.items ?? {};
  const nextItems = {};

  for (const pub of PUBLICATIONS) {
    const prev = prevItems[pub.id] ?? {};
    const prevSources = prev.sources ?? {};

    let openalex = prevSources.openalex ?? null;
    let crossref = prevSources.crossref ?? null;
    let semanticScholar = prevSources.semanticScholar ?? null;
    const scholarManual =
      typeof prevSources.scholarManual === "number"
        ? prevSources.scholarManual
        : null;

    if (pub.doi) {
      const [oa, cr, s2] = await Promise.all([
        fetchOpenAlexCitations(pub.doi),
        fetchCrossrefCitations(pub.doi),
        fetchSemanticScholarCitations(pub.doi)
      ]);
      openalex = mergeMetric(oa, prevSources.openalex);
      crossref = mergeMetric(cr, prevSources.crossref);
      semanticScholar = mergeMetric(s2, prevSources.semanticScholar);
    }

    let ojsDownloads =
      typeof prev.ojsDownloads === "number" ? prev.ojsDownloads : null;
    if (pub.ojsStatsUrl) {
      const fetchedDownloads = await fetchOjsDownloads(pub.ojsStatsUrl);
      ojsDownloads = mergeMetric(fetchedDownloads, prev.ojsDownloads);
    }

    const citationCandidates = [
      openalex,
      crossref,
      semanticScholar,
      scholarManual
    ].filter((val) => typeof val === "number");

    const citations =
      citationCandidates.length > 0 ? Math.max(...citationCandidates) : 0;

    nextItems[pub.id] = {
      citations,
      ojsDownloads,
      sources: {
        openalex,
        crossref,
        semanticScholar,
        ...(scholarManual !== null ? { scholarManual } : {})
      }
    };
  }

  const prevSerialized = JSON.stringify(prevItems);
  const nextSerialized = JSON.stringify(nextItems);
  const changed = prevSerialized !== nextSerialized || !existing?.updatedAt;

  const snapshot = {
    updatedAt: changed ? new Date().toISOString() : existing.updatedAt,
    items: nextItems
  };

  await writeFile(SNAPSHOT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(
    changed
      ? `Updated ${SNAPSHOT_PATH} with latest metrics.`
      : `No metric changes detected; kept existing snapshot timestamp.`
  );
}

main().catch((err) => {
  console.error("Failed to sync publication metrics:", err);
  process.exit(1);
});
