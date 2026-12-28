"use client";

import { useCallback, useEffect, useState } from "react";
import snapshotData from "./publication-metrics.json";
import { publications } from "./publications";

export interface ClientMetricSources {
  openalex: number | null;
  crossref: number | null;
  semanticScholar: number | null;
  scholarManual?: number | null;
}

export interface ClientMetricItem {
  citations: number;
  ojsDownloads: number | null;
  portfolioClicks: number;
  uniqueReaders: number;
  sources: ClientMetricSources;
}

export interface ClientMetricsState {
  updatedAt: string | null;
  dbConnected: boolean;
  totals: {
    publications: number;
    citations: number;
    portfolioClicks: number;
    uniqueReaders: number;
    ojsDownloads: number;
  };
  items: Record<string, ClientMetricItem>;
}

interface SnapshotFile {
  updatedAt?: string | null;
  items?: Record<
    string,
    {
      citations?: number;
      ojsDownloads?: number | null;
      sources?: Partial<ClientMetricSources>;
    }
  >;
}

function computeTotals(items: Record<string, ClientMetricItem>) {
  const values = Object.values(items);
  return {
    publications: publications.length,
    citations: values.reduce((sum, item) => sum + item.citations, 0),
    portfolioClicks: values.reduce((sum, item) => sum + item.portfolioClicks, 0),
    uniqueReaders: values.reduce((sum, item) => sum + item.uniqueReaders, 0),
    ojsDownloads: values.reduce(
      (sum, item) =>
        sum + (typeof item.ojsDownloads === "number" ? item.ojsDownloads : 0),
      0
    )
  };
}

function buildInitialMetrics(): ClientMetricsState {
  const raw = snapshotData as SnapshotFile;
  const items: Record<string, ClientMetricItem> = {};

  for (const pub of publications) {
    const snap = raw.items?.[pub.id];
    items[pub.id] = {
      citations: typeof snap?.citations === "number" ? snap.citations : 0,
      ojsDownloads:
        typeof snap?.ojsDownloads === "number" ? snap.ojsDownloads : null,
      portfolioClicks: 0,
      uniqueReaders: 0,
      sources: {
        openalex:
          typeof snap?.sources?.openalex === "number"
            ? snap.sources.openalex
            : null,
        crossref:
          typeof snap?.sources?.crossref === "number"
            ? snap.sources.crossref
            : null,
        semanticScholar:
          typeof snap?.sources?.semanticScholar === "number"
            ? snap.sources.semanticScholar
            : null,
        ...(typeof snap?.sources?.scholarManual === "number"
          ? { scholarManual: snap.sources.scholarManual }
          : {})
      }
    };
  }

  return {
    updatedAt: raw.updatedAt ?? null,
    dbConnected: false,
    totals: computeTotals(items),
    items
  };
}

export function formatCitationSourceTooltip(
  sources?: ClientMetricSources
): string {
  if (!sources) return "Sumber: OpenAlex, Crossref, Semantic Scholar";
  const parts: string[] = [];
  if (typeof sources.openalex === "number") {
    parts.push(`OpenAlex: ${sources.openalex}`);
  }
  if (typeof sources.crossref === "number") {
    parts.push(`Crossref: ${sources.crossref}`);
  }
  if (typeof sources.semanticScholar === "number") {
    parts.push(`Semantic Scholar: ${sources.semanticScholar}`);
  }
  if (typeof sources.scholarManual === "number") {
    parts.push(`Google Scholar: ${sources.scholarManual}`);
  }
  return parts.length > 0
    ? `Sumber sitasi (${parts.join(" · ")})`
    : "Belum terindeks di OpenAlex/Crossref";
}

export function usePublicationMetrics() {
  const [metrics, setMetrics] = useState<ClientMetricsState>(() =>
    buildInitialMetrics()
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/api/publications/metrics", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ClientMetricsState | null) => {
        if (!cancelled && data && data.items) {
          setMetrics(data);
        }
      })
      .catch(() => {
        // Keep static snapshot silently on network failure
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const trackClick = useCallback((pubId: string) => {
    setMetrics((prev) => {
      const current = prev.items[pubId];
      if (!current) return prev;
      const nextItems = {
        ...prev.items,
        [pubId]: {
          ...current,
          portfolioClicks: current.portfolioClicks + 1
        }
      };
      return {
        ...prev,
        items: nextItems,
        totals: computeTotals(nextItems)
      };
    });

    const payload = JSON.stringify({ pubId });
    fetch("/api/publications/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          result: {
            ok?: boolean;
            totalClicks?: number;
            uniqueReaders?: number;
          } | null
        ) => {
          if (
            !result?.ok ||
            typeof result.totalClicks !== "number" ||
            typeof result.uniqueReaders !== "number"
          ) {
            return;
          }
          setMetrics((prev) => {
            const current = prev.items[pubId];
            if (!current) return prev;
            const nextItems = {
              ...prev.items,
              [pubId]: {
                ...current,
                portfolioClicks: result.totalClicks as number,
                uniqueReaders: result.uniqueReaders as number
              }
            };
            return {
              ...prev,
              items: nextItems,
              totals: computeTotals(nextItems)
            };
          });
        }
      )
      .catch(() => {
        if (typeof navigator !== "undefined" && navigator.sendBeacon) {
          navigator.sendBeacon(
            "/api/publications/click",
            new Blob([payload], { type: "application/json" })
          );
        }
      });
  }, []);

  return { metrics, trackClick };
}
