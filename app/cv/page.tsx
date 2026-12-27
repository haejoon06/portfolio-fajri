import type { Metadata } from "next";
import Link from "next/link";
import { cvData, cvPublications } from "@/lib/cv-data";
import { CvCollapsible } from "./cv-collapsible";
import { CvToolbar } from "./cv-toolbar";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Web CV & ATS Resume Fajri Yanuar Shiddiq Juanda — Full Stack Developer, AI & Quantum ML Researcher, Publikasi Ilmiah 2026, Proyek, Pendidikan, dan Sertifikasi.",
  alternates: { canonical: "/cv" }
};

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

export default function CvPage() {
  return (
    <div className="cv-shell">
      <CvToolbar />

      <div className="container">
        <article className="cv-doc">
          <header className="cv-head">
            <div className="cv-head-main">
              <h1>{cvData.profile.name}</h1>
              <p className="cv-headline">{cvData.profile.headline}</p>
              <ul className="cv-contact-list">
                {cvData.contacts.map((contact) => (
                  <li key={contact.label}>
                    <strong>{contact.label}:</strong>{" "}
                    {contact.href ? (
                      <a
                        href={contact.href}
                        rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        target={contact.href.startsWith("http") ? "_blank" : undefined}
                      >
                        {contact.text}
                      </a>
                    ) : (
                      <span>{contact.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-qr-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`QR Code ${cvData.profile.portfolioUrl}`}
                className="cv-qr"
                height={112}
                src="/qr/portfolio.svg"
                width={112}
              />
              <a
                className="cv-qr-url"
                href={cvData.profile.portfolioUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {cvData.profile.portfolioUrl}
              </a>
            </div>
          </header>

          <section className="cv-section" id="cv-summary">
            <h2>Qualifications Summary</h2>
            <p className="cv-summary-text">{cvData.summary}</p>
          </section>

          <section className="cv-section" id="cv-skills">
            <h2>Technical Skills</h2>
            {cvData.skills.map((group) => (
              <div className="cv-entry" key={group.category}>
                <h3 className="cv-subhead">{group.category}</h3>
                <ul className="cv-bullets">
                  {group.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section" id="cv-experience">
            <h2>Work Experience</h2>
            {cvData.workExperience.map((role) => (
              <div className="cv-entry" key={role.title}>
                <div className="cv-row">
                  <h3 className="cv-subhead">{role.title}</h3>
                  <span className="cv-period">{role.period}</span>
                </div>
                {role.bullets ? (
                  <ul className="cv-bullets">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {role.subprojects?.map((sub) => (
                  <div className="cv-subproject" key={sub.title}>
                    <h4 className="cv-subproject-title">{sub.title}</h4>
                    <ul className="cv-bullets">
                      {sub.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </section>

          <section className="cv-section" id="cv-publications">
            <h2>Publications &amp; Academic Research</h2>
            {cvPublications.map((pub) => {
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
                  </div>
                </div>
              );
            })}
          </section>

          <section className="cv-section" id="cv-organization">
            <h2>Organizational Experience</h2>
            {cvData.organizations.map((org) => (
              <div className="cv-entry" key={org.title}>
                <div className="cv-row">
                  <h3 className="cv-subhead">{org.title}</h3>
                  <span className="cv-period">{org.period}</span>
                </div>
                <ul className="cv-bullets">
                  {org.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section" id="cv-projects">
            <h2>Featured Projects</h2>
            {cvData.featuredProjects.map((project) => (
              <div className="cv-entry cv-project" key={project.title}>
                <div className="cv-row">
                  <h3 className="cv-subhead">{project.title}</h3>
                  {project.slug ? (
                    <Link
                      className="cv-case-link no-print"
                      href={`/project/${project.slug}`}
                    >
                      Detail ↗
                    </Link>
                  ) : null}
                </div>
                <ul className="cv-bullets">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h2 className="cv-other-heading">Other Projects</h2>
            <CvCollapsible count={cvData.otherProjects.length}>
              {cvData.otherProjects.map((project) => (
                <div className="cv-entry cv-project" key={project.title}>
                  <div className="cv-row">
                    <h3 className="cv-subhead">{project.title}</h3>
                    {project.slug ? (
                      <Link
                        className="cv-case-link no-print"
                        href={`/project/${project.slug}`}
                      >
                        Detail ↗
                      </Link>
                    ) : null}
                  </div>
                  <ul className="cv-bullets">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </CvCollapsible>
          </section>

          <section className="cv-section" id="cv-education">
            <h2>Education</h2>
            {cvData.education.map((edu) => (
              <div className="cv-entry" key={edu.institution}>
                <div className="cv-row">
                  <h3 className="cv-subhead">{edu.institution}</h3>
                  <span className="cv-period">{edu.period}</span>
                </div>
                <ul className="cv-bullets">
                  {edu.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h2 className="cv-other-heading">Professional Certifications</h2>
            {cvData.certifications.map((cert) => (
              <div className="cv-entry" key={cert.title}>
                <div className="cv-row">
                  <h3 className="cv-subhead">{cert.title}</h3>
                  <span className="cv-period">{cert.year}</span>
                </div>
                <ul className="cv-bullets">
                  <li>{cert.description}</li>
                </ul>
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  );
}
