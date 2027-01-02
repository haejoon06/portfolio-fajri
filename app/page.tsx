import Image from "next/image";
import Link from "next/link";
import { ProjectFilterGrid } from "@/components/project-filter-grid";
import { PublicationsSection } from "@/components/publications-section";
import { featuredProjects, projects } from "@/lib/projects";
import { profile, services, skills, teamMembers } from "@/lib/profile";
import { latestPublications } from "@/lib/publications";

export default function HomePage() {
  const skillBadges = [
    ...skills.dev.map((label) => ({ label, tone: "dev" })),
    ...skills.devops.map((label) => ({ label, tone: "devops" })),
    ...skills.data.map((label) => ({ label, tone: "data" })),
    ...skills.workflow.map((label) => ({ label, tone: "workflow" }))
  ];
  const totalTechnologies = new Set(projects.flatMap((project) => project.tags)).size;
  const topProjectDomains = Object.entries(
    projects.reduce<Record<string, number>>((acc, project) => {
      acc[project.category] = (acc[project.category] ?? 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: profile.siteUrl,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profile.affiliation
    },
    sameAs: profile.academicProfiles.map((item) => item.url),
    knowsAbout: profile.researchInterests,
    subjectOf: latestPublications.map((pub) => ({
      "@type": "ScholarlyArticle",
      headline: pub.title,
      datePublished: pub.date,
      isPartOf: {
        "@type": "Periodical",
        name: pub.venue
      },
      ...(pub.doi && pub.doiActive ? { sameAs: `https://doi.org/${pub.doi}` } : {})
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c")
        }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">{profile.role}</span>
            <h1>
              Bangun Produk Digital
              <span className="gradient"> &amp; Riset AI yang Terukur.</span>
            </h1>
            <p>{profile.summary}</p>
            <div className="hero-cta">
              <Link className="btn btn-primary" href="#projects">
                Lihat Proyek
              </Link>
              <Link className="btn btn-ghost" href="#publications">
                Publikasi Ilmiah
              </Link>
              <Link className="btn btn-ghost" href="/cv">
                Web CV
              </Link>
              <Link className="btn btn-ghost" href="#contact">
                Hubungi Saya
              </Link>
            </div>
            <div className="badges" style={{ marginTop: 14 }}>
              {skillBadges.map((item) => (
                <span className={`badge badge-skill-${item.tone}`} key={item.label}>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-card hero-info-card">
            <h3>{profile.name}</h3>
            <p>
              Fokus saya menggabungkan rekayasa aplikasi full-stack &amp; mobile yang siap produksi
              dengan riset terapan di bidang Hybrid Quantum-Classical Computing, Quantum Machine
              Learning, dan Computer Vision.
            </p>
            <div className="badges">
              <span className="badge">Full-Stack &amp; Mobile</span>
              <span className="badge">Quantum Machine Learning</span>
              <span className="badge">Computer Vision</span>
              <span className="badge">Cloud Deployment</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container grid-2">
          <article className="panel">
            <h2>Tentang Saya</h2>
            <p>
              Saya berdedikasi untuk mengembangkan solusi digital berkualitas tinggi sekaligus
              berkontribusi dalam riset ilmiah bidang AI, Computer Vision, dan Quantum Machine
              Learning. Saya menangani proses end-to-end mulai dari perancangan arsitektur,
              eksperimen model, implementasi aplikasi web/mobile, hingga deployment produksi.
            </p>
            <div className="team-members" style={{ marginTop: 24 }}>
              {teamMembers.map((member) => (
                <article className="team-member" key={member.name}>
                  <div className="team-avatar-wrap">
                    <Image
                      src={member.photo}
                      alt={`Foto ${member.name}`}
                      width={80}
                      height={80}
                      className="team-avatar"
                    />
                  </div>
                  <div className="team-member-body">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                    <div className="team-member-links">
                      {member.orcid ? (
                        <a href={member.orcid} rel="noopener noreferrer" target="_blank">
                          ORCID
                        </a>
                      ) : null}
                      {member.scholar ? (
                        <a href={member.scholar} rel="noopener noreferrer" target="_blank">
                          Google Scholar
                        </a>
                      ) : null}
                      {member.githubResearch ? (
                        <a href={member.githubResearch} rel="noopener noreferrer" target="_blank">
                          GitHub Research
                        </a>
                      ) : null}
                      {member.github ? (
                        <a href={member.github} rel="noopener noreferrer" target="_blank">
                          GitHub
                        </a>
                      ) : null}
                      <a href={member.linkedin} rel="noopener noreferrer" target="_blank">
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </article>
          <article className="panel">
            <h2>Quick Stats</h2>
            <div className="quick-stats-grid">
              <article className="quick-stat-card">
                <p className="quick-stat-label">Total Proyek</p>
                <p className="quick-stat-value">{projects.length}</p>
              </article>
              <article className="quick-stat-card">
                <p className="quick-stat-label">Publikasi Ilmiah</p>
                <p className="quick-stat-value">{latestPublications.length}</p>
              </article>
              <article className="quick-stat-card">
                <p className="quick-stat-label">Featured Project</p>
                <p className="quick-stat-value">{featuredProjects.length}</p>
              </article>
              <article className="quick-stat-card">
                <p className="quick-stat-label">Teknologi Digunakan</p>
                <p className="quick-stat-value">{totalTechnologies}+</p>
              </article>
            </div>

            <div className="quick-stats-summary">
              <p>Fokus keahlian: {profile.role}.</p>
              <p>Layanan aktif yang ditawarkan: {services.length} kategori.</p>
              <p>Pendekatan kerja: end-to-end dari riset, pengembangan, hingga deployment.</p>
            </div>

            <h3 style={{ marginTop: 14 }}>Top Domain Proyek</h3>
            <ul className="quick-stats-list">
              {topProjectDomains.map(([category, count]) => (
                <li key={category}>
                  <span>{category}</span>
                  <strong>{count} proyek</strong>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <PublicationsSection />

      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Layanan</h2>
              <p className="section-sub">Pilihan layanan pengembangan yang bisa dikerjakan secara end-to-end.</p>
            </div>
          </div>

          <div className="projects-grid">
            {services.map((service) => (
              <article className={`panel service-card service-${service.tone}`} key={service.title}>
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p className="text-muted" style={{ marginTop: 6 }}>
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Project Showcase</h2>
              <p className="section-sub">Kumpulan proyek web, mobile, AI, dan sistem terapan yang telah dibangun.</p>
            </div>
          </div>
          <ProjectFilterGrid />
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container panel">
          <h2>Kontak &amp; Profil Akademik</h2>
          <p className="text-muted">
            Terbuka untuk peran global remote engineering (APAC, US/EU, Korea Selatan),
            arsitektur produk SaaS &amp; Applied AI, konsultasi teknis, maupun kolaborasi riset
            dan publikasi ilmiah.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={`mailto:${profile.contact.email}`}>
              Email Direct
            </a>
            <Link className="btn btn-ghost" href="/cv">
              Download / Web CV
            </Link>
            <a className="btn btn-ghost" href={profile.contact.whatsapp} rel="noopener noreferrer" target="_blank">
              WhatsApp
            </a>
            <a className="btn btn-ghost" href={profile.contact.orcid} rel="noopener noreferrer" target="_blank">
              ORCID
            </a>
            <a className="btn btn-ghost" href={profile.contact.scholar} rel="noopener noreferrer" target="_blank">
              Google Scholar
            </a>
            <a className="btn btn-ghost" href={profile.contact.githubResearch} rel="noopener noreferrer" target="_blank">
              GitHub Research
            </a>
            <a className="btn btn-ghost" href={profile.contact.github} rel="noopener noreferrer" target="_blank">
              GitHub
            </a>
            <a className="btn btn-ghost" href={profile.contact.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
