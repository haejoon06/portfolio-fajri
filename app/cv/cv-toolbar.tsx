"use client";

const SECTIONS = [
  ["cv-summary", "Summary"],
  ["cv-skills", "Skills"],
  ["cv-experience", "Experience"],
  ["cv-publications", "Publications"],
  ["cv-organization", "Organization"],
  ["cv-projects", "Projects"],
  ["cv-education", "Education & Certs"]
] as const;

export function CvToolbar() {
  return (
    <div className="cv-toolbar no-print">
      <div className="container cv-toolbar-inner">
        <nav aria-label="CV sections" className="cv-nav">
          {SECTIONS.map(([id, label]) => (
            <a className="cv-nav-link" href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <div className="cv-actions">
          <a
            className="btn btn-primary cv-action-btn"
            download="CV_Fajri_Yanuar_FullStack_AI_Engineer_2027.pdf"
            href="/downloads/CV_Fajri_Yanuar_FullStack_AI_Engineer.pdf"
          >
            PDF (AI &amp; Full-Stack · 2p)
          </a>
          <a
            className="btn btn-ghost cv-action-btn"
            download="CV_Fajri_Yanuar_FullStack_SaaS_ERP_Engineer_2027.pdf"
            href="/downloads/CV_Fajri_Yanuar_FullStack_SaaS_ERP_Engineer.pdf"
          >
            PDF (SaaS &amp; ERP · 2p)
          </a>
          <a
            className="btn btn-ghost cv-action-btn"
            download="CV_Fajri_Yanuar_Shiddiq_Juanda_2027.pdf"
            href="/downloads/CV_Fajri_Yanuar_Shiddiq_Juanda.pdf"
          >
            Full CV (PDF)
          </a>
          <a
            className="btn btn-ghost cv-action-btn"
            download="CV_Fajri_Yanuar_Shiddiq_Juanda_2027.docx"
            href="/downloads/CV_Fajri_Yanuar_Shiddiq_Juanda.docx"
          >
            DOCX
          </a>
          <button
            className="btn btn-ghost cv-action-btn"
            onClick={() => window.print()}
            type="button"
          >
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
