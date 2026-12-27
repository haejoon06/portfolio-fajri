"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import {
  PUBLICATION_FILTERS,
  PUBLICATION_TYPES,
  buildApa,
  buildBibtex,
  latestPublications,
  type Publication,
  type PublicationFilter
} from "@/lib/publications";

type CopyFormat = "bibtex" | "apa";

const featuredAcademicIds = new Set(["orcid", "scholar", "github-research"]);

export function PublicationsSection({
  items = latestPublications
}: {
  items?: Publication[];
}) {
  const [filter, setFilter] = useState<PublicationFilter>("all");
  const [copied, setCopied] = useState<{ id: string; format: CopyFormat } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const visible =
    filter === "all" ? items : items.filter((pub) => pub.type === filter);

  const headerProfiles = profile.academicProfiles.filter((item) =>
    featuredAcademicIds.has(item.id)
  );

  async function handleCopy(pub: Publication, format: CopyFormat) {
    const text = format === "bibtex" ? buildBibtex(pub) : buildApa(pub);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.readOnly = true;
      textarea.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied({ id: pub.id, format });
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setCopied(null), 1800);
  }

  return (
    <section className="section" id="publications">
      <div className="container pub-section">
        <div className="pub-head">
          <div>
            <h2>Publikasi Ilmiah &amp; Riset Akademik</h2>
            <p className="section-sub">
              Fokus riset: {profile.researchInterests.join(" · ")}.
            </p>
          </div>
          <nav className="pub-id-links" aria-label="Profil akademik">
            {headerProfiles.map((item) => (
              <a
                className="pub-id-link"
                href={item.url}
                key={item.id}
                rel="noopener noreferrer"
                target="_blank"
              >
                {item.label} ↗
              </a>
            ))}
          </nav>
        </div>

        <div
          className="filters pub-filters"
          role="group"
          aria-label="Filter tipe publikasi"
        >
          {PUBLICATION_FILTERS.map((item) => {
            const count =
              item.id === "all"
                ? items.length
                : items.filter((pub) => pub.type === item.id).length;
            const isActive = filter === item.id;
            return (
              <button
                aria-pressed={isActive}
                className={`filter-btn ${isActive ? "active" : ""}`}
                key={item.id}
                onClick={() => setFilter(item.id)}
                type="button"
              >
                {item.label} <span className="pub-count">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="pub-grid">
          {visible.map((pub) => {
            const venueDetails = [
              pub.volume ? `Vol. ${pub.volume}` : null,
              pub.issue ? `No. ${pub.issue}` : null,
              pub.pages ? `hlm. ${pub.pages}` : null,
              pub.date.slice(0, 4)
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <article className="pub-card" key={pub.id}>
                <div className="pub-badges">
                  <span className="pub-badge" data-type={pub.type}>
                    {PUBLICATION_TYPES[pub.type]}
                  </span>
                  {pub.topics.map((topic) => (
                    <span className="pub-badge pub-badge--topic" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>

                <h3 className="pub-title">{pub.title}</h3>

                <p className="pub-authors">
                  {pub.authors.map((author, index) => (
                    <span key={author.name}>
                      {author.isOwner ? <strong>{author.name}</strong> : author.name}
                      {index < pub.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>

                <div className="pub-venue">
                  <span className="pub-venue-name">{pub.venue}</span>
                  <span className="pub-venue-detail">{venueDetails}</span>
                  {pub.issn ? (
                    <span className="pub-venue-detail">{pub.issn}</span>
                  ) : null}
                  {pub.doi ? (
                    <span className="pub-venue-detail">DOI: {pub.doi}</span>
                  ) : null}
                </div>

                <p className="pub-summary">{pub.summary}</p>

                <div className="pub-actions">
                  <div className="pub-links">
                    {pub.links.map((link) => (
                      <a
                        className="pub-link"
                        href={link.url}
                        key={link.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                    {pub.relatedProjectSlug ? (
                      <Link
                        className="pub-link pub-link--internal"
                        href={`/project/${pub.relatedProjectSlug}`}
                      >
                        Proyek Terkait →
                      </Link>
                    ) : null}
                  </div>

                  <div className="pub-cite-btns">
                    {(["bibtex", "apa"] as const).map((format) => {
                      const isCopied =
                        copied?.id === pub.id && copied.format === format;
                      return (
                        <button
                          className="pub-copy"
                          data-state={isCopied ? "copied" : "idle"}
                          key={format}
                          onClick={() => handleCopy(pub, format)}
                          type="button"
                        >
                          {isCopied
                            ? "Tersalin!"
                            : format === "bibtex"
                              ? "Salin BibTeX"
                              : "Salin APA"}
                        </button>
                      );
                    })}
                  </div>
                  <span aria-live="polite" className="pub-sr">
                    {copied?.id === pub.id
                      ? "Sitasi tersalin ke clipboard"
                      : ""}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <p className="pub-empty">Belum ada karya untuk kategori ini.</p>
        ) : null}
      </div>
    </section>
  );
}
