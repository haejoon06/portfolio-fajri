"use client";

import Link from "next/link";
import type { Publication } from "@/lib/publications";
import {
  formatCitationSourceTooltip,
  usePublicationMetrics
} from "@/lib/use-publication-metrics";

function formatPublicationDate(isoDate: string): string {
  const [year, month] = isoDate.split("-");
  const months: Record<string, string> = {
    "01": "Jan",
    "02": "Feb",
    "03": "Mar",
    "04": "Apr",
    "05": "May",
    "06": "Jun",
    "07": "Jul",
    "08": "Aug",
    "09": "Sep",
    "10": "Oct",
    "11": "Nov",
    "12": "Dec"
  };
  return month && months[month] ? `${months[month]} ${year}` : year;
}

export function CvPublicationsList({ items }: { items: Publication[] }) {
  const { metrics, trackClick } = usePublicationMetrics();

  return (
    <>
      {items.map((pub) => {
        const venueDetail = [
          pub.venue,
          pub.volume ? `Vol. ${pub.volume}` : null,
          pub.issue ? `No. ${pub.issue}` : null,
          pub.pages ? `pp. ${pub.pages}` : null,
          pub.issn ? pub.issn : null
        ]
          .filter(Boolean)
          .join(" · ");
        const primaryLink = pub.links[0];
        const itemMetrics = metrics.items[pub.id];
        const citations = itemMetrics?.citations ?? 0;
        const portfolioClicks = itemMetrics?.portfolioClicks ?? 0;
        const ojsDownloads = itemMetrics?.ojsDownloads ?? null;

        return (
          <div className="cv-entry cv-pub" key={pub.id}>
            <div className="cv-row">
              <h3 className="cv-subhead">{pub.title}</h3>
              <span className="cv-period">{formatPublicationDate(pub.date)}</span>
            </div>
            <p className="cv-pub-authors">
              {pub.authors.map((author, index) => (
                <span key={author.name}>
                  {author.isOwner ? <strong>{author.name}</strong> : author.name}
                  {index < pub.authors.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
            <p className="cv-pub-venue">{venueDetail}</p>
            <div className="cv-pub-links">
              {pub.doi ? (
                <span className="cv-pub-doi">DOI: {pub.doi}</span>
              ) : null}
              {primaryLink ? (
                <a
                  href={primaryLink.url}
                  onClick={() => trackClick(pub.id)}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {primaryLink.label} ↗
                </a>
              ) : null}
              {pub.relatedProjectSlug ? (
                <Link
                  className="no-print"
                  href={`/project/${pub.relatedProjectSlug}`}
                >
                  Case Study →
                </Link>
              ) : null}
              <span
                className="cv-pub-web-metrics no-print"
                title={formatCitationSourceTooltip(itemMetrics?.sources)}
              >
                {citations} citations · {portfolioClicks} web reads
                {typeof ojsDownloads === "number" && ojsDownloads > 0
                  ? ` · ${ojsDownloads} OJS downloads`
                  : ""}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}
